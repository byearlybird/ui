import { defineRailway, github, project, service } from "railway/iac";

// Applied with `railway config apply`, not by pushing. Anything in the linked environment that
// isn't declared here gets deleted, but for domains, which this can't add (README.md).
export default defineRailway(() => {
  const ui = service("ui", {
    // Waits for the Check workflow, then deploys
    source: github("byearlybird/ui", { branch: "main", checkSuites: true }),
    build: { builder: "RAILPACK" },
    replicas: { "us-east4-eqdc4a": 1 },
    cdn: { enabled: true },
    env: {
      // Railway can't detect the output of Bun's bundler
      RAILPACK_SPA_OUTPUT_DIR: "out",
    },
  });

  return project("ui", { resources: [ui] });
});
