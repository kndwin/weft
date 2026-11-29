import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"
import { sources } from "../../platform/content/content.constant.ts"

const layerExample = `Layer.succeed(Tokens.Accent, {
  1: "#fdfcfe",
  9: "#6e56cf",
  contrast: "#ffffff",
  // …every step of the scale, 1 to 12, and contrast
})`

export const themingSections: ReadonlyArray<ContentSection> = [
  {
    heading: "The contract",
    blocks: [
      TextBlockSchema.make({
        text: "Names and kinds only. Each module (TokenColor, TokenLength, …) makes one kind, so a Length can't land where a Color is expected. Every group is also an Effect Context key, which is what a theme provides."
      }),
      TextBlockSchema.make({
        text: "Colours are scales in the style of Radix Colors: twelve steps, each with one job. 1 and 2 are backgrounds, 3 to 5 are component backgrounds at rest, hovered and pressed, 6 to 8 are borders and focus rings, 9 and 10 are solid fills, 11 is muted text and 12 is text. Accent, Danger and the hue scales add contrast, the text that sits on step 9. Gray is the neutral scale and BlackA is a translucent one for overlays. A theme picks the values. The theme panel swaps the whole Accent or Gray scale for any of Radix's published scales, or generates both from a colour you pick, with the same method as Radix's custom palette tool."
      }),
      CodeBlockSchema.make({
        code: sources.contract,
        title: "packages/components/src/platform/token/contract.token.ts",
        lineNumbers: true,
        collapsible: true
      })
    ]
  },
  {
    heading: "Values are layers",
    blocks: [
      TextBlockSchema.make({
        text: "A theme provides a value for each group, the way an app provides services: Layer.succeed with the group as the key. Layer.succeed checks every key of the group, and Theme.make needs a layer that provides every group, so a missing token doesn't compile."
      }),
      CodeBlockSchema.make({ code: layerExample }),
      TextBlockSchema.make({
        text: 'Modes are layers too. A mode provides only the groups it changes, and only values that differ are written. Values are decoded at build time, so "purple" for a colour fails the build with the theme, mode and path.'
      })
    ]
  }
]

export const themesIntro =
  "The two shipped themes, and yours. weft theme copies a shipped one into your app; custom is what the theme panel builds."
