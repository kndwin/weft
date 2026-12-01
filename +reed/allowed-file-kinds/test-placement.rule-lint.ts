import * as RuleLint from "@kndwin/reed/RuleLint"

export const TestPlacementLint = RuleLint.make({
  id: "test-placement",
  message: "src/ holds no tests except a *.pure.test.ts, which sits next to its *.pure.ts.",
  tree: ({ files, kindOf }) =>
    files.flatMap((file) => {
      const kind = kindOf(file)
      if (kind === undefined || !kind.test) {
        return []
      }
      const tested = file.replace(/\.test\.ts$/, ".ts")
      const colocated = tested !== file && kindOf(tested)?.tested === "colocated"
      if (!colocated) {
        return [
          {
            file,
            message:
              "Tests belong in the package's test/ folder; only a *.pure.test.ts sits in src/, next to its *.pure.ts."
          }
        ]
      }
      if (!files.includes(tested)) {
        return [{ file, message: "A *.pure.test.ts sits next to the *.pure.ts it tests." }]
      }
      return []
    })
})
