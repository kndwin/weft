import buttonNativeRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.native.ts?raw"
import buttonNativeComponent from "../../../../../packages/components/src/platform/button/button-native.component.ts?raw"
import buttonRuneComponent from "../../../../../packages/components/src/platform/button/button-rune.component.ts?raw"
import loginRuneScreen from "../../platform/platforms/screens/login-rune.component.ts?raw"
import nativeAppFixture from "../../../test/native-app.fixture.ts?raw"
import buttonRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.ts?raw"
import buttonTuiRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.tui.ts?raw"
import buttonWebRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.web.ts?raw"
import buttonTuiComponent from "../../../../../packages/components/src/platform/button/button-tui.component.ts?raw"
import selectLoom from "../../../../../packages/components/src/feature/select/select.loom.ts?raw"
import buttonReactLoom from "../../../../../packages/components/src/platform/button/button-react.loom.tsx?raw"
import shadcnTuiTheme from "../../../../../packages/themes/shadcn/src/shadcn-tui.theme.ts?raw"
import { effectVersion, weftBase } from "@weft/cli/templates"
import { Schema } from "effect"
import { sources } from "../../platform/content/content.constant.ts"
import terminalFrame from "../../platform/content/engine-target.frame.json?raw"
import {
  DiagramBlockSchema,
  EntriesBlockSchema,
  ImageBlockSchema,
  LoomBlockSchema,
  CodeBlockSchema,
  type ContentSection,
  NoticeBlockSchema,
  TerminalBlockSchema,
  TerminalFrameSchema,
  TextBlockSchema
} from "../../platform/content/block.schema.ts"
import type { SystemPageId } from "../../platform/content/system.schema.ts"

const text = (value: string) => TextBlockSchema.make({ text: value })

export const modulesList = `@weft/design-system/token-color       Color tokens, and makeAlpha
@weft/design-system/token-length      Length tokens, and makeCalc
@weft/design-system/token-duration    Duration tokens
@weft/design-system/token-font        font stack tokens
@weft/design-system/token-shadow      box-shadow tokens
@weft/design-system/token-weight      font weight tokens
@weft/design-system/token            the Ref, Group and Input types
@weft/design-system/kit              Kit.make and Kit.makeSingle: parts and their states
@weft/design-system/variant          Variant.make and Variant.makeFlag
@weft/design-system/recipe           Recipe.make, Recipe.makeOverride, and Recipe.Props for a component's props
@weft/design-system/style            typed values: Style.Display.Flex, Style.Length.Zero, Style.Opacity({ value })
@weft/design-system/style-schema      the Schemas behind those values
@weft/design-system/rule             PortableDecl and portableProps: what a recipe may declare
@weft/design-system/engine-target     EngineTarget.make: a target an engine renders, with its own styles and states
@weft/design-system/theme            Theme.make
@weft/design-system/theme-schema      the shape of a compiled theme
@weft/design-system/theme-source      mapVarsToThemeSource: a theme written out as source
@weft/design-system/manifest         Manifest.make: the contract and recipes as data

@weft/engine-html-css/web            the web target and its CSS declarations, for Recipe.makeOverride
@weft/engine-html-css/adapter        the adapter the web engine compiles recipes and themes with
@weft/engine-html-css/classes        getRecipeClasses: a compiled recipe's class names per slot
@weft/engine-html-css/effect-ui-style  EffectUIStyle.make: a one-root recipe as an Effect UI element
@weft/engine-html-css/react-style      ReactStyle.make: a one-root recipe as a React component, variants as props
@weft/engine-html-css/vite           makePlugin, the compiler's own Vite plugin

@weft/engine-tui/tui                 the terminal target, borders and attributes
@weft/engine-tui/styles              getTuiStyles: a recipe resolved to OpenTUI styles

@weft/engine-rune/rune               the Rune desktop target: Kit fonts, elevations and radii
@weft/engine-rune/styles             getRuneStyles: a recipe resolved to Rune style props

@weft/engine-gpui/gpui               the GPUI desktop target: GPUI's style flags
@weft/engine-gpui/styles             getGpuiStyles: a recipe resolved to GPUI style props

@weft/engine-swiftui/swiftui         the SwiftUI target: text styles and font designs
@weft/engine-swiftui/styles          getSwiftUIStyles: a recipe resolved to SwiftUI style props, light and dark at once`

export const tokensFile = `import * as TokenColor from "@weft/design-system/token-color"
import * as TokenDuration from "@weft/design-system/token-duration"
import * as TokenLength from "@weft/design-system/token-length"
import * as TokenWeight from "@weft/design-system/token-weight"

export const Gray = TokenColor.make("gray", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
export const Accent = TokenColor.make("accent", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, "contrast"])
export const Spacing = TokenLength.make("spacing", [1, 2, 4])
export const Radius = TokenLength.make("radius", ["control", "full"])
export const Weight = TokenWeight.make("weight", ["regular", "semibold"])
export const Motion = TokenDuration.make("motion", ["fast"])

export const Tokens = { Gray, Accent, Spacing, Radius, Weight, Motion }
`

export const refsExample = `Tokens.Weight.Semibold
// "var(--weight-semibold)", a Ref<"Weight">: a named key is a PascalCase member

Tokens.Accent({ value: 9 })
// "var(--accent-9)", a Ref<"Color">: a numbered step is called with its key

TokenColor.makeAlpha({ color: Tokens.Accent({ value: 9 }), percent: 12 })
// "color-mix(in oklab, var(--accent-9) 12%, transparent)", still a Ref<"Color">

TokenLength.makeCalc\`\${Tokens.Spacing({ value: 4 })} * 2\`
// "calc(var(--spacing-4) * 2)", a Ref<"Length"> for web overrides only: calc() is CSS`

export const partsFile = `import * as Kit from "@weft/design-system/kit"

const CardDescriptor = Kit.make({
  name: "Card",
  parts: {
    root: { states: { disabled: "[data-disabled]", selected: "[aria-selected=true]" } },
    title: { states: {} },
    body: { states: {} }
  },
  vars: {},
  pseudo: ["hover", "focusVisible"]
})

export interface CardParts extends Kit.Type<typeof CardDescriptor> {}
export const CardParts: CardParts = CardDescriptor

export const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })`

export const webRecipeFile = `import * as Recipe from "@weft/design-system/recipe"
import * as Web from "@weft/engine-html-css/web"
import { BadgeBaseRecipe, CardBaseRecipe } from "./card.component.recipe.ts"
import * as Tokens from "./tokens.ts"

export const CardWebRecipe = Recipe.makeOverride(CardBaseRecipe, Web.Target)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Control,
      transitionProperty: Web.TransitionProperty({ value: ["background-color"] }),
      states: {
        selected: { outlineStyle: Web.OutlineStyle.Solid, outlineColor: Tokens.Accent({ value: 8 }) }
      },
      media: { narrow: { padding: Tokens.Spacing({ value: 2 }) } }
    }
  },
  compound: [{ when: { tone: "accent", compact: true }, root: { borderRadius: Tokens.Radius.Full } }]
})

export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: { root: { borderRadius: Tokens.Radius.Full } }
})`

export const recipeFile = `import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as TokenColor from "@weft/design-system/token-color"
import * as Variant from "@weft/design-system/variant"
import { Schema } from "effect"
import { BadgeParts, CardParts } from "./card.parts.constant.ts"
import * as Tokens from "./tokens.ts"

export const CardBaseRecipe = Recipe.make(CardParts)({
  base: {
    root: {
      display: Style.Display.Flex,
      flexDirection: Style.FlexDirection.Column,
      gap: Tokens.Spacing({ value: 2 }),
      padding: Tokens.Spacing({ value: 4 }),
      background: Tokens.Gray({ value: 2 }),
      transitionDuration: Tokens.Motion.Fast,
      states: {
        hover: { background: TokenColor.makeAlpha({ color: Tokens.Accent({ value: 9 }), percent: 6 }) },
        disabled: { opacity: Style.Opacity({ value: 0.5 }) }
      }
    },
    title: { margin: Style.Length.Zero, color: Tokens.Gray({ value: 12 }), fontWeight: Tokens.Weight.Semibold },
    body: { margin: Style.Length.Zero, color: Tokens.Gray({ value: 11 }) }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: {
          root: { background: Tokens.Accent({ value: 9 }) },
          title: { color: Tokens.Accent.Contrast }
        }
      },
      { default: "plain" }
    ),
    compact: Variant.makeFlag({ root: { padding: Tokens.Spacing({ value: 2 }) } })
  }
})

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      paddingInline: Tokens.Spacing({ value: 1 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
    }
  }
})`

export const typeErrors = `padding: 16                                 // a raw length: use a Length token
color: "#000"                               // a raw colour: use a Color token
padding: Tokens.Accent({ value: 9 })        // a Color where a Length goes
display: "flex"                             // a CSS string: use Style.Display.Flex
cursor: "pointer"                           // web only: it goes in the web override
states: { open: { … } }                     // Badge has no "open" state

// and in a web override:
cursor: "pointer"                           // a CSS string: use Web.Cursor.Pointer`

export const componentFile = `import type * as Recipe from "@weft/design-system/recipe"
import { getRecipeClasses } from "@weft/engine-html-css/classes"
import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import type { Html } from "effect/ui/html"
import { BadgeWebRecipe, CardWebRecipe } from "./card.component.recipe.web.ts"

export type CardProps = Recipe.Props<typeof CardWebRecipe>

export const Card = <Msg>(h: Html.H<Msg>, options: CardProps & { readonly title: string; readonly body: string }) => {
  const classes = getRecipeClasses({ recipe: CardWebRecipe, props: options })
  return h.article.class(classes.root).children(
    h.h3.class(classes.title).children(options.title),
    h.p.class(classes.body).children(options.body)
  )
}

export const Badge = EffectUIStyle.make(BadgeWebRecipe)
`

export const usageExample = `Card(h, { tone: "accent", compact: true, title: "Weft", body: "Styled at build time." })
Badge(h.span, { class: "extra" }).children("New")`

export const effectUiStyleExample = `import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"

export const Badge = EffectUIStyle.make(BadgeWebRecipe)

Badge(h.span, { tone: "accent" }).children("New")
Badge(h.a.attr("href", "/new"), { tone: "accent", class: "pulse" }).children("New")`

export const reactStyleExample = `import * as ReactStyle from "@weft/engine-html-css/react-style"

export const Badge = ReactStyle.make(BadgeWebRecipe)("span")
export const BadgeLink = ReactStyle.make(BadgeWebRecipe)("a")

<Badge tone="accent">New</Badge>
<BadgeLink tone="accent" href="/new">New</BadgeLink>`

export const themeFile = `import * as Theme from "@weft/design-system/theme"
import { Layer } from "effect"
import { Tokens } from "./tokens.ts"

export const brand = Theme.make(Tokens, {
  name: "brand",
  default: true,
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Gray, {
      1: "#fdfcfd",
      2: "#faf9fb",
      3: "#f2eff3",
      4: "#eae7ec",
      5: "#e3dfe6",
      6: "#dbd8e0",
      7: "#d0cdd7",
      8: "#bcbac7",
      9: "#8e8c99",
      10: "#84828e",
      11: "#65636d",
      12: "#211f26"
    }),
    Layer.succeed(Tokens.Accent, {
      1: "#fdfcfe",
      2: "#faf8ff",
      3: "#f4f0fe",
      4: "#ebe4ff",
      5: "#e1d9ff",
      6: "#d4cafe",
      7: "#c2b5f5",
      8: "#aa99ec",
      9: "#6e56cf",
      10: "#654dc4",
      11: "#6550b9",
      12: "#2f265f",
      contrast: "#ffffff"
    }),
    Layer.succeed(Tokens.Spacing, { 1: 4, 2: 8, 4: "1rem" }),
    Layer.succeed(Tokens.Radius, { control: 6, full: 9999 }),
    Layer.succeed(Tokens.Weight, { regular: 400, semibold: 600 }),
    Layer.succeed(Tokens.Motion, { fast: "150 millis" })
  ),
  modes: {
    dark: Layer.mergeAll(
      Layer.succeed(Tokens.Gray, {
          1: "#121113",
          2: "#1a191b",
          3: "#232225",
          4: "#2b292d",
          5: "#323035",
          6: "#3c393f",
          7: "#49474e",
          8: "#625f69",
          9: "#6f6d78",
          10: "#7c7a85",
          11: "#b5b2bc",
          12: "#eeeef0"
      }),
      Layer.succeed(Tokens.Accent, {
          1: "#14121f",
          2: "#1b1525",
          3: "#291f43",
          4: "#33255b",
          5: "#3c2e69",
          6: "#473876",
          7: "#56468b",
          8: "#6958ad",
          9: "#6e56cf",
          10: "#7d66d9",
          11: "#baa7ff",
          12: "#e2ddfe",
          contrast: "#ffffff"
      })
    )
  }
})`

export const themeCss = `:root, [data-theme="brand"] {
  --gray-1: #fdfcfd;
  --accent-9: #6e56cf;
  --accent-contrast: #ffffff;
  --spacing-1: 4px;
  --spacing-4: 1rem;
  --radius-control: 6px;
  --weight-semibold: 600;
  --motion-fast: 150ms;
  /* …every other token */
}
:root[data-mode="dark"], [data-theme="brand"][data-mode="dark"] {
  --gray-1: #121113;
  --accent-9: #6e56cf;
  /* …only the values dark changes */
}`

export const themeError = `Theme "brand" has invalid token values:
expected #hex, rgb(), hsl() or oklch()
  at ["Accent"]["9"]`

export const manifestExample = `import * as Manifest from "@weft/design-system/manifest"
import { CardWebRecipe } from "./card.component.recipe.web.ts"
import { Tokens } from "./tokens.ts"

export const manifest = Manifest.make({ tokens: Tokens, recipes: [CardWebRecipe] })

manifest.tokens.Accent     // { prefix: "accent", kind: "Color", keys: ["1", …, "12", "contrast"] }
manifest.components[0]     // { kit: "Card", slots: ["root", "title", "body"], variants: { … } }`

export const weftViteConfig = `import { makePlugin } from "@weft/vite"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [makePlugin()]
})`

export const engineViteConfig = `import { makePlugin } from "@weft/engine-html-css/vite"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [
    makePlugin({
      include: /\\.(component\\.recipe(\\.[a-z]+)?|theme)\\.ts$/,
      adapter: "@weft/engine-html-css/adapter"
    })
  ]
})`

export const pipelineDiagram = `badge.component.recipe.web.ts
  │  1. Vite transforms a file that matches include
  ▼
evaluated in Vite's SSR runner           Recipe.make and Recipe.makeOverride run as ordinary code
  │  2. each export goes to the adapter
  ▼
adapter.composeOutput(export)            a recipe per slot, global rules, runtime data
  │  3. the engine lowers it
  ▼
CSS rules + class names
  │  4. the file's source is replaced
  ▼
badge.component.recipe.web.ts.weft.css   static CSS, bundled by Vite like any CSS import
badge.component.recipe.web.ts            now a small module of class names`

export const systemFlow = `tokens.ts                      TokenColor.make, TokenLength.make, …   names and kinds
badge.parts.constant.ts        Kit.make                               parts and states
badge.component.recipe.ts      Recipe.make, Variant.make, Style.*     portable declarations per part
badge.component.recipe.web.ts  Recipe.makeOverride(…, Web.Target)     what only the web does
brand.theme.ts                 Theme.make                             a value for every token
                                  │
                                  ▼  vite build, through @weft/engine-html-css
static CSS                     class rules per part and variant, and CSS variables per theme
badge.component.recipe.web.ts  a small module of class names
                                  │
                                  ▼  render
getRecipeClasses(props)        "Badge_root__c3mjl8 Badge_root_tone_accent__bgvbr1 …"`

export const badgeWebRecipeFile = `import * as Recipe from "@weft/design-system/recipe"
import * as Web from "@weft/engine-html-css/web"
import { BadgeBaseRecipe } from "./badge.component.recipe.ts"
import * as Tokens from "./tokens.ts"

export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Default,
      media: { narrow: { paddingInline: Tokens.Spacing({ value: 2 }) } }
    }
  }
})`

export const badgeRecipeFile = `import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Variant from "@weft/design-system/variant"
import { Schema } from "effect"
import * as Tokens from "./tokens.ts"

const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 1 }),
      color: Tokens.Gray({ value: 12 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: { root: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } }
      },
      { default: "plain" }
    ),
    pill: Variant.makeFlag({ root: { paddingInline: Tokens.Spacing({ value: 2 }) } })
  },
  compound: [{ when: { tone: "accent", pill: true }, root: { fontWeight: Tokens.Weight.Semibold } }]
})`

export const badgeCss = `.Badge_root__c3mjl8{display:inline-flex;padding-inline:var(--spacing-1);color:var(--gray-12);border-radius:var(--radius-full);cursor:default}
.Badge_root__c3mjl8[data-active]{color:var(--accent-11)}
@media screen and (max-width: 860px){.Badge_root__c3mjl8{padding-inline:var(--spacing-2)}}
.Badge_root_tone_accent__bgvbr1{background:var(--accent-9);color:var(--accent-contrast)}
.Badge_root_pill_true__1pwhmcc{padding-inline:var(--spacing-2)}
.Badge_root_compound_0__1l4zj2a{font-weight:var(--weight-semibold)}`

export const badgeCssBuild = `.ac3mjl8{display:inline-flex;padding-inline:var(--spacing-1);color:var(--gray-12);border-radius:var(--radius-full);cursor:default}
.ac3mjl8[data-active]{color:var(--accent-11)}
@media screen and (max-width: 860px){.ac3mjl8{padding-inline:var(--spacing-2)}}
.abgvbr1{background:var(--accent-9);color:var(--accent-contrast)}
.a1pwhmcc{padding-inline:var(--spacing-2)}
.a1l4zj2a{font-weight:var(--weight-semibold)}`

export const badgeModule = `import "./badge.component.recipe.web.ts.weft.css"
import { composeRecipe as __recipe } from "@weft/engine-html-css/runtime"
export const BadgeWebRecipe = {
	...{
		"kit": "Badge",
		"variants": {
			"tone": {
				"values": ["plain", "accent"],
				"default": "plain"
			},
			"pill": {
				"values": ["true", "false"],
				"default": false
			}
		}
	},
	"slots": { "root": __recipe({ runtime: {
		"base": "Badge_root__c3mjl8",
		"variants": {
			"tone": {
				"plain": "Badge_root_tone_plain__1yhq9jt",
				"accent": "Badge_root_tone_accent__bgvbr1"
			},
			"pill": {
				"true": "Badge_root_pill_true__1pwhmcc",
				"false": "Badge_root_pill_false__1lvh0xj"
			}
		},
		"defaults": {
			"tone": "plain",
			"pill": "false"
		},
		"compound": [{
			"variants": {
				"tone": "accent",
				"pill": "true"
			},
			"className": "Badge_root_compound_0__1l4zj2a"
		}]
	} }) }
}`

export const badgeRuntimeCalls = `BadgeWebRecipe.slots.root()
// "Badge_root__c3mjl8 Badge_root_tone_plain__1yhq9jt Badge_root_pill_false__1lvh0xj"

BadgeWebRecipe.slots.root({ tone: "accent", pill: true })
// "Badge_root__c3mjl8 Badge_root_tone_accent__bgvbr1 Badge_root_pill_true__1pwhmcc Badge_root_compound_0__1l4zj2a"`

export const outputShape = `interface Output {
  readonly recipes?: Record<string, Recipe>
  readonly globals?: ReadonlyArray<GlobalRule>
  readonly runtime: Record<string, unknown>
  readonly recipesAt?: string
}

interface Recipe {
  readonly kind: "recipe"
  readonly debugId: string
  readonly base: StyleRule
  readonly variants: Record<string, Record<string, StyleRule>>
  readonly defaultVariants: Record<string, string>
  readonly compoundVariants: ReadonlyArray<{ readonly variants: Record<string, unknown>; readonly style: StyleRule }>
}

interface GlobalRule {
  readonly kind: "global"
  readonly selector: string
  readonly vars?: Record<string, string>
  readonly style?: StyleRule
}

interface StyleRule {
  readonly [property: string]: unknown
  readonly vars?: Record<string, string>
  readonly selectors?: Record<string, StyleRule>
  readonly "@media"?: Record<string, StyleRule>
}`

export const adapterFile = `import type { ComposeOutputInput, Output } from "@weft/engine-html-css/rules"
import { Predicate } from "effect"

const isBox = (value: unknown): value is { readonly box: { readonly padding: number } } =>
  Predicate.hasProperty(value, "box")

export const composeOutput = ({ value, exportName }: ComposeOutputInput): Output | undefined => {
  if (!isBox(value)) return undefined
  return {
    runtime: {},
    recipes: {
      root: {
        kind: "recipe",
        debugId: exportName,
        base: { padding: value.box.padding, selectors: { "&:hover": { opacity: 0.8 } } },
        variants: { tight: { true: { padding: 0 }, false: {} } },
        defaultVariants: { tight: "false" },
        compoundVariants: []
      }
    }
  }
}`

export const adapterInput = `export const Panel = { box: { padding: 12 } }
export const label = "Panel"`

export const adapterCss = `.Panel__1nyqod6{padding:12px}
.Panel__1nyqod6:hover{opacity:0.8}
.Panel_tight_true__1skmt4l{padding:0}`

export const adapterUse = `Panel.root()                // "Panel__1nyqod6 Panel_tight_false__1pbhb0e"
Panel.root({ tight: true })  // "Panel__1nyqod6 Panel_tight_true__1skmt4l"
label                        // "Panel", passed through untouched`

const loomOpen = `pnpm dev

  ➜  Local:   http://localhost:5173/
  ➜  Loom:    http://localhost:5173/__weft/loom`

const loomStepKinds = `scenarios: {
  // a message the component handles, dispatched as if the component sent it
  opens: [SelectMessageSchema.RequestedOpen()],

  // a function that gets the rendered root, for real DOM events
  "opens with the keyboard": [
    (root: HTMLElement) =>
      HtmlLocator.keydown(HtmlLocator.getByRole(root, "combobox", { name: "Fruit" }), "ArrowDown")
  ],

  // its own args, merged over the loom's
  "click while disabled": {
    args: { disabled: true },
    steps: [(root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "combobox"))]
  }
}`

const loomConfig = `import * as WeftConfig from "@weft/cli/weft-config"
import { brand } from "./src/brand.theme.ts"
import { dark } from "./src/dark.theme.ts"

export default WeftConfig.make({
  themes: [brand, dark],              // the theme switcher in Loom
  loom: {
    include: ["src/**/*.loom.ts"],    // the default
    theme: brand                      // the theme Loom opens with; the first theme if left out
  }
})`

const loomAddresses = `/__weft/loom?story=Select&scenario=opens            a scenario
/__weft/loom?story=Select&theme=astryx&mode=dark   the playground, in a theme and mode
/__weft/loom?story=Pricing&view=full&width=phone   only the story, 390px wide
/__weft/loom?follow=sketches&view=full             whichever sketch was saved last`

const loomSketch = `import * as Loom from "@weft/loom/loom"
import { Button } from "@/components/ui/button"
import { HStack, VStack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"

const Plan = (h: Parameters<Loom.Loom["render"]>[0], name: string, price: string) =>
  VStack(h.div, { gap: "2" }).children(
    Text(h.div, { weight: "semibold" }).children(name),
    Text(h.div, { size: "6" }).children(price),
    Button(h, { tone: "primary", children: \`Choose \${name}\` })
  )

export const PricingSideBySide = Loom.make({
  title: "Pricing: side by side",
  args: {},
  render: (h) => HStack(h.div, { gap: "6" }).children(Plan(h, "Free", "$0"), Plan(h, "Pro", "$12")),
  scenarios: {}
})

export const PricingStacked = Loom.make({
  title: "Pricing: stacked",
  args: {},
  render: (h) => VStack(h.div, { gap: "4" }).children(Plan(h, "Free", "$0"), Plan(h, "Pro", "$12")),
  scenarios: {}
})`

const loomRoute = `import { makePlugin } from "@weft/vite"

export default defineConfig({
  plugins: [makePlugin({ route: "/loom" })]
})`

export interface SystemPageContent {
  readonly notice?: ReturnType<typeof NoticeBlockSchema.make>
  readonly sections: ReadonlyArray<ContentSection>
}

const targetTokens = `import * as Style from "@weft/design-system/style"
import * as Tokens from "./tokens.ts"

display: Style.Display.InlineFlex,          // a Style value: layout, the same in every theme
gap: Tokens.Spacing({ value: 2 }),          // a numbered token step
color: Tokens.Gray({ value: 12 }),
fontWeight: Tokens.Weight.Semibold,         // a named token key
opacity: Style.Opacity({ value: 0.5 })      // a Style number, checked when it's made`

const targetUse = `const look = { theme: shadcnTui, mode: "dark" }

h.box.children(
  ButtonTui(h, look, { tone: "primary", label: "Save" }),
  ButtonTui(h, look, { tone: "neutral", label: "Cancel", focused: true })
)`

const release: string = import.meta.env["VITE_WEFT_RELEASE"]

const install = (names: ReadonlyArray<string>) =>
  `pnpm add ${names.map((name) => `${weftBase}/${name}@${release}`).join(" ")}`

export const composeLayers = `tokens.ts        Tokens.Accent, Tokens.Weight.Semibold   named values, typed by kind
Style            Style.Display.Flex, Style.Length.Zero   keywords and numbers
x.recipe.ts      Recipe.make(XParts)({ … })              the look, for every engine
x.recipe.web.ts  Recipe.makeOverride(X, Web.Target)      what only a browser does
x.recipe.tui.ts  Recipe.makeOverride(X, Tui.Target)      what only a terminal does
x.theme.ts       Theme.make(Tokens, { layer, modes })    a value for every token
engine           engine-html-css, engine-tui             override + theme → output
component        getRecipeClasses, getTuiStyles          props pick the result`

export const composeOrder = `const classes = getRecipeClasses({ recipe: CardWebRecipe, props: { tone: "accent", compact: true } })

// root, in order, later wins:
// 1. base           display: flex, padding: var(--spacing-4), background: var(--gray-2)
// 2. tone=accent    background: var(--accent-9)
// 3. compact        padding: var(--spacing-2)
// 4. compound       { tone: "accent", compact: true } → borderRadius: var(--radius-full)   (from the web override)
// 5. states         :hover, [data-disabled], …: a state adds a selector, so it wins while it's active
//
// then the theme on the page sets --spacing-2, --accent-9, --radius-full, … for its mode`

export const composeMerge = `// card.component.recipe.ts                       // card.component.recipe.web.ts
base.root: {                                     base.root: {
  padding: Tokens.Spacing({ value: 4 }),           borderRadius: Tokens.Radius.Control,
  states: { hover: { background: … } }             states: { selected: { outlineStyle: Web.OutlineStyle.Solid } }
}                                                }

// CardWebRecipe, after Recipe.makeOverride:
base.root: {
  padding: var(--spacing-4),
  borderRadius: var(--radius-control),
  states: { hover: { background: … }, selected: { outlineStyle: solid } }
}`

export const webInstall = install(["design-system", "engine-html-css", "vite"])

export const tuiInstall = `${install(["design-system", "engine-tui"])}
pnpm add @opentui/core`

export const tuiResolve = `getTuiStyles({
  recipe: ButtonTuiRecipe,
  theme: shadcnTui,
  mode: "dark",
  props: { tone: "primary" },
  states: { focusVisible: true }
})
// {
//   root: {
//     box: { alignItems: "center", justifyContent: "center", gap: 1, height: 3, paddingLeft: 2, paddingRight: 2,
//            border: true, borderStyle: "rounded", borderColor: "#e5e5e5", backgroundColor: "#e5e5e5", … },
//     text: { fg: "#171717", attributes: 1 },
//     dropped: ["fontFamily", "fontSize", "whiteSpace", "transitionDuration"]
//   }
// }`

export const nativeInstall = `${install(["design-system", "engine-native"])}
pnpm add @effect/ui-native@${effectVersion}`

export const nativeApp =
  nativeAppFixture
    .replace(
      'import { ButtonNative } from "@weft/components/button-native"',
      'import { Button } from "./components/ui/button.ts"'
    )
    .replace("ButtonNative(h, look", "Button(h, look")
    .replace('from "@weft/theme-shadcn"', 'from "./themes/shadcn.theme.ts"') +
  `
NativeApp.register(NativeApp.mount(App, {}))`.replace("NativeApp.register", "// src/main.ts\nNativeApp.register")

export const nativeResolve = `getNativeStyles({ recipe: ButtonNativeRecipe, theme: shadcn, mode: "dark", props: { tone: "primary" } })
// {
//   root: {
//     view: { display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//             borderWidth: 1, borderStyle: "solid", borderRadius: 8, borderCurve: "continuous",
//             backgroundColor: "#e5e5e5", borderColor: "#e5e5e5", height: 36, paddingInline: 16 },
//     text: { fontFamily: "Geist", fontSize: 14, fontWeight: "500", textDecorationLine: "none", color: "#171717" },
//     dropped: ["whiteSpace", "transitionDuration"]
//   }
// }`

export const nativeLengths = `"8px"      →  8
"0.5rem"   →  8         a rem is 16 points
"100%"     →  "100%"
Style.Length.Auto  →  "auto"
Style.LineHeight({ value: 1.5 }) with fontSize 14  →  lineHeight: 21`

export const nativeColors = `"oklch(0.922 0 0)"                                   →  "#e5e5e5"
"rgb(0 0 0 / 0.5)"                                   →  "#00000080"
"color-mix(in oklab, var(--accent-9) 8%, transparent)"  →  "#e5e5e514"`

export const nativeShadows = `"0 1px 2px rgb(0 0 0 / 0.05)"
// → shadowColor: "#000000", shadowOffset: { width: 0, height: 1 },
//   shadowOpacity: 0.05, shadowRadius: 2, elevation: 2`

export const nativeDropped = `// getNativeStyles(…).root
dropped: ["whiteSpace", "transitionDuration"]`

export const nativeOnly = `base: {
  root: {
    borderRadius: Tokens.Radius.Control,
    borderCurve: Native.BorderCurve.Continuous,
    states: { active: { opacity: Style.Opacity({ value: 0.85 }) } }
  }
}`

export const engineTargetExample = `import * as EngineTarget from "@weft/design-system/engine-target"
import { Schema } from "effect"

export const Target = EngineTarget.make("canvas", {
  extensions: Schema.Struct({ cornerSmoothing: Schema.optional(Schema.Number) }),
  states: ["disabled", "pressed", "focusVisible"]
})`

export const ideaTokens = `Tokens.Accent({ value: 9 })   // "var(--accent-9)", a Color
Tokens.Radius.Full            // "var(--radius-full)", a Length
Tokens.Weight.Semibold        // "var(--weight-semibold)", a Weight`

export const ideaStyle = `Style.Display.Flex
Style.FlexDirection.Column
Style.Length.Zero
Style.Opacity({ value: 0.5 })`

export const ideaRecipe = `Recipe.make(BadgeParts)({
  base: { root: { paddingInline: Tokens.Spacing({ value: 1 }), color: Tokens.Gray({ value: 12 }) } },
  variants: { pill: Variant.makeFlag({ root: { paddingInline: Tokens.Spacing({ value: 2 }) } }) }
})`

export const ideaEngines = `Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: { root: { cursor: Web.Cursor.Default } }
})

Recipe.makeOverride(BadgeBaseRecipe, Tui.Target)({
  base: { root: { border: Tui.Border.Rounded } }
})`

export const packageDesignSystem = `import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Theme from "@weft/design-system/theme"
import * as TokenColor from "@weft/design-system/token-color"`

export const desktopInstall = `pnpm add @just-be/effect-rune     # or effect-gpui, or effect-swiftui
${install(["design-system", "engine-rune"])}
pnpm weft add button text stack --platform rune`

export const desktopRuneMain = `import { RuneApp } from "@just-be/effect-rune"
import { shadcn } from "./themes/shadcn.theme.ts"
import LoginScreen from "./login.ts"

RuneApp.run(LoginScreen, { look: { theme: shadcn, mode: "dark" } })
// npx effect-rune run main.ts --theme dark`

export const desktopGpuiView = `import { Button } from "./components/ui/button.ts"
import { VStack } from "./components/ui/stack.ts"
import { Text } from "./components/ui/text.ts"

view: (h) =>
  VStack(h, look, {
    gap: "4",
    children: [
      Text(h, look, { size: "6", weight: "semibold", children: "Sign in to Weft" }),
      Button(h, look, { tone: "primary", label: "Sign in", onPress: "Submitted" })
    ]
  })`

export const desktopSwiftUIView = `import "effect-swiftui/runtime"
import { Button } from "./components/ui/button.ts"
import { VStack } from "./components/ui/stack.ts"
import { Text } from "./components/ui/text.ts"

view: (h) =>
  VStack(h, look, {
    gap: "4",
    children: [
      Text(h, look, { size: "6", weight: "semibold", children: "Sign in to Weft" }),
      Button(h, look, { tone: "primary", label: "Sign in", onPress: Msg.Submitted() })
    ]
  })`

export const desktopTargets = `Rune     getRuneStyles     style, container: row | col | box
GPUI     getGpuiStyles     style, container: row | column | div
SwiftUI  getSwiftUIStyles  box, stack, label, container: stack | row | zStack`

export const packageNative = `getNativeStyles({ recipe: ButtonNativeRecipe, theme: shadcn, mode: "dark", props: { tone: "primary" } })`

export const packageRune = `getRuneStyles({ recipe: ButtonRuneRecipe, theme: shadcn, mode: "dark", props: { tone: "primary" } })
// root: { style: { px: 12, h: 32, fill: "#6e56cf", radius: 6, … }, container: "row", dropped: [] }`

export const packageGpui = `getGpuiStyles({ recipe: ButtonGpuiRecipe, theme: shadcn, mode: "dark", props: { tone: "primary" } })
// root: { style: { px: 12, h: 32, bg: "#6e56cf", rounded: 6, items_center: true, … }, container: "row", dropped: [] }`

export const packageSwiftUI = `getSwiftUIStyles({ recipe: ButtonSwiftUIRecipe, theme: shadcn, props: { tone: "primary" } })
// root.box: { padding: { top: 6, leading: 12, … }, fill: { light: "#3e63dd", dark: "#6e56cf" }, cornerRadius: 6 }`

export const packageTui = `getTuiStyles({ recipe: ButtonTuiRecipe, theme: shadcnTui, mode: "dark", props: { tone: "primary" } })`

export const kindColor = `Layer.succeed(Tokens.Accent, { 9: "#6e56cf", 10: "oklch(0.52 0.2 288)", contrast: "#ffffff" /* …every step */ })`
export const kindLength = `Layer.succeed(Tokens.Spacing, { 1: 4, 2: "8px", 4: "1rem" })`
export const kindDuration = `Layer.succeed(Tokens.Motion, { fast: "150 millis" })`
export const kindFont = `Layer.succeed(Tokens.Font, { body: ["Geist", "system-ui", "sans-serif"], mono: ["Geist Mono", "monospace"], display: ["Geist", "system-ui", "sans-serif"] })`
export const kindShadow = `Layer.succeed(Tokens.Shadow, { control: "0 1px 2px rgb(0 0 0 / 0.05)", overlay: "none" })`
export const kindWeight = `Layer.succeed(Tokens.Weight, { regular: 400, semibold: 600 })`

export const engineWeb = `getRecipeClasses({ recipe: BadgeWebRecipe, props: { tone: "accent" } })
// { root: "Badge_root__c3mjl8 Badge_root_tone_accent__bgvbr1 Badge_root_pill_false__1lvh0xj" }`

export const tuiMapped = `fontWeight: Tokens.Weight.Semibold       →  text.attributes: bold
opacity: Style.Opacity({ value: 0.5 })    →  text.attributes: dim
padding: Tokens.Spacing({ value: 2 })     →  box.padding: 2
background: Tokens.Accent({ value: 9 })   →  box.backgroundColor: "#e5e5e5"`

export const tuiDropped = `// getTuiStyles(…).root
dropped: ["fontFamily", "fontSize", "whiteSpace", "transitionDuration"]`

export const tuiOnly = `base: {
  root: {
    border: Tui.Border.Rounded,
    states: { focusVisible: { attributes: [Tui.Attribute.Bold] } }
  }
}`

export const cssBase = `.Badge_root__c3mjl8{display:inline-flex;padding-inline:var(--spacing-1);color:var(--gray-12);border-radius:var(--radius-full);cursor:default}`
export const cssStates = `.Badge_root__c3mjl8[data-active]{color:var(--accent-11)}`
export const cssMedia = `@media screen and (max-width: 860px){.Badge_root__c3mjl8{padding-inline:var(--spacing-2)}}`
export const cssVariants = `.Badge_root_tone_accent__bgvbr1{background:var(--accent-9);color:var(--accent-contrast)}`
export const cssFlags = `.Badge_root_pill_true__1pwhmcc{padding-inline:var(--spacing-2)}`
export const cssCompound = `.Badge_root_compound_0__1l4zj2a{font-weight:var(--weight-semibold)}`

export const kitRecipeTokens = `import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Theme from "@weft/design-system/theme"
import * as TokenColor from "@weft/design-system/token-color"
import * as TokenLength from "@weft/design-system/token-length"
import * as Variant from "@weft/design-system/variant"
import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import * as Web from "@weft/engine-html-css/web"
import { Layer, Schema } from "effect"

// tokens.ts: the names, and the kind of each. No values.
export const Gray = TokenColor.make("gray", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
export const Accent = TokenColor.make("accent", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, "contrast"])
export const Spacing = TokenLength.make("spacing", [1, 2, 4])
export const Radius = TokenLength.make("radius", ["control", "full"])
export const Tokens = { Gray, Accent, Spacing, Radius }

// badge.parts.constant.ts: the kit. Badge has one part, root, with an active state.
export const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

// badge.component.recipe.ts: each part of the kit, styled with tokens and Style values.
export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 1 }),
      color: Tokens.Gray({ value: 12 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      { plain: {}, accent: { root: { background: Tokens.Accent({ value: 9 }), color: Tokens.Accent.Contrast } } },
      { default: "plain" }
    )
  }
})

// badge.component.recipe.web.ts: what only the web engine can draw.
export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: { root: { borderRadius: Tokens.Radius.Full, cursor: Web.Cursor.Default } }
})

// brand.theme.ts: a value for every token, per mode.
export const brand = Theme.make(Tokens, {
  name: "brand",
  default: true,
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Gray, { 1: "#fdfcfd", 2: "#faf9fb" /* …to 12 */ }),
    Layer.succeed(Tokens.Accent, { 1: "#fdfcfe", 2: "#faf8ff", contrast: "#ffffff" /* …to 12 */ }),
    Layer.succeed(Tokens.Spacing, { 1: 4, 2: 8, 4: 16 }),
    Layer.succeed(Tokens.Radius, { control: 6, full: 9999 })
  )
})

// badge.component.ts: props pick a variant, the engine already wrote the CSS.
export const Badge = EffectUIStyle.make(BadgeWebRecipe)
Badge(h.span, { tone: "accent" }).attr("data-active", "").children("New")`

const sourcePages = {
  targets: {
    notice: NoticeBlockSchema.make({
      text: "Every component is written as a portable recipe with a web override. Text and Button also render in a terminal, through @weft/engine-tui, and Button on iOS and Android, through @weft/engine-native; the other components have no version for those engines yet. The Engines tab shows each target end to end."
    }),
    sections: [
      {
        heading: "One recipe",
        blocks: [
          text(
            "A recipe says how a component looks using only portable styles: layout, spacing, colour, weight, states. Values are typed, so an engine reads data instead of parsing CSS strings. Keywords and numbers come from @weft/design-system/style, and tokens are named members or numbered steps: Tokens.Weight.Semibold, Tokens.Spacing({ value: 2 })."
          ),
          CodeBlockSchema.make({ code: targetTokens }),
          CodeBlockSchema.make({
            code: buttonRecipe,
            title: "button.component.recipe.ts",
            lineNumbers: true,
            collapsible: true
          })
        ]
      },
      {
        heading: "An override per target",
        blocks: [
          text(
            "Each engine declares an EngineTarget: its name, the extra styles it understands, and which states it can show. What only one target can do goes in an override of the recipe for that target. The recipe never names an engine; the override does. Recipe.makeOverride checks the override against its target, so a cursor in the terminal override, or a hover state, is a type error."
          ),
          CodeBlockSchema.make({ code: buttonWebRecipe, title: "button.component.recipe.web.ts" }),
          CodeBlockSchema.make({ code: buttonTuiRecipe, title: "button.component.recipe.tui.ts" }),
          text(
            "An override is a whole recipe for its target: the recipe's styles with the target's merged in. The web engine compiles web overrides and leaves other targets' alone, so terminal styles never reach the browser. Splitting every component this way left the web CSS the same, selector for selector."
          )
        ]
      },
      {
        heading: "A theme per target",
        blocks: [
          text(
            "A theme can extend another and change only some of its groups. In a terminal a length is a number of cells, so the terminal theme gives Spacing, Size and Stroke in cells and keeps every colour and mode from shadcn. The terminal engine converts oklch(), rgb() and hex colours to the hex a terminal takes."
          ),
          CodeBlockSchema.make({ code: shadcnTuiTheme, title: "shadcn-tui.theme.ts", collapsible: true })
        ]
      }
    ]
  },
  tui: {
    notice: NoticeBlockSchema.make({
      text: "@weft/engine-tui renders the same recipes in a terminal, through OpenTUI. It resolves a recipe at runtime, so there's no build step: a terminal override, a theme with lengths in cells, and one call per render."
    }),
    sections: [
      {
        heading: "1. Install",
        blocks: [
          text(
            "The design system and the terminal engine, from Weft's pkg.pr.new release, and OpenTUI. @effect/ui-opentui, the Effect UI renderer for OpenTUI, comes from npm at the Effect version Weft is built against."
          ),
          CodeBlockSchema.make({ code: tuiInstall, language: "shell" })
        ]
      },
      {
        heading: "2. A terminal override",
        blocks: [
          text(
            "Start from the component's portable recipe and add what only a terminal can do: a border style and text attributes, from @weft/engine-tui/tui. Tui.Target lists the states a terminal can show, so a hover state here is a type error."
          ),
          CodeBlockSchema.make({ code: buttonTuiRecipe, title: "button.component.recipe.tui.ts" })
        ]
      },
      {
        heading: "3. A theme in cells",
        blocks: [
          text(
            "In a terminal a length is a number of cells. A terminal theme extends a web one and replaces only the length groups, so colours and modes stay the same. Colours in oklch(), rgb() or hex become the hex a terminal takes."
          ),
          CodeBlockSchema.make({ code: shadcnTuiTheme, title: "shadcn-tui.theme.ts", collapsible: true })
        ]
      },
      {
        heading: "4. Resolve and render",
        blocks: [
          text(
            "getTuiStyles picks the variants and compound rules for the props, applies the active states, reads tokens from the theme for the mode, and returns OpenTUI box and text styles per slot. It also lists what it dropped."
          ),
          CodeBlockSchema.make({ code: tuiResolve }),
          CodeBlockSchema.make({ code: buttonTuiComponent, title: "button-tui.component.ts" }),
          CodeBlockSchema.make({ code: targetUse })
        ]
      },
      {
        heading: "5. What you get",
        blocks: [
          text(
            "This is what Button renders in the shadcn terminal theme, dark. It's captured by a test that mounts them in OpenTUI's headless renderer, so CI fails if the output changes and this frame isn't updated."
          ),
          TerminalBlockSchema.make({
            title: "OpenTUI, 64 × 5",
            frame: Schema.decodeUnknownSync(TerminalFrameSchema)(JSON.parse(terminalFrame))
          })
        ]
      }
    ]
  },
  native: {
    notice: NoticeBlockSchema.make({
      text: "@weft/engine-native renders the same recipes on iOS and Android through @effect/ui-native, Effect UI's Fabric host for React Native without React. Like the terminal engine it resolves a recipe at runtime, so there's no build step, and it reads your web theme as it is."
    }),
    sections: [
      {
        heading: "1. Install",
        blocks: [
          text(
            "In an Expo or React Native app on the New Architecture, add the design system and the native engine from Weft's pkg.pr.new release, and @effect/ui-native from npm, at the Effect version Weft is built against. Set the app up as the @effect/ui-native README describes: NativeApp.register in the entry module, and NativeMetro.withEffectUi in metro.config.ts."
          ),
          CodeBlockSchema.make({ code: nativeInstall, language: "shell" })
        ]
      },
      {
        heading: "2. A native override",
        blocks: [
          text(
            "Start from the component's portable recipe and add what only a native view draws, from @weft/engine-native/native: a corner radius, iOS's continuous corner curve, and how it looks while a finger is on it. Native.Target lists the states a native view can show. There's no hover, so a hover state here is a type error."
          ),
          CodeBlockSchema.make({ code: buttonNativeRecipe, title: "button.component.recipe.native.ts" })
        ]
      },
      {
        heading: "3. Your theme, as it is",
        blocks: [
          text(
            "A native view measures in points, and the web theme's lengths convert cleanly: px become points and a rem is 16. Colours in oklch(), rgb(), hex or color-mix() become the hex React Native takes. So unlike the terminal, a native app needs no theme of its own: pass shadcn, astryx or yours."
          )
        ]
      },
      {
        heading: "4. Resolve and render",
        blocks: [
          text(
            "getNativeStyles picks the variants and compound rules for the props, applies the active states, reads tokens from the theme for the mode, and returns a React Native view style and text style per slot, with what it dropped. ButtonNative resolves the recipe twice, at rest and with active on, and hands the second to Pressable as its pressedStyle, so pressing restyles without a render."
          ),
          CodeBlockSchema.make({ code: nativeResolve }),
          CodeBlockSchema.make({ code: buttonNativeComponent, title: "button-native.component.ts" }),
          CodeBlockSchema.make({ code: nativeApp, title: "src/app.ts" }),
          text(
            "Button is the first component with a native version. The rest follow the same shape: an override next to the recipe, and a component that renders ui-native elements with the styles getNativeStyles returns."
          )
        ]
      }
    ]
  },
  "native-output": {
    sections: [
      {
        heading: "What a native view shows",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "Lengths",
                text: "Every length becomes points or a percentage. Padding, margin and inset keep their logical names, paddingInline and marginBlock, which React Native reads directly. A line height is a multiple of the font size in a recipe, and a number of points on native, so the engine multiplies it out.",
                mono: false,
                code: nativeLengths,
                language: "plain"
              },
              {
                title: "Colours",
                text: "React Native has no oklch() or color-mix(), so the engine turns every colour into hex, keeping transparency as an alpha byte.",
                mono: false,
                code: nativeColors,
                language: "plain"
              },
              {
                title: "Shadows",
                text: "A box shadow token becomes iOS's shadow props and an Android elevation from its first shadow. none clears both.",
                mono: false,
                code: nativeShadows
              },
              {
                title: "View and text",
                text: "A native view doesn't style its text, so each slot comes back as two styles: layout, background, border and shadow for the view, and colour, font and text decoration for the text inside it.",
                mono: false
              },
              {
                title: "Dropped",
                text: "white-space, text overflow, cursor, transitions and anything else a native view can't show. Like the terminal engine, it lists what it dropped for each slot, so nothing is skipped silently.",
                mono: false,
                code: nativeDropped
              },
              {
                title: "Native only",
                text: "borderRadius and its corners, borderCurve (circular or continuous), elevation, and includeFontPadding for Android text, in a native override.",
                mono: false,
                code: nativeOnly
              }
            ]
          })
        ]
      },
      {
        heading: "How a recipe resolves",
        blocks: [
          text(
            "The engine walks the same order as the web and terminal engines, base, then each variant value, then matching compound rules, then states, later wins, through getSlotDeclarations from @weft/design-system/resolve, which all the runtime engines share. Token references are read from the theme's values for the mode, so switching mode or theme is just another render."
          )
        ]
      }
    ]
  },
  "tui-output": {
    sections: [
      {
        heading: "What a terminal shows",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "Mapped",
                text: "display, flex direction, wrap and alignment, position and insets, gap, padding, margin, sizes, colour, background, border, weight (semibold and up is bold), italic, underline, uppercase, and opacity below 1 as dim.",
                mono: false,
                code: tuiMapped,
                language: "plain"
              },
              {
                title: "Dropped",
                text: "font size, line height, font family, white space, overflow, text alignment and transitions. The engine lists what it dropped for each slot, so nothing is skipped silently.",
                mono: false,
                code: tuiDropped
              },
              {
                title: "Terminal only",
                text: "border (single, rounded, double, heavy, or half: a solid fill with half-height rows above and below) and attributes (bold, dim, italic, underline, inverse), in a terminal override.",
                mono: false,
                code: tuiOnly
              }
            ]
          })
        ]
      },
      {
        heading: "How a recipe resolves",
        blocks: [
          text(
            "Nothing is compiled ahead of time. The terminal override reaches the engine as data: the web build inlines it as JSON, and outside a build it's just the module. On each render the engine walks the same order the web engine compiles: base, then each variant value, then matching compound rules, then states, later wins. Token references are read from the theme's values for the mode, so switching mode or theme is just another render."
          )
        ]
      }
    ]
  },
  overview: {
    notice: NoticeBlockSchema.make({
      text: "The Components docs are about using Weft's components. These pages are about what's underneath: the design-system interface those components are written in, and the engines that render it. Read them to write your own components, change the token contract, or render Weft somewhere new."
    }),
    sections: [
      {
        heading: "Kit, recipe, tokens",
        blocks: [
          text(
            "A component is three things that meet in a recipe. The kit names its parts and the states each part can show. The tokens name the design values. The recipe styles each part with tokens, and a theme and an engine turn those names into pixels. Step through it:"
          ),
          DiagramBlockSchema.make({
            title: "How a kit, a recipe and tokens fit together",
            idle: "Nothing has a look yet.",
            width: 100,
            height: 62,
            nodes: [
              { id: "kit", label: "Kit.make", caption: "Parts and states", x: 15, y: 8 },
              { id: "tokens", label: "tokens.ts", caption: "Names and kinds", x: 85, y: 8 },
              { id: "recipe", label: "Recipe.make", caption: "Parts styled with tokens", x: 50, y: 30 },
              { id: "override", label: "makeOverride", caption: "What one engine adds", x: 15, y: 54 },
              { id: "engine", label: "Engine", caption: "CSS or terminal styles", x: 50, y: 54 },
              { id: "theme", label: "Theme.make", caption: "A value per token", x: 85, y: 54 }
            ],
            edges: [
              { from: "kit", to: "recipe", shape: "elbow" },
              { from: "tokens", to: "recipe", shape: "elbow" },
              { from: "recipe", to: "override", shape: "elbow" },
              { from: "tokens", to: "theme", dashed: true },
              { from: "override", to: "engine" },
              { from: "theme", to: "engine" }
            ],
            steps: [
              {
                caption: "Kit.make names a component's parts and the states each part can show.",
                nodes: ["kit"],
                edges: []
              },
              {
                caption: "tokens.ts names the design values and gives each one a kind, but no value.",
                nodes: ["tokens"],
                edges: []
              },
              {
                caption:
                  "Recipe.make styles each part of the kit with tokens and Style values, with variants and states.",
                nodes: ["kit", "tokens", "recipe"],
                edges: ["kit->recipe", "tokens->recipe"]
              },
              {
                caption: "An override adds what only one engine can draw, checked against that engine's target.",
                nodes: ["recipe", "override"],
                edges: ["recipe->override"]
              },
              {
                caption: "A theme gives every token a value, per mode.",
                nodes: ["tokens", "theme"],
                edges: ["tokens->theme"]
              },
              {
                caption:
                  "The engine reads the override and the theme, and renders: static CSS on the web, OpenTUI styles in a terminal.",
                nodes: ["override", "theme", "engine"],
                edges: ["override->engine", "theme->engine"]
              }
            ]
          }),
          text("The same in code, as one listing. In an app each comment is its own file."),
          CodeBlockSchema.make({ code: kitRecipeTokens, title: "kit → recipe → tokens", lineNumbers: true })
        ]
      },
      {
        heading: "Four ideas",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "Tokens",
                text: "Named design values with a kind: Tokens.Accent({ value: 9 }) is a Color, Tokens.Radius.Full a Length. Components only ever use the names.",
                mono: false,
                code: ideaTokens
              },
              {
                title: "Style",
                text: "Typed keywords and numbers that aren't design decisions: Style.Display.Flex, Style.Length.Zero, Style.Opacity({ value: 0.5 }).",
                mono: false,
                code: ideaStyle
              },
              {
                title: "Recipes",
                text: "A component's look as data: tokens and Style values per part, with variants, compound rules and states. Portable to every engine.",
                mono: false,
                code: ideaRecipe
              },
              {
                title: "Engines",
                text: "Read a recipe and a theme and render them: as static CSS on the web, or as OpenTUI styles in a terminal. Each adds its own styles as an override.",
                mono: false,
                code: ideaEngines
              }
            ]
          }),
          text(
            "Themes sit beside them: a theme gives every token a value, per mode, and swapping it restyles everything without touching a component."
          )
        ]
      },
      {
        heading: "The packages",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "@weft/design-system",
                text: "The interface: token kinds, part descriptors, Recipe, typed Style values, Variant, EngineTarget and Theme. It knows no engine.",
                mono: true,
                code: packageDesignSystem
              },
              {
                title: "@weft/engine-html-css",
                text: "The web engine: evaluates recipe and theme files during the Vite build and writes static CSS. @weft/vite sets it up for you.",
                mono: true,
                code: weftViteConfig
              },
              {
                title: "@weft/engine-tui",
                text: "The terminal engine: resolves recipes at runtime into OpenTUI box and text styles, with a theme whose lengths are cells.",
                mono: true,
                code: packageTui
              },
              {
                title: "@weft/engine-native",
                text: "The native engine: resolves recipes at runtime into React Native view and text styles for @effect/ui-native, from your web theme.",
                mono: true,
                code: packageNative
              },
              {
                title: "@weft/engine-rune",
                text: "The Rune desktop engine: resolves recipes at runtime into Rune style props for @just-be/effect-rune, and names the container to draw (row, col or box).",
                mono: true,
                code: packageRune
              },
              {
                title: "@weft/engine-gpui",
                text: "The GPUI desktop engine: resolves recipes at runtime into GPUI style props for effect-gpui, and names the container to draw (row, column or div).",
                mono: true,
                code: packageGpui
              },
              {
                title: "@weft/engine-swiftui",
                text: "The SwiftUI engine: resolves recipes at runtime into SwiftUI style props for effect-swiftui on macOS and iOS, with each colour as a light and dark pair so the system appearance switches it.",
                mono: true,
                code: packageSwiftUI
              }
            ]
          }),
          text(
            "No Tailwind, StyleX or vanilla-extract underneath. Styles are typed TypeScript objects, and the web engine's compiler doesn't know about Weft either: it compiles whatever an adapter hands it. That split is why the interface can stay plain data, and why another engine can sit on top."
          )
        ]
      },
      {
        heading: "How it fits together on the web",
        blocks: [
          text(
            "You write a few kinds of file, the build turns them into CSS and class names, and at render time props only pick class names."
          ),
          CodeBlockSchema.make({ code: systemFlow, language: "plain" }),
          text(
            "Design system walks through each kind of file, from tokens to themes. Engines follows them through the web build, and renders the same recipes in a terminal."
          )
        ]
      }
    ]
  },
  tokens: {
    sections: [
      {
        heading: "What a token is",
        blocks: [
          text(
            "A token is a named design decision: the accent colour at step 9, the radius of a control, the semibold weight. A component never holds the value. It holds the name, and the theme on the page decides what the name means, so one component looks right in every theme and mode."
          ),
          text(
            "Each token has a kind, Color, Length, Weight, Font, Shadow or Duration, and the kind is part of its type. A Length can never land where a Color is expected, and a theme can only give a Color token a colour."
          )
        ]
      },
      {
        heading: "Token groups",
        blocks: [
          text(
            "A token group is made by its kind's module: a CSS variable prefix and a list of keys. Colours are Radix-style scales of twelve steps, numbered 1 to 12; other groups name their keys. The object of groups is the contract: recipes import it as a namespace, and themes fill it in."
          ),
          CodeBlockSchema.make({ code: tokensFile, title: "src/components/ui/tokens.ts" }),
          text(
            "Every group is also an Effect Context key, which is what a theme provides. The prefix must be unique across the contract, or the variables would collide."
          )
        ]
      },
      {
        heading: "Using a token",
        blocks: [
          text(
            "A named key is a PascalCase member of its group: Tokens.Weight.Semibold, Tokens.Radius.Full, Tokens.Accent.Contrast. A numbered step is called with its key, Tokens.Spacing({ value: 3 }) or Tokens.Accent({ value: 9 }), since a member can't start with a digit. Either way you get a reference, which is just the var() string, typed by its kind."
          ),
          CodeBlockSchema.make({ code: refsExample }),
          text(
            "makeAlpha mixes a Color with transparency and keeps it a Color, so it works in a recipe. makeCalc builds a calc() from Lengths, which only the web understands, so it belongs in a web override."
          )
        ]
      },
      {
        heading: "Kinds",
        blocks: [
          text(
            "The kind decides which values a theme may give a token, and how they're written out. A value of the wrong shape fails the build."
          ),
          EntriesBlockSchema.make({
            entries: [
              {
                title: "TokenColor",
                text: "#hex, rgb(), hsl() or oklch(), written as is.",
                mono: true,
                code: kindColor
              },
              {
                title: "TokenLength",
                text: 'A number of pixels, or "<n>px" or "<n>rem". 8 becomes 8px.',
                mono: true,
                code: kindLength
              },
              {
                title: "TokenDuration",
                text: 'An Effect duration such as "150 millis", written in ms.',
                mono: true,
                code: kindDuration
              },
              {
                title: "TokenFont",
                text: "A font stack as an array. Names other than lowercase keywords are quoted.",
                mono: true,
                code: kindFont
              },
              { title: "TokenShadow", text: "A box-shadow value, or none.", mono: true, code: kindShadow },
              { title: "TokenWeight", text: "A number from 100 to 900.", mono: true, code: kindWeight }
            ]
          }),
          text(
            "Token values lists every token in Weft's contract with its value in the theme you've picked, and Theming shows the contract's source."
          )
        ]
      }
    ]
  },
  values: {
    sections: []
  },
  composition: {
    sections: [
      {
        heading: "The layers",
        blocks: [
          text(
            "Each layer decides one thing and leaves the rest to the next. Tokens decide which values exist, Style the keywords that aren't design decisions, the recipe how a component uses them, an override what one engine adds, the theme what every name means, and the engine how it reaches the screen."
          ),
          CodeBlockSchema.make({ code: composeLayers, language: "plain" })
        ]
      },
      {
        heading: "Tokens and Style values",
        blocks: [
          text(
            "Every value in a recipe is either a token or a Style value. A token is a design decision a theme can change: colour, spacing, size, radius, weight, font, shadow, motion. A Style value is a fact about layout that no theme should change: flex or block, a column, zero, auto, 100%. Both are typed data, so an engine reads them without parsing CSS, and a raw number or string is a type error."
          ),
          CodeBlockSchema.make({ code: targetTokens })
        ]
      },
      {
        heading: "Within a recipe",
        blocks: [
          text(
            "A recipe composes in a fixed order. The base styles every part. Each variant adds the styles for its value, then compound rules add styles for combinations of values, and states apply on top while they're active. Later wins, so a variant can override the base and a compound rule can override both."
          ),
          DiagramBlockSchema.make({
            title: 'Resolving Badge with tone: "accent", pill: true, while active',
            idle: "Props arrive: tone accent, pill true, and the part is active.",
            width: 100,
            height: 30,
            nodes: [
              { id: "base", label: "base", caption: "Every part", x: 12, y: 15 },
              { id: "variants", label: "variants", caption: "tone, pill", x: 37, y: 15 },
              { id: "compound", label: "compound", caption: "accent + pill", x: 63, y: 15 },
              { id: "states", label: "states", caption: "active", x: 88, y: 15 }
            ],
            edges: [
              { from: "base", to: "variants" },
              { from: "variants", to: "compound" },
              { from: "compound", to: "states" }
            ],
            steps: [
              { caption: "The base styles root: inline-flex, spacing 1, gray 12.", nodes: ["base"], edges: [] },
              {
                caption: "tone: accent sets the background and colour, and pill: true widens the padding.",
                nodes: ["base", "variants"],
                edges: ["base->variants"]
              },
              {
                caption: "The compound rule for accent and pill together adds the semibold weight.",
                nodes: ["variants", "compound"],
                edges: ["variants->compound"]
              },
              {
                caption: "The active state applies last, so its accent 11 colour wins over the variant's.",
                nodes: ["compound", "states"],
                edges: ["compound->states"]
              }
            ]
          }),
          CodeBlockSchema.make({ code: composeOrder }),
          text(
            "Props pick only variants. A component never passes a colour or a size, so every combination it can show is one the recipe describes."
          )
        ]
      },
      {
        heading: "Recipe and override",
        blocks: [
          text(
            "An override doesn't replace the recipe, it merges into it: part by part, state by state, variant value by variant value, and a compound rule with the same when joins the recipe's. The result is a whole recipe for one target, and that's what its engine reads. The base recipe stays the same for every target."
          ),
          CodeBlockSchema.make({ code: composeMerge })
        ]
      },
      {
        heading: "Theme and engine",
        blocks: [
          text(
            "The theme is the last layer and the only one that holds values. On the web it becomes CSS variables scoped by data-theme and data-mode, so the compiled classes never change and swapping the theme is an attribute. In a terminal the engine reads the theme's values for the mode on each render. A theme can extend another and change only some groups, which is how the terminal theme keeps shadcn's colours and gives lengths in cells."
          )
        ]
      }
    ]
  },
  engines: {
    sections: [
      {
        heading: "Engines",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "HTML & CSS",
                text: "@weft/engine-html-css compiles recipes and themes to static CSS during the Vite build. At runtime, props only pick class names.",
                mono: false,
                code: engineWeb
              },
              {
                title: "Terminal",
                text: "@weft/engine-tui resolves recipes at runtime into OpenTUI box and text styles, with a theme whose lengths are cells.",
                mono: false,
                code: packageTui
              },
              {
                title: "Native",
                text: "@weft/engine-native resolves recipes at runtime into React Native view and text styles for @effect/ui-native, reading your web theme as it is.",
                mono: false,
                code: packageNative
              },
              {
                title: "Desktop",
                text: "@weft/engine-rune, @weft/engine-gpui and @weft/engine-swiftui resolve recipes at runtime into style props for native desktop windows, drawn by Rune (@just-be/effect-rune), GPUI (effect-gpui) or SwiftUI (effect-swiftui), from your web theme. Button, Text and Stack have a version for each.",
                mono: false,
                code: packageGpui
              }
            ]
          }),
          text("All of them read the same recipes and the same token contract.")
        ]
      },
      {
        heading: "What an engine does",
        blocks: [
          text(
            "An engine takes three things: a recipe, the override of it for the engine's target, and a theme. It resolves the recipe for the props, in the same order everywhere (base, variant values, compound rules, then states), reads each token's value from the theme for the mode, and turns the result into what its platform draws. It can do that ahead of time, like the web engine, or on every render, like the terminal one."
          )
        ]
      },
      {
        heading: "Adding an engine",
        blocks: [
          text(
            "An engine starts with an EngineTarget: a name, a Schema of the extra styles only it understands, and the states it can show. Recipe.makeOverride checks every override against it, so a style or state the engine can't draw is a type error."
          ),
          CodeBlockSchema.make({ code: engineTargetExample, title: "target.constant.ts" }),
          text(
            "Overrides for the target go in *.component.recipe.<target>.ts files next to the recipe. Then the engine reads them: Recipe.Definition gives the base, variants, compound rules and states as data, and the theme's vars give every token's value. Adapters shows how a build-time engine plugs into the web compiler."
          )
        ]
      }
    ]
  },
  "html-css": {
    notice: NoticeBlockSchema.make({
      text: "weft install does this for you. Here it is by hand."
    }),
    sections: [
      {
        heading: "1. Install",
        blocks: [
          text(
            "The design system, the web engine, and Weft's Vite plugin, which registers the engine with Weft's adapter."
          ),
          CodeBlockSchema.make({ code: webInstall, language: "shell" }),
          CodeBlockSchema.make({ code: weftViteConfig, title: "vite.config.ts" })
        ]
      },
      {
        heading: "2. Tokens and parts",
        blocks: [
          text("A contract of tokens, and a descriptor naming the component's parts and states."),
          CodeBlockSchema.make({ code: tokensFile, title: "tokens.ts", collapsible: true }),
          CodeBlockSchema.make({ code: partsFile, title: "card.parts.constant.ts" })
        ]
      },
      {
        heading: "3. A recipe and its web override",
        blocks: [
          text(
            "The recipe holds what every engine can show. The web override adds what only a browser can: radii, outlines, transitions, cursors, grid and media queries."
          ),
          CodeBlockSchema.make({ code: recipeFile, title: "card.component.recipe.ts", collapsible: true }),
          CodeBlockSchema.make({ code: webRecipeFile, title: "card.component.recipe.web.ts" })
        ]
      },
      {
        heading: "4. A theme",
        blocks: [
          text("Theme.make gives every token a value, with modes on top. default: true puts it on :root."),
          CodeBlockSchema.make({ code: themeFile, title: "brand.theme.ts", collapsible: true })
        ]
      },
      {
        heading: "5. A component",
        blocks: [
          text(
            "getRecipeClasses picks the class names for the props. The build has already replaced the recipe file with those names and a stylesheet, so nothing is computed in the browser."
          ),
          CodeBlockSchema.make({ code: componentFile, title: "card.ts" }),
          CodeBlockSchema.make({ code: usageExample }),
          text(
            "How it compiles follows these files through the build, and Recipes to CSS shows the CSS that comes out."
          )
        ]
      }
    ]
  },
  parts: {
    sections: [
      {
        heading: "Kit descriptors",
        blocks: [
          text(
            "A kit descriptor names the parts of a ui-kit component and the selectors for each part's states, usually the data attributes ui-kit sets. pseudo picks which of hover, focusVisible and active the parts can use. A recipe can only target these parts and states."
          ),
          CodeBlockSchema.make({ code: partsFile, title: "card.parts.constant.ts" }),
          text(
            "Kit.makeSingle is the short form for a single root part, with hover and focusVisible. Declaring the descriptor as an interface keeps its type short in hovers and declaration files."
          )
        ]
      },
      {
        heading: "How states become selectors",
        blocks: [
          text(
            "A state's selector is appended to the part's class, so active: \"[data-active]\" styles .Badge_root[data-active], and hover styles .Badge_root:hover. A state the part doesn't declare is a type error, and fails the build with UnknownStateError if it gets that far. Recipes to CSS shows the output."
          )
        ]
      }
    ]
  },
  recipes: {
    sections: [
      {
        heading: "Recipe.make",
        blocks: [
          text(
            "Recipe.make takes a descriptor and returns a builder for that component's look: base declarations per part, variants, and compound rules for combinations of variants. Under states, a key is one of the part's states and its declarations apply in that state. A recipe is portable: every property in it means something to every engine."
          ),
          CodeBlockSchema.make({ code: recipeFile, title: "card.component.recipe.ts", lineNumbers: true }),
          text(
            "When a component renders an element that isn't one of the kit's parts, pass extend to add slots: Recipe.make(MenuParts, { extend: [\"dangerItem\"] }). Extra slots can use the descriptor's pseudo states."
          )
        ]
      },
      {
        heading: "The web override",
        blocks: [
          text(
            "What only a browser can do goes in an override of the recipe for the web target: radii, outlines, transitions, cursors, grid, calc() and media queries, where narrow applies at 860px and below. Recipe.makeOverride merges it into the recipe, state by state and variant by variant, and a compound rule with the same when joins the recipe's. The web engine compiles the result."
          ),
          CodeBlockSchema.make({ code: webRecipeFile, title: "card.component.recipe.web.ts" }),
          text("Platforms explains overrides for every engine.")
        ]
      },
      {
        heading: "Variants",
        blocks: [
          text(
            "Variant.make takes a Schema of literals and a style for each one, with an optional default. Variant.makeFlag is a boolean variant that's off by default. Each variant becomes an optional prop of the same name. A compound rule applies when every variant in when matches."
          )
        ]
      },
      {
        heading: "Declarations are typed",
        blocks: [
          text(
            'A recipe takes only portable properties, and every value is typed. Colours take Color tokens. Spacing, sizes, borders and font size take a Length token, or Style.Length.Zero, Auto, Fill and NoLimit. Keywords are Style values, such as Style.Display.Flex and Style.Align.Center, and opacity, line height and flex factors are Style.Opacity({ value }) and the like, checked when they\'re made. Fonts, weights and durations take their own token kinds. A web override is typed the same way: every web-only value has a constructor in @weft/engine-html-css/web, such as Web.Cursor.Pointer, Web.OutlineStyle.Solid and Web.TransitionProperty({ value: ["opacity"] }), with structured ones for transforms, grid templates, var() and calc(). So a hard-coded value, a CSS string or a web-only property in a recipe is a type error, and so is a string in a web override:'
          ),
          CodeBlockSchema.make({ code: typeErrors })
        ]
      },
      {
        heading: "Using a recipe",
        blocks: [
          text(
            "Recipe files are named *.component.recipe.ts and *.component.recipe.web.ts, and the build replaces each one with its class names. A web component uses the web override. getRecipeClasses, from @weft/engine-html-css/classes, gives you a class name per part for the props passed, with defaults filled in and compound rules applied. Recipe.Props is the props type, built from the variants."
          ),
          CodeBlockSchema.make({ code: componentFile, title: "card.ts" }),
          text(
            "For a recipe with only a root part, EffectUIStyle.make turns it into a function that styles any element and adds an optional class. Weft's Text, Stack and Section are made this way."
          ),
          CodeBlockSchema.make({ code: usageExample })
        ]
      },
      {
        heading: "EffectUIStyle and ReactStyle",
        blocks: [
          text(
            "Both turn a one-root recipe into something you use with props, and both put the same compiled class names on it. They differ in when you pick the element, and in whether you can add a class."
          ),
          EntriesBlockSchema.make({
            entries: [
              {
                title: "EffectUIStyle.make(recipe)",
                text: "For Effect UI. Gives a function that styles whichever element you pass where you use it, then hands it back so you keep chaining .attr, .on and .children. Its options are the recipe's variants plus an optional class.",
                mono: true,
                code: effectUiStyleExample
              },
              {
                title: "ReactStyle.make(recipe)(Component)",
                text: "For React. Binds the element or component once and gives a React component. Its props are the wrapped component's own props plus the recipe's variants, typed from the recipe. There is no className: a different look is a new variant in the recipe.",
                mono: true,
                code: reactStyleExample
              }
            ]
          })
        ]
      }
    ]
  },
  themes: {
    sections: [
      {
        heading: "Theme.make",
        blocks: [
          text(
            "Theme.make fills in a contract. Every token group is an Effect Context key, so a theme provides its values the way an app provides services: one Layer.succeed per group, merged into one layer. The compiler checks that each group lists every key, and Theme.make needs a layer for every group."
          ),
          CodeBlockSchema.make({ code: themeFile, title: "src/brand.theme.ts" })
        ]
      },
      {
        heading: "Modes and scope",
        blocks: [
          text(
            "Each mode is a layer of the groups it changes. A theme is scoped by data-theme, and a mode by data-mode on the same element. default: true also puts the theme on :root, so the page needs no attribute. Only values that differ from the base end up in a mode's rule:"
          ),
          CodeBlockSchema.make({ code: themeCss, language: "plain", title: "the compiled CSS" })
        ]
      },
      {
        heading: "Checked at build time",
        blocks: [
          text(
            "Values are decoded with their kind's schema when the theme is built. A bad value fails the build with the theme, the mode and the path of every value that's wrong:"
          ),
          CodeBlockSchema.make({ code: themeError, language: "plain" }),
          text(
            "weft theme writes a theme like this for you from a shipped one, and the theme panel writes one from your choices with ThemeSource. Theming shows both shipped themes in full."
          )
        ]
      }
    ]
  },
  reference: {
    sections: [
      {
        heading: "Modules",
        blocks: [
          text("Every module is its own import, so you only pull in what you use."),
          CodeBlockSchema.make({ code: modulesList, language: "plain" })
        ]
      },
      {
        heading: "Manifest",
        blocks: [
          text(
            "Manifest.make describes a contract and its recipes as plain data: each token group's prefix, kind and keys, and each component's slots and variants. It fails with DuplicatePrefixError if two groups share a prefix. These docs build the Token values page and the theme panel from Weft's manifest."
          ),
          CodeBlockSchema.make({ code: manifestExample })
        ]
      },
      {
        heading: "Errors",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "InvalidTokensError",
                text: "A theme value has the wrong shape. Thrown by Theme.make, so the build fails.",
                mono: true
              },
              {
                title: "UnknownStateError",
                text: "A recipe names a state its part doesn't have. A type error first, and a build error too. From @weft/engine-html-css.",
                mono: true
              },
              {
                title: "UncompiledRecipeError",
                text: "getRecipeClasses got a recipe the web engine didn't compile. From @weft/engine-html-css.",
                mono: true
              },
              {
                title: "DuplicatePrefixError",
                text: "Two token groups in a manifest share a CSS variable prefix.",
                mono: true
              },
              {
                title: "EvaluationError",
                text: "The engine couldn't run a recipe or theme file. A bad theme value fails here, with its InvalidTokensError message.",
                mono: true
              },
              {
                title: "AdapterError",
                text: "The adapter threw on an export, or the adapter module has no composeOutput.",
                mono: true
              }
            ]
          })
        ]
      }
    ]
  },
  "html-css-build": {
    sections: [
      {
        heading: "Setup",
        blocks: [
          text(
            "@weft/vite is the one plugin an app adds, and weft install writes it for you. Among other things it registers the web engine for recipe and theme files, with Weft's adapter."
          ),
          CodeBlockSchema.make({ code: weftViteConfig, title: "vite.config.ts" }),
          text("Underneath, that's the engine's own plugin with two options:"),
          CodeBlockSchema.make({ code: engineViteConfig, title: "the same, by hand" }),
          text(
            "include picks the files to compile: recipes, every target's overrides and themes. adapter is a module the engine imports to turn each export into CSS. The compiler itself has no idea what a Recipe or a Theme is."
          )
        ]
      },
      {
        heading: "The pipeline",
        blocks: [CodeBlockSchema.make({ code: pipelineDiagram, language: "plain" })]
      },
      {
        heading: "1. Evaluate",
        blocks: [
          text(
            "When Vite transforms a file that matches include, the engine runs it in a separate Vite SSR environment, with your aliases. It's real code: Recipe.make builds its definition, Theme.make builds its layer and decodes every value, and whatever the file imports is evaluated too. That's why a bad theme value fails the build: the theme is constructed at build time, not in the browser."
          )
        ]
      },
      {
        heading: "2. Adapt",
        blocks: [
          text(
            "Each export of the file goes to the adapter's composeOutput. Weft's adapter recognises a recipe, or a web override, and returns a CSS recipe per slot, printing typed values as CSS; it recognises a theme and returns global rules of CSS variables, scoped by data-theme and data-mode. Anything else it leaves alone, including another target's override, and that export is inlined into the new module as JSON. That's how a terminal override reaches its engine as data."
          )
        ]
      },
      {
        heading: "3. Lower",
        blocks: [
          text(
            "The engine turns each recipe into CSS rules and class names: one class for the slot, one per variant value and one per compound rule. Class names are a hash of the file's path, the slot and the key, so they're stable between builds and can't clash across files. Styles to CSS shows the result line by line."
          )
        ]
      },
      {
        heading: "4. Replace",
        blocks: [
          text(
            "The file's source is replaced with a small generated module. It imports a virtual stylesheet, the file's path plus .weft.css, which Vite bundles like any CSS import, and exports the class names with a tiny function to pick them. At runtime shows that module."
          )
        ]
      },
      {
        heading: "In dev",
        blocks: [
          text(
            "The dev server compiles the same way, with readable class names. The engine records which files each recipe file imports, so editing a token file, a parts file or a recipe recompiles every web override that depends on it, and Vite hot-reloads the CSS. A failed compile shows in Vite's error overlay with the engine's message."
          )
        ]
      }
    ]
  },
  "html-css-output": {
    sections: [
      {
        heading: "The input",
        blocks: [
          text(
            "One part with a state, an enum variant, a flag and a compound rule in the recipe, and a radius, a cursor and a breakpoint in its web override: everything the compiler handles. The web Badge imports the override, so that's the file that compiles."
          ),
          CodeBlockSchema.make({ code: badgeRecipeFile, title: "badge.component.recipe.ts", lineNumbers: true }),
          CodeBlockSchema.make({ code: badgeWebRecipeFile, title: "badge.component.recipe.web.ts" })
        ]
      },
      {
        heading: "The CSS",
        blocks: [
          text("This is the stylesheet the engine writes for it in dev, unedited:"),
          CodeBlockSchema.make({ code: badgeCss, language: "plain", title: "badge.component.recipe.web.ts.weft.css" }),
          EntriesBlockSchema.make({
            entries: [
              {
                title: "Base",
                text: "One class per slot, named after the export without WebRecipe and the slot: Badge_root. The override's declarations follow the recipe's in the same rule.",
                mono: false,
                code: cssBase,
                language: "plain"
              },
              {
                title: "States",
                text: "The part's selector appended to the class: [data-active], :hover, :focus-visible.",
                mono: false,
                code: cssStates,
                language: "plain"
              },
              {
                title: "Media",
                text: "The same class inside an @media rule. narrow is screen and (max-width: 860px).",
                mono: false,
                code: cssMedia,
                language: "plain"
              },
              {
                title: "Variants",
                text: "One class per value. A value with no styles, like plain, gets a class but no rule.",
                mono: false,
                code: cssVariants,
                language: "plain"
              },
              {
                title: "Flags",
                text: "Values true and false, so pill: true is the class Badge_root_pill_true.",
                mono: false,
                code: cssFlags,
                language: "plain"
              },
              {
                title: "Compound",
                text: "One class per compound rule, numbered in order: Badge_root_compound_0.",
                mono: false,
                code: cssCompound,
                language: "plain"
              }
            ]
          })
        ]
      },
      {
        heading: "Declarations",
        blocks: [
          text(
            "Property names go from camelCase to kebab-case, and Webkit, Moz and ms prefixes get their leading dash. Typed values are printed as CSS: Style.Display.InlineFlex is inline-flex, Style.Length.Zero is 0 and Style.Opacity({ value: 0.5 }) is 0.5. In a web override, a number gets px, except 0 and properties that take plain numbers, such as zIndex. Token references are already var() strings, so they're written as they are. The theme decides their values separately."
          )
        ]
      },
      {
        heading: "In a build",
        blocks: [
          text(
            "vite build writes the same rules with short names: a, then the hash. The hash is the same in both, so a class is easy to trace back."
          ),
          CodeBlockSchema.make({
            code: badgeCssBuild,
            language: "plain",
            title: "badge.component.recipe.web.ts.weft.css, built"
          })
        ]
      },
      {
        heading: "Themes",
        blocks: [
          text(
            "A theme compiles to global rules: one rule for its base values and one per mode, each a list of CSS variables. Themes shows the selectors. The theme's data is also exported as plain JSON, which is how the theme panel reads values without parsing CSS."
          )
        ]
      }
    ]
  },
  "html-css-runtime": {
    sections: [
      {
        heading: "What replaces the recipe file",
        blocks: [
          text(
            "After the build, the web override is this module (formatted here). There are no declarations left in JavaScript, only class names, so a component's look costs a few strings."
          ),
          CodeBlockSchema.make({ code: badgeModule, title: "badge.component.recipe.web.ts, compiled" })
        ]
      },
      {
        heading: "Picking classes",
        blocks: [
          text(
            'Each slot is a function from props to a class string. It starts from the defaults, applies the props you pass (ignoring undefined and null), and compares values as strings, which is why flags are stored as "true" and "false". Then it adds the class of every compound rule whose variants all match.'
          ),
          CodeBlockSchema.make({ code: badgeRuntimeCalls }),
          text(
            "getRecipeClasses calls every slot with only the props that are variants, and returns a class per slot. EffectUIStyle.make does the same for a single root. Nothing is injected into the page at runtime and nothing is computed from tokens: the CSS was all written at build time."
          )
        ]
      },
      {
        heading: "Outside the build",
        blocks: [
          text(
            "Without the engine, in a test without the plugin say, a recipe file is still its definition, and getRecipeClasses fails with UncompiledRecipeError, naming the kit and saying to add the plugin. That definition is what other engines read: @weft/engine-tui resolves it at runtime."
          )
        ]
      }
    ]
  },
  "html-css-adapters": {
    sections: [
      {
        heading: "The contract",
        blocks: [
          text(
            "An adapter is a module that exports composeOutput. The engine calls it with each export of each matching file and its name. Returning undefined leaves the export alone. Otherwise it returns recipes, global rules, or both, plus runtime data to export in place of the original value. The shape, simplified from @weft/engine-html-css/rules:"
          ),
          CodeBlockSchema.make({ code: outputShape }),
          text(
            "A StyleRule is declarations plus three nested keys: vars for custom properties, selectors where & stands for the class, and @media. recipesAt names the key the slot functions go under; Weft's adapter uses slots. Without it they're spread into the export."
          )
        ]
      },
      {
        heading: "A minimal adapter",
        blocks: [
          text(
            "This one compiles any export with a box key into a recipe with a hover rule and a tight variant. @weft/engine-html-css/adapter is the same idea, built from recipes, web overrides and Themes."
          ),
          CodeBlockSchema.make({ code: adapterFile, title: "box.adapter.ts" }),
          CodeBlockSchema.make({ code: adapterInput, title: "panel.box.ts" }),
          text("Compiled with include: /\\.box\\.ts$/ and that adapter, it gives this CSS:"),
          CodeBlockSchema.make({ code: adapterCss, language: "plain" }),
          CodeBlockSchema.make({ code: adapterUse })
        ]
      }
    ]
  }
} satisfies { readonly [id: string]: SystemPageContent }

const without = (page: SystemPageContent, headings: ReadonlyArray<string>): ReadonlyArray<ContentSection> =>
  page.sections.filter((section) => !headings.includes(section.heading))

export const systemPages: { readonly [Id in SystemPageId]: SystemPageContent } = {
  overview: {
    notice: NoticeBlockSchema.make({
      text: "For writing your own components, changing the token contract, or adding a platform."
    }),
    sections: [
      ...without(sourcePages.overview, ["The packages", "How it fits together on the web"]),
      ...without(sourcePages.composition, ["Tokens and Style values", "Within a recipe"])
    ]
  },
  tokens: {
    sections: [
      ...sourcePages.tokens.sections,
      {
        heading: "The contract",
        blocks: [
          text("The token contract every component is written against, and every theme fills in."),
          CodeBlockSchema.make({
            code: sources.contract,
            title: "packages/components/src/platform/token/contract.token.ts",
            lineNumbers: true,
            collapsible: true
          })
        ]
      }
    ]
  },
  recipes: { sections: [...sourcePages.recipes.sections, ...sourcePages.parts.sections] },
  themes: sourcePages.themes,
  reference: sourcePages.reference,
  loom: {
    notice: NoticeBlockSchema.make({
      text: "Loom is a playground for the components in your app. Write a *.loom.ts file next to a component, run the dev server, and open /__weft/loom to change its props live and replay scenarios message by message. It only runs in dev, so nothing is added to your build."
    }),
    sections: [
      {
        heading: "How it works",
        blocks: [
          text(
            "A loom is a file next to a component. Its args are plain data; its render function turns them into the component; its scenarios are named lists of steps. Loom renders the component on a canvas, records every message it handles as a clip on a timeline, and keeps the component's state after each one, so you can step back to any of them."
          ),
          text(
            "The canvas below is the Checkbox loom, live. Click the checkbox and each message lands on the timeline; drag the playhead to see the state after any of them. Pick an example to replay it step by step. Every component page has one."
          ),
          LoomBlockSchema.make({
            title: "Checkbox",
            renderer: "effect-ui",
            scenarios: ["checks then unchecks", "checks from mixed", "ignores the enter key", "click while disabled"]
          })
        ]
      },
      {
        heading: "Open it",
        blocks: [
          text(
            "The Weft Vite plugin serves Loom, so weft install has already set it up. Start the dev server and it prints the address next to your app's."
          ),
          CodeBlockSchema.make({ code: loomOpen, language: "shell" }),
          ImageBlockSchema.make({
            src: "/loom-scenario.webp",
            alt: "Loom replaying a Select scenario: the component on a dotted canvas, a timeline of four messages underneath, and the last message, the model and the args on the right.",
            width: 1600,
            height: 950,
            caption:
              "A scenario mid-replay. Every message is a clip on the timeline; the panel shows the selected message, the component's model and its args."
          })
        ]
      },
      {
        heading: "Every component has one",
        blocks: [
          text(
            "Each Weft component comes with a loom file, and weft add copies it next to the component, so your copy has a playground and scenarios from the start. Pass --no-loom to leave them out. Each component's page runs its loom live, with the file and the address that opens it."
          ),
          text(
            "pnpm test:loom opens every playground and plays every scenario in a headless browser. It fails on an error, an empty playground, or a scenario that sends fewer messages than it has steps; a scenario marked quiet: true must send none. In this repository it runs in CI before the docs deploy."
          )
        ]
      }
    ]
  },
  "loom-writing": {
    sections: [
      {
        heading: "Write a loom file",
        blocks: [
          text(
            "Loom.make takes a title, the args a playground starts with, a render function that turns args into the component, and named scenarios. Loom picks up every Loom.make exported from a file matching loom.include."
          ),
          CodeBlockSchema.make({ code: selectLoom, title: "select.loom.ts", lineNumbers: true }),
          EntriesBlockSchema.make({
            entries: [
              {
                title: "title",
                text: "The name in Loom's sidebar. Each loom lists a Playground and then its scenarios.",
                mono: true
              },
              {
                title: "args",
                text: "Plain data the playground starts from. Each arg becomes a control: a text field for strings, a toggle for booleans, a number field for numbers, and a JSON field for arrays and objects.",
                mono: true
              },
              {
                title: "render",
                text: "(h, args) => the component. Give callbacks such as onPick something that returns plain data; every message the component sends shows up on the timeline.",
                mono: true
              },
              {
                title: "scenarios",
                text: "Named lists of steps that Loom replays in order, a short gap apart.",
                mono: true
              }
            ]
          })
        ]
      },
      {
        heading: "Scenarios",
        blocks: [
          text(
            "A step is either a message the component handles, sent straight to it, or a function that gets the rendered root, for real clicks and keys through HtmlLocator from effect/ui/html/testing. A scenario can also be { args, steps } to start from different args, such as a disabled state."
          ),
          CodeBlockSchema.make({ code: loomStepKinds, title: "select.loom.ts" }),
          text(
            "Message steps test what the component does with a message; function steps test that the DOM produces that message in the first place. Most components want a few of each. Add quiet: true to a scenario that should send nothing, such as a click while disabled."
          ),
          text(
            "Write each function step out where it's used, as in the example above. A top-level helper in a .loom.ts that wraps HtmlLocator or takes the root, such as const box = (name) => (root) => ..., fails the lint rule loom-files/inline-steps. Plain data helpers like dates or styles are fine."
          )
        ]
      },
      {
        heading: "Try the scenarios",
        blocks: [
          text(
            "These are the Button loom's four scenarios. press while disabled and press while loading are quiet: they click, and the button sends nothing."
          ),
          LoomBlockSchema.make({
            title: "Button",
            renderer: "effect-ui",
            scenarios: ["presses", "presses twice", "press while disabled", "press while loading"],
            scenario: "presses twice"
          })
        ]
      }
    ]
  },
  "loom-react": {
    sections: [
      {
        heading: "LoomReact.make",
        blocks: [
          text(
            "A React component's loom is a *-react.loom.tsx next to it, made with LoomReact.make from @weft/loom/loom-react. It has the same title, args and scenarios. render gets the args and an update function and returns React elements: wire a callback to update(patch), and each call is one message on the timeline."
          ),
          CodeBlockSchema.make({ code: buttonReactLoom, title: "button-react.loom.tsx", lineNumbers: true }),
          LoomBlockSchema.make({
            title: "Button",
            renderer: "react",
            scenarios: ["presses", "presses twice", "press while disabled", "press while loading"]
          })
        ]
      },
      {
        heading: "What's different",
        blocks: [
          EntriesBlockSchema.make({
            entries: [
              {
                title: "steps",
                text: "Only function steps. A React component has no messages to send it, so a scenario clicks and types through the rendered root.",
                mono: true
              },
              {
                title: "the timeline",
                text: "A clip is an update(patch) call, and the state after it is the args. Scrubbing re-renders with the args at that clip.",
                mono: true
              },
              {
                title: "the address",
                text: "Add &renderer=react. When a component has both looms, the canvas header switches between them.",
                mono: true
              }
            ]
          }),
          text(
            "weft add --renderer react copies the React loom next to the React component, and pnpm test:loom plays both."
          )
        ]
      }
    ]
  },
  "loom-timeline": {
    sections: [
      {
        heading: "The playground and the timeline",
        blocks: [
          ImageBlockSchema.make({
            src: "/loom-playground.webp",
            alt: "Loom's playground for Select, with a control on the right for each arg: label, value, disabled and items.",
            width: 1600,
            height: 950,
            caption: "The playground: edit an arg and the component re-renders with it."
          }),
          text(
            "The playground renders the loom with its args and records whatever you do to it. Run replays a scenario; the arrows step one message back or forward, and dragging the playhead pauses the component at the state after any message, popups included. Change a control and the component re-renders with the new args."
          ),
          text(
            "The header switches between the themes in weft.config.ts and between light and dark, so one scenario can be checked against every theme."
          )
        ]
      },
      {
        heading: "Addresses",
        blocks: [
          text(
            "Everything you pick is in the address: the story, the scenario, the theme, light or dark, and the view. Copy a link to share exactly what you're looking at, and back and forward step through what you've looked at."
          ),
          CodeBlockSchema.make({ code: loomAddresses, language: "plain" }),
          EntriesBlockSchema.make({
            entries: [
              { title: "story", text: "A loom's title. Without one, Loom opens the first.", mono: true },
              { title: "scenario", text: "One of its scenarios. Without one, the playground.", mono: true },
              { title: "theme, mode", text: "A theme from weft.config.ts, and light or dark.", mono: true },
              {
                title: "view=full",
                text: "Only the story, filling the page: no sidebar, timeline, controls or devtools. Full screen ↗ above the canvas opens the current story this way in a new tab.",
                mono: true
              },
              {
                title: "width",
                text: "In full view, phone (390px), tablet (820px), desktop (1280px), or a number of pixels. Without one, the story gets the page's width.",
                mono: true
              },
              {
                title: "follow=sketches",
                text: "Opens the last loom in whichever sketch file was saved most recently, and keeps doing so as files change. Picking a story yourself turns it off.",
                mono: true
              }
            ]
          })
        ]
      }
    ]
  },
  "loom-sketches": {
    sections: [
      {
        heading: "Sketches",
        blocks: [
          text(
            "A file ending in .sketch.loom.ts is a sketch: somewhere to try ideas without touching a component. Sketches get their own group at the top of the sidebar, newest first, and their render can be anything, from one button to a whole page made of your components."
          ),
          CodeBlockSchema.make({ code: loomSketch, title: "src/pricing.sketch.loom.ts", collapsible: true }),
          text(
            "Loom reloads whenever a loom file is saved, so a tab open at ?follow=sketches&view=full always shows the latest sketch. That makes it a canvas for brainstorming with a coding agent: ask for a few takes on a screen, and the agent writes each one as a new export or a new sketch file while you watch them appear. The agent can open the same address in a headless browser to check its own work."
          ),
          text("When one is worth keeping, move its render into a component of its own, and delete the sketch.")
        ]
      }
    ]
  },
  "loom-setup": {
    sections: [
      {
        heading: "Configure it",
        blocks: [
          text(
            "loom.include lists the globs to scan, relative to the app; it defaults to src/**/*.loom.ts. loom.theme is the theme Loom opens with. Loom reloads when a loom file is added, changed or deleted, with the same address, so you stay where you were."
          ),
          CodeBlockSchema.make({ code: loomConfig, title: "weft.config.ts" }),
          text("To serve Loom somewhere else, pass route to the Vite plugin."),
          CodeBlockSchema.make({ code: loomRoute, title: "vite.config.ts" })
        ]
      },
      {
        heading: "What it doesn't do yet",
        blocks: [
          text(
            "Loom renders the web version of a component only, so terminal and phone versions are checked in the docs previews instead. pnpm test:loom is part of Weft's own repository, not something weft install adds to your app."
          )
        ]
      }
    ]
  },
  platforms: {
    sections: [
      ...without(sourcePages.engines, ["What an engine does", "Adding an engine"]),
      ...sourcePages.targets.sections,
      ...without(sourcePages.engines, ["Engines", "What an engine does"])
    ]
  },
  web: sourcePages["html-css"],
  "web-build": {
    sections: [
      ...sourcePages["html-css-build"].sections,
      ...sourcePages["html-css-output"].sections,
      ...sourcePages["html-css-runtime"].sections
    ]
  },
  "web-adapters": sourcePages["html-css-adapters"],
  terminal: { sections: [...sourcePages.tui.sections, ...sourcePages["tui-output"].sections] },
  native: { sections: [...sourcePages.native.sections, ...sourcePages["native-output"].sections] },
  desktop: {
    notice: NoticeBlockSchema.make({
      text: "Three engines draw the same recipes in native desktop windows: @weft/engine-rune for Rune, @weft/engine-gpui for GPUI and @weft/engine-swiftui for SwiftUI on macOS. Like the native engine, each resolves a recipe at runtime and reads your web theme as it is."
    }),
    sections: [
      {
        heading: "A login screen in Rune",
        blocks: [
          text(
            "This is the login screen from the introduction, drawn by Rune on Linux. The heading, the copy, the stacks and the buttons are Weft's Rune components, styled from the shadcn theme. The fields and the checkbox are Rune's own Kit controls, since Weft has no desktop version of them yet."
          ),
          ImageBlockSchema.make({
            src: "/desktop-login-rune.webp",
            alt: "Two Rune windows side by side, titled Sign in to Weft: email and password fields, an email error, a Remember me checkbox, a Sign in button, an or divider and two provider buttons. The left one is light, the right one dark.",
            width: 2272,
            height: 1488,
            caption: "Rune on Linux, light and dark: the same screen with mode set to dark."
          }),
          CodeBlockSchema.make({ code: loginRuneScreen, title: "login.ts", lineNumbers: true, collapsible: true }),
          CodeBlockSchema.make({ code: desktopRuneMain, title: "main.ts" })
        ]
      },
      {
        heading: "1. Install",
        blocks: [
          text(
            "Add the renderer from npm, then the design system and the engine for it from Weft's pkg.pr.new release. weft add with --platform copies the desktop Button, Text and Stack next to your other components, with their recipes."
          ),
          CodeBlockSchema.make({ code: desktopInstall, language: "shell" })
        ]
      },
      {
        heading: "2. Three engines",
        blocks: [
          text(
            "Each engine turns a recipe into its renderer's style props and names the container to draw. What a renderer can't show is listed in dropped, as in the terminal."
          ),
          CodeBlockSchema.make({ code: desktopTargets, language: "plain" }),
          EntriesBlockSchema.make({
            entries: [
              {
                title: "Rune",
                text: "Rune draws with its own Kit, so ButtonRune is Kit's button: the tone picks its variant (primary is submit) and the recipe sets its size. Text and stacks take the recipe's colours. Runs on macOS, Linux and Windows with npx effect-rune run.",
                mono: false,
                code: packageRune
              },
              {
                title: "GPUI",
                text: "GPUI styles are snake_case and colours are hex. ButtonGpui is a styled button that sends click. Runs through GPUI Shell.",
                mono: false,
                code: packageGpui
              },
              {
                title: "SwiftUI",
                text: "SwiftUI follows the system appearance, so each colour resolves to a light and dark pair and there's no mode to pass. Text props such as weight and line limit go on the label. macOS only.",
                mono: false,
                code: packageSwiftUI
              }
            ]
          })
        ]
      },
      {
        heading: "3. The components",
        blocks: [
          text(
            "The desktop components take the renderer's h, a look and the same props as the web ones. ButtonRune is the whole story for one of them:"
          ),
          CodeBlockSchema.make({ code: buttonRuneComponent, title: "button-rune.component.ts", collapsible: true }),
          text("GPUI and SwiftUI read the same way:"),
          CodeBlockSchema.make({ code: desktopGpuiView, title: "GPUI" }),
          CodeBlockSchema.make({ code: desktopSwiftUIView, title: "SwiftUI" }),
          text(
            "Button, Text and Stack are the first components with desktop versions. Fields, checkboxes and the rest come next; until then, use the renderer's own controls, as the login screen does."
          )
        ]
      }
    ]
  }
}
