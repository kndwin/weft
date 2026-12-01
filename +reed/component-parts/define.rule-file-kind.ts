import * as RuleFileKind from "@kndwin/reed/RuleFileKind"

export const DefineFileKind = RuleFileKind.make({
  suffix: ".define.ts",
  exports: { all: /^[A-Z]\w*Def$/, expected: "…Def" }
})
