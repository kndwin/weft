import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { AnyCommentLint } from "./any-comment.rule-lint.ts"
import { StepsOnlyInTestsLint } from "./steps-only-in-tests.rule-lint.ts"

export const NoCommentsRule = Rule.make({
  id: "no-comments",
  description: RuleDescription.make({
    title: "No comments",
    category: "Code style",
    summary: "Source files have no comments: not `//`, not `/* */`, not JSDoc.",
    points: [
      "Explain with names: a well-named function or type says what a comment would.",
      "The why of a convention belongs in its rule in `+reed/<rule>/`. Design notes belong in the README.",
      "This covers lint-disable comments too, so a check can't be switched off in place.",
      "Two exceptions: `// @ts-expect-error` in type tests, where the comment is the assertion; and `// Arrange`, `// Act`, `// Assert` in `*.test.ts` files (`test-files`).",
      "`any-comment` runs in `reed check`, which an `oxlint-disable` comment can't silence, and the disable comment is itself a comment."
    ],
    examples: [
      RuleExample.make({ code: `export const double = (n: number) => n * 2` }),
      RuleExample.make({
        title: "type-test assertion",
        code: `
          // @ts-expect-error
          export const n: number = "not a number"
        `
      }),
      RuleExample.make({
        title: "test steps in a test",
        file: "packages/example/src/platform/double/double.pure.test.ts",
        code: `
          import { assert, it } from "@effect/vitest"

          it("doubles", () => {
            // Arrange
            const n = 2
            // Act
            const result = n * 2
            // Assert
            assert.strictEqual(result, 4)
          })
        `
      }),
      RuleExample.make({
        title: "test steps outside a test",
        code: `
          // Arrange
          export const n = 1
        `,
        flags: StepsOnlyInTestsLint
      }),
      RuleExample.make({
        title: "line comment",
        code: `
          // doubles a number
          export const double = (n: number) => n * 2
        `,
        flags: AnyCommentLint
      }),
      RuleExample.make({
        title: "JSDoc",
        code: `
          /** Doubles a number. */
          export const double = (n: number) => n * 2
        `,
        flags: AnyCommentLint
      })
    ]
  }),
  linting: [AnyCommentLint, StepsOnlyInTestsLint]
})
