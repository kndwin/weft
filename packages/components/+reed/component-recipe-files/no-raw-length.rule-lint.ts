import * as RuleLint from "@kndwin/reed/RuleLint"

export const NoRawLengthLint = RuleLint.make({
  id: "no-raw-length",
  message: "A length in a recipe is a token, not Style.Length.Px.",
  pattern: { pattern: "Style.Length.Px($$$)" }
})
