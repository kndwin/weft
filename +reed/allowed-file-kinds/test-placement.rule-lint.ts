import * as RuleLint from "@kndwin/reed/RuleLint"

export const TestPlacementLint = RuleLint.make({
  id: "test-placement",
  message: "test/ holds *.test.ts, *.test-d.ts and *.fixture.ts; a *.pure.test.ts sits next to its *.pure.ts.",
  tree: ({ files, kindOf }) =>
    files.flatMap((file) => {
      const kind = kindOf(file)
      if (kind === undefined) {
        return []
      }
      const inTest = /(^|\/)test\//.test(file)
      const tested = file.replace(/\.test\.ts$/, ".ts")
      const colocated = kind.test && tested !== file && kindOf(tested)?.tested === "colocated"
      if (colocated && inTest) {
        return [
          {
            file,
            message: "test/ holds *.test.ts, *.test-d.ts and *.fixture.ts; *.pure.test.ts sits next to its *.pure.ts."
          }
        ]
      }
      if (colocated && !files.includes(tested)) {
        return [{ file, message: "A *.pure.test.ts sits next to the *.pure.ts it tests." }]
      }
      if (!colocated && kind.test && !inTest) {
        return [{ file, message: "Tests belong in test/ (or next to a *.pure.ts)." }]
      }
      if (!colocated && !kind.test && inTest) {
        return [{ file, message: "test/ holds only *.test.ts, *.test-d.ts and *.fixture.ts." }]
      }
      return []
    })
})
