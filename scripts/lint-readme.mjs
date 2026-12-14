import { readFileSync } from "node:fs";
import awesomeLint from "awesome-lint/index.js";

// Check the local README against the published repository, even in source
// archives and on contributor branches without a configured Git remote.
const { repository } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const repoURL = repository.url.replace(/^git\+/, "").replace(/\.git$/, "");
await awesomeLint.report({ filename: "README.md", repoURL });
