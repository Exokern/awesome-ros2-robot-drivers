export const QUALITY_GATE_THRESHOLDS = Object.freeze({
  minimumEntriesPerCategory: 3,
  maximumLicenseFollowUps: 5,
  maximumLastCheckedAgeDays: 180,
  minimumEvidenceLinksPerEntry: 2,
});

export function daysBetween(startDate, endDate) {
  const start = Date.parse(`${startDate}T00:00:00Z`);
  const end = Date.parse(`${endDate}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return Number.NaN;
  return Math.floor((end - start) / 86_400_000);
}

function categoryCounts(data, includeEntry = () => true) {
  return Object.fromEntries(
    (data.categories || []).map((category) => [
      category.id,
      (data.entries || []).filter((entry) => entry.category === category.id && includeEntry(entry)).length,
    ]),
  );
}

function oldestReviewAgeDaysByCategory(data, asOf) {
  return Object.fromEntries(
    (data.categories || []).map((category) => {
      const entries = (data.entries || []).filter((entry) => entry.category === category.id);
      const ages = entries.map((entry) => daysBetween(entry.last_checked, asOf));
      const oldest = Math.max(...ages);
      return [category.id, Number.isFinite(oldest) ? oldest : null];
    }),
  );
}

// A narrow check for accidental ROS 1 links. Mixed manifests are valid evidence.
// The presence of ament does not prove buildability or hardware support.
export function evidenceProblem(type, text) {
  if (!text.trim()) return "empty upstream file";
  if (type !== "manifest") return "";
  const xml = text.replace(/<!--[\s\S]*?-->/g, "");
  if (!/<package(?:\s|>)/.test(xml)) return "expected a package manifest";
  if (/>\s*catkin\s*</.test(xml) && !/>\s*ament(?:_[\w-]+)?\s*</.test(xml)) {
    return "catkin-only manifest. Check for a ROS 2 branch or package";
  }
  return "";
}

function hasRequiredEvidence(entry) {
  if (!Array.isArray(entry.evidence) || entry.evidence.length < QUALITY_GATE_THRESHOLDS.minimumEvidenceLinksPerEntry) {
    return false;
  }

  return entry.evidence.some((evidence) => evidence.type === "repository" && evidence.url === entry.url)
    && entry.evidence.some((evidence) => evidence.type !== "repository");
}

export function buildQualityMetrics(data, asOf = data.reviewed_at) {
  const countsByCategory = categoryCounts(data);
  const curatedCountsByCategory = categoryCounts(data, (entry) => entry.review_status === "curated");
  const licenseFollowUps = (data.entries || []).filter((entry) => entry.license === "NOASSERTION");
  const evidenceFollowUps = (data.entries || []).filter((entry) => !hasRequiredEvidence(entry));
  const isStale = (date) => daysBetween(date, asOf) > QUALITY_GATE_THRESHOLDS.maximumLastCheckedAgeDays;
  const staleEntries = (data.entries || []).filter((entry) => (
    isStale(entry.last_checked) || (entry.compatibility && isStale(entry.compatibility.checked_at))
  ));
  const lowCoverageCategories = (data.categories || []).filter((category) => (
    curatedCountsByCategory[category.id] < QUALITY_GATE_THRESHOLDS.minimumEntriesPerCategory
  ));

  return {
    counts_by_category: countsByCategory,
    curated_counts_by_category: curatedCountsByCategory,
    entries_with_visible_license_signal: (data.entries || []).length - licenseFollowUps.length,
    entries_with_required_evidence: (data.entries || []).length - evidenceFollowUps.length,
    license_follow_up_repos: licenseFollowUps.map((entry) => entry.repo).sort((a, b) => a.localeCompare(b)),
    evidence_follow_up_repos: evidenceFollowUps.map((entry) => entry.repo).sort((a, b) => a.localeCompare(b)),
    stale_entry_repos: staleEntries.map((entry) => entry.repo).sort((a, b) => a.localeCompare(b)),
    low_coverage_categories: lowCoverageCategories.map((category) => category.id).sort((a, b) => a.localeCompare(b)),
    oldest_review_age_days_by_category: oldestReviewAgeDaysByCategory(data, asOf),
  };
}

export function evaluateQualityGates(data, asOf = data.reviewed_at) {
  const metrics = buildQualityMetrics(data, asOf);
  const gates = [
    {
      id: "minimum-category-coverage",
      name: "Minimum curated category coverage",
      threshold: `>= ${QUALITY_GATE_THRESHOLDS.minimumEntriesPerCategory} curated entries per category`,
      actual: `${metrics.low_coverage_categories.length} categories below threshold`,
      passed: metrics.low_coverage_categories.length === 0,
      failures: metrics.low_coverage_categories,
    },
    {
      id: "license-follow-up-budget",
      name: "License follow-up budget",
      threshold: `<= ${QUALITY_GATE_THRESHOLDS.maximumLicenseFollowUps} NOASSERTION entries`,
      actual: `${metrics.license_follow_up_repos.length} NOASSERTION entries`,
      passed: metrics.license_follow_up_repos.length <= QUALITY_GATE_THRESHOLDS.maximumLicenseFollowUps,
      failures: metrics.license_follow_up_repos,
    },
    {
      id: "review-freshness",
      name: "Review freshness",
      threshold: `<= ${QUALITY_GATE_THRESHOLDS.maximumLastCheckedAgeDays} days since last check`,
      actual: `${metrics.stale_entry_repos.length} stale entries`,
      passed: metrics.stale_entry_repos.length === 0,
      failures: metrics.stale_entry_repos,
    },
    {
      id: "evidence-completeness",
      name: "Evidence completeness",
      threshold: `>= ${QUALITY_GATE_THRESHOLDS.minimumEvidenceLinksPerEntry} evidence links per entry, including repository plus support`,
      actual: `${metrics.evidence_follow_up_repos.length} entries missing required evidence`,
      passed: metrics.evidence_follow_up_repos.length === 0,
      failures: metrics.evidence_follow_up_repos,
    },
  ];

  return {
    passed: gates.every((gate) => gate.passed),
    thresholds: QUALITY_GATE_THRESHOLDS,
    metrics,
    gates,
  };
}
