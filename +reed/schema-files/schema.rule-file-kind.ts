import * as RuleFileKind from "@kndwin/reed/RuleFileKind"

export const SchemaFileKind = RuleFileKind.make({
  suffix: ".schema.ts",
  pure: true,
  exports: { all: /Schema$/, expected: "…Schema, with its type named without the suffix" }
})
