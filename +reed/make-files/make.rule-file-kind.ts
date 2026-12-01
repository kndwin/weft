import * as RuleFileKind from "@kndwin/reed/RuleFileKind"

export const MakeFileKind = RuleFileKind.make({
  suffix: ".make.ts",
  pure: true,
  exports: { functions: /^make([A-Z]\w*)?$/, expected: "make or make…" }
})
