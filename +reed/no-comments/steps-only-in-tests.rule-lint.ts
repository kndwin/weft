import * as RuleLint from "@kndwin/reed/RuleLint"

const step = /^ (Arrange|Act|Assert)$/

export const StepsOnlyInTestsLint = RuleLint.make({
  id: "steps-only-in-tests",
  message: "`// Arrange`, `// Act` and `// Assert` mark the steps of a test, so they only appear in *.test.ts files.",
  check: ({ filename, comments, report }) => {
    if (/\.test\.tsx?$/.test(filename)) {
      return {}
    }
    return {
      Program: (node) => {
        for (const comment of comments()) {
          if (step.test(comment.value)) {
            report(node)
          }
        }
      }
    }
  }
})
