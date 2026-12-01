import * as ReedConfig from "@kndwin/reed/ReedConfig"

export default ReedConfig.make({
  workspace: {
    roots: ["packages/*", "packages/themes/*", "apps/*", "tools/*"],
    sourceDirs: ["src"],
    include: ["**/*.config.ts", "**/alchemy.run.ts", "apps/docs/*.build.ts", "**/+reed/**/*.ts"],
    ignore: ["vendor/**"]
  },
  layout: {
    src: ["main.ts", "feature/<name>/**", "platform/<name>/**", "*.theme.ts"],
    features: { isolated: true },
    naming: "kebab-case"
  },
  fileKinds: { strict: true, entries: ["main.ts"], conflicts: "nested-wins" },
  rules: { examples: "every-lint-flagged" }
})
