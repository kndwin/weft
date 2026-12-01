import * as RuleLint from "@kndwin/reed/RuleLint"

const raw = /#[0-9a-f]{3,8}\b|(?<![\w-])-?\d*\.?\d+(px|rem|em|ms|s)\b|\b(rgb|rgba|hsl|hsla|oklch)\(/i

export const TokensOnlyLint = RuleLint.make({
  id: "tokens-only",
  message: "Recipe values are tokens, not raw values.",
  check: ({ report }) => {
    const check = (node: any, text: unknown) => {
      const found = typeof text === "string" && text.match(raw)
      if (found) {
        report(node, `Raw value ${JSON.stringify(found[0])}: use a token.`)
      }
    }
    return {
      Literal: (node) => check(node, node.value),
      TemplateElement: (node) => check(node, node.value?.cooked)
    }
  }
})
