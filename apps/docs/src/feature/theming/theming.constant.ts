import { CodeBlockSchema, type ContentSection, TextBlockSchema } from "../../platform/content/block.schema.ts"

const layerExample = `Layer.succeed(Tokens.Accent, {
  1: "#fdfcfe",
  9: "#6e56cf",
  contrast: "#ffffff",
  // …every step of the scale, 1 to 12, and contrast
})`

export const themingSections: ReadonlyArray<ContentSection> = [
  {
    heading: "Colour scales",
    blocks: [
      TextBlockSchema.make({
        text: "Colours are 12-step Radix-style scales: 1–2 backgrounds, 3–5 component fills (rest, hover, pressed), 6–8 borders, 9–10 solid fills, 11–12 text. The Theme panel swaps the Accent or Gray scale, or generates both from one colour."
      })
    ]
  },
  {
    heading: "Values are layers",
    blocks: [
      TextBlockSchema.make({
        text: "Each token group is one Layer.succeed. A mode is a layer of only the groups it changes. A missing token doesn't compile, and a bad value fails the build."
      }),
      CodeBlockSchema.make({ code: layerExample })
    ]
  }
]

export const themesIntro =
  "shadcn and astryx ship with Weft, beside 14 themes in the style of Anthropic, Linear, Notion, PostHog, Whop, Clay, HQ, Stripe, Granola, Lovable, Mercury, Ramp, Grok Build and Wispr Flow. They aren't made by or affiliated with those companies, and list each brand's font first with a free one after it. Custom is what you build in the Theme panel."

export const sheetSwatches = [
  { label: "Canvas", token: "--gray-1" },
  { label: "Ink", token: "--gray-12" },
  { label: "Surface", token: "--gray-4" },
  { label: "Accent", token: "--accent-9" }
]

export const sheetRadii = [
  { label: "Check", token: "--radius-check" },
  { label: "Control", token: "--radius-control" },
  { label: "Container", token: "--radius-container" },
  { label: "Full", token: "--radius-full" }
]

export const sheetSpacing = ["1", "2", "3", "4", "6", "8", "12"]
