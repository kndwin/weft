import buttonRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.ts?raw"
import buttonTuiRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.tui.ts?raw"
import buttonWebRecipe from "../../../../../packages/components/src/platform/button/button.component.recipe.web.ts?raw"
import buttonTuiComponent from "../../../../../packages/components/src/platform/button/button-tui.component.ts?raw"
import shadcnTuiTheme from "../../../../../packages/themes/shadcn/src/shadcn-tui.theme.ts?raw"
import { Schema } from "effect"
import terminalFrame from "./engine-target.frame.json?raw"
import {
  CardsBlockSchema,
  CodeBlockSchema,
  type ContentSection,
  NoticeBlockSchema,
  TerminalBlockSchema,
  TerminalFrameSchema,
  TextBlockSchema
} from "../../platform/content/block.schema.ts"
import type { SystemPageId } from "../../platform/content/system.schema.ts"

const text = (value: string) => TextBlockSchema.make({ text: value })

export const modulesList = `@weft/design-system/TokenColor     Color tokens, and makeAlpha
@weft/design-system/TokenLength    Length tokens, and makeCalc
@weft/design-system/TokenDuration  Duration tokens
@weft/design-system/TokenFont      font stack tokens
@weft/design-system/TokenShadow    box-shadow tokens
@weft/design-system/TokenWeight    font weight tokens
@weft/design-system/Token          the Ref, Group and Input types
@weft/design-system/Kit            Kit.make and Kit.makeSingle: parts and their states
@weft/design-system/Variant        Variant.make and Variant.makeFlag
@weft/design-system/Recipe         Recipe.make and Recipe.makeOverride, and Recipe.Props for a component's props
@weft/design-system/Style          typed values: Style.Display.Flex, Style.Length.Px(4), Style.Opacity(0.5)
@weft/design-system/EngineTarget   EngineTarget.make: a target an engine renders, with its own styles and states
@weft/design-system/Web            the web target, for Recipe.makeOverride
@weft/design-system/Rule           Decl, the typed CSS declarations a slot takes
@weft/engine-html-css/Classes   getRecipeClasses: a compiled style's class names per slot
@weft/engine-html-css/Element        Element.make: a styled element with one root
@weft/design-system/Theme          Theme.make
@weft/design-system/ThemeSchema    the shape of a compiled theme
@weft/design-system/ThemeSource    mapVarsToThemeSource: a theme written out as source
@weft/design-system/Manifest       Manifest.make: the contract and styles as data
@weft/engine-html-css/adapter        the adapter @weft/engine-html-css compiles with`

export const tokensFile = `import * as TokenColor from "@weft/design-system/TokenColor"
import * as TokenDuration from "@weft/design-system/TokenDuration"
import * as TokenLength from "@weft/design-system/TokenLength"
import * as TokenWeight from "@weft/design-system/TokenWeight"

export const Colors = TokenColor.make("color", ["surface", "fg", "fgMuted", "accent", "accentFg"])
export const Spacing = TokenLength.make("spacing", [1, 2, 4])
export const Radius = TokenLength.make("radius", ["control", "full"])
export const Weight = TokenWeight.make("weight", ["regular", "semibold"])
export const Motion = TokenDuration.make("motion", ["fast"])

export const Tokens = { Colors, Spacing, Radius, Weight, Motion }
`

export const refsExample = `Colors.accent
// "var(--color-accent)", a Ref<"Color">

TokenColor.makeAlpha(Colors.accent, 12)
// "color-mix(in oklab, var(--color-accent) 12%, transparent)", still a Ref<"Color">

TokenLength.makeCalc\`\${Spacing[4]} * 2\`
// "calc(var(--spacing-4) * 2)", still a Ref<"Length">`

export const partsFile = `import * as Kit from "@weft/design-system/Kit"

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

export const styleFile = `import * as Recipe from "@weft/design-system/Recipe"
import * as TokenColor from "@weft/design-system/TokenColor"
import * as Variant from "@weft/design-system/Variant"
import { Schema } from "effect"
import { BadgeParts, CardParts } from "./card.parts.constant.ts"
import { Colors, Motion, Radius, Spacing, Weight } from "./tokens.ts"

export const CardStyle = Recipe.make(CardParts)({
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
      gap: Spacing[2],
      padding: Spacing[4],
      borderRadius: Radius.control,
      background: Colors.surface,
      transitionProperty: "background-color",
      transitionDuration: Motion.fast,
      states: {
        hover: { background: TokenColor.makeAlpha(Colors.accent, 6) },
        selected: { outlineStyle: "solid", outlineColor: Colors.accent },
        disabled: { opacity: 0.5 }
      },
      media: { narrow: { padding: Spacing[2] } }
    },
    title: { margin: 0, color: Colors.fg, fontWeight: Weight.semibold },
    body: { margin: 0, color: Colors.fgMuted }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: { root: { background: Colors.accent }, title: { color: Colors.accentFg } }
      },
      { default: "plain" }
    ),
    compact: Variant.makeFlag({ root: { padding: Spacing[2] } })
  },
  compound: [{ when: { tone: "accent", compact: true }, root: { borderRadius: Radius.full } }]
})

export const BadgeStyle = Recipe.make(BadgeParts)({
  base: { root: { paddingInline: Spacing[1], borderRadius: Radius.full, states: { active: { color: Colors.accent } } } }
})`

export const typeErrors = `padding: 16                        // a raw length: use a Length token
color: "#000"                      // a raw colour: use a Color token
padding: Colors.accent             // a Color where a Length goes
states: { open: { opacity: 1 } }   // Badge has no "open" state`

export const componentFile = `import * as Element from "@weft/engine-html-css/Element"
import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { Html } from "@effect/ui/html"
import { BadgeStyle, CardStyle } from "./card.component.style.ts"

export type CardProps = Recipe.Props<typeof CardStyle>

export const Card = <Msg>(h: Html.H<Msg>, options: CardProps & { readonly title: string; readonly body: string }) => {
  const classes = getRecipeClasses({ recipe: CardStyle, props: options })
  return h.article.class(classes.root).children(
    h.h3.class(classes.title).children(options.title),
    h.p.class(classes.body).children(options.body)
  )
}

export const Badge = Element.make(BadgeStyle)
`

export const usageExample = `Card(h, { tone: "accent", compact: true, title: "Weft", body: "Styled at build time." })
Badge(h.span, { class: "extra" }).children("New")`

export const themeFile = `import * as Theme from "@weft/design-system/Theme"
import { Layer } from "effect"
import { Tokens } from "./tokens.ts"

export const brand = Theme.make(Tokens, {
  name: "brand",
  default: true,
  layer: Layer.mergeAll(
    Layer.succeed(Tokens.Colors, {
      surface: "#ffffff",
      fg: "oklch(0.21 0 0)",
      fgMuted: "oklch(0.55 0 0)",
      accent: "oklch(0.49 0.22 293)",
      accentFg: "#ffffff"
    }),
    Layer.succeed(Tokens.Spacing, { 1: 4, 2: 8, 4: "1rem" }),
    Layer.succeed(Tokens.Radius, { control: 6, full: 9999 }),
    Layer.succeed(Tokens.Weight, { regular: 400, semibold: 600 }),
    Layer.succeed(Tokens.Motion, { fast: "150 millis" })
  ),
  modes: {
    dark: Layer.succeed(Tokens.Colors, {
      surface: "oklch(0.18 0 0)",
      fg: "oklch(0.97 0 0)",
      fgMuted: "oklch(0.71 0 0)",
      accent: "oklch(0.65 0.2 293)",
      accentFg: "#ffffff"
    })
  }
})`

export const themeCss = `:root, [data-theme="brand"] {
  --color-surface: #ffffff;
  --color-accent: oklch(0.49 0.22 293);
  --spacing-1: 4px;
  --spacing-4: 1rem;
  --radius-control: 6px;
  --weight-semibold: 600;
  --motion-fast: 150ms;
  /* …every other token */
}
:root[data-mode="dark"], [data-theme="brand"][data-mode="dark"] {
  --color-surface: oklch(0.18 0 0);
  --color-accent: oklch(0.65 0.2 293);
  /* …only the values dark changes */
}`

export const themeError = `Theme "brand" has invalid token values:
expected #hex, rgb(), hsl() or oklch()
  at ["Colors"]["surface"]`

export const manifestExample = `import * as Manifest from "@weft/design-system/Manifest"
import { CardStyle } from "./card.component.style.ts"
import { Tokens } from "./tokens.ts"

export const manifest = Manifest.make({ tokens: Tokens, styles: [CardStyle] })

manifest.tokens.Colors     // { prefix: "color", kind: "Color", keys: ["surface", …] }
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

export const pipelineDiagram = `badge.component.style.ts
  │  1. Vite transforms a file that matches include
  ▼
evaluated in Vite's SSR runner        Recipe.make and Theme.make run as ordinary code
  │  2. each export goes to the adapter
  ▼
adapter.composeOutput(export)         a recipe per slot, global rules, runtime data
  │  3. the engine lowers it
  ▼
CSS rules + class names
  │  4. the file's source is replaced
  ▼
badge.component.style.ts.weft.css     static CSS, bundled by Vite like any CSS import
badge.component.style.ts              now a small module of class names`

export const systemFlow = `tokens.ts                 TokenColor.make, TokenLength.make, …   names and kinds
badge.parts.constant.ts   Kit.make                               parts and states
badge.component.style.ts  Recipe.make, Variant.make               declarations per part
brand.theme.ts            Theme.make                             a value for every token
                             │
                             ▼  vite build, through @weft/engine-html-css
static CSS                class rules per part and variant, and CSS variables per theme
badge.component.style.ts  a small module of class names
                             │
                             ▼  render
getRecipeClasses(props)    "Badge_root__3f7lgg Badge_root_tone_accent__p02oh …"`

export const badgeStyleFile = `import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Variant from "@weft/design-system/Variant"
import { Schema } from "effect"
import { Colors, Radius, Spacing, Weight } from "./tokens.ts"

const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

export const BadgeStyle = Recipe.make(BadgeParts)({
  base: {
    root: {
      paddingInline: Spacing[1],
      borderRadius: Radius.full,
      color: Colors.fg,
      states: { active: { color: Colors.accent } },
      media: { narrow: { paddingInline: Spacing[2] } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      { plain: {}, accent: { root: { background: Colors.accent, color: Colors.accentFg } } },
      { default: "plain" }
    ),
    pill: Variant.makeFlag({ root: { paddingInline: Spacing[2] } })
  },
  compound: [{ when: { tone: "accent", pill: true }, root: { fontWeight: Weight.semibold } }]
})`

export const badgeCss = `.Badge_root__3f7lgg{padding-inline:var(--spacing-1);border-radius:var(--radius-full);color:var(--color-fg)}
.Badge_root__3f7lgg[data-active]{color:var(--color-accent)}
@media screen and (max-width: 860px){.Badge_root__3f7lgg{padding-inline:var(--spacing-2)}}
.Badge_root_tone_accent__p02oh{background:var(--color-accent);color:var(--color-accentFg)}
.Badge_root_pill_true__1pkvzdc{padding-inline:var(--spacing-2)}
.Badge_root_compound_0__crppfy{font-weight:var(--weight-semibold)}`

export const badgeCssBuild = `.a3f7lgg{padding-inline:var(--spacing-1);border-radius:var(--radius-full);color:var(--color-fg)}
.a3f7lgg[data-active]{color:var(--color-accent)}
@media screen and (max-width: 860px){.a3f7lgg{padding-inline:var(--spacing-2)}}
.ap02oh{background:var(--color-accent);color:var(--color-accentFg)}
.a1pkvzdc{padding-inline:var(--spacing-2)}
.acrppfy{font-weight:var(--weight-semibold)}`

export const badgeModule = `import "./badge.component.style.ts.weft.css"
import { composeRecipe as __recipe } from "@weft/engine-html-css/runtime"

export const BadgeStyle = {
  kit: "Badge",
  variants: {
    tone: { values: ["plain", "accent"], default: "plain" },
    pill: { values: ["true", "false"], default: false }
  },
  slots: {
    root: __recipe({
      runtime: {
        base: "Badge_root__3f7lgg",
        variants: {
          tone: { plain: "Badge_root_tone_plain__1lvkpo5", accent: "Badge_root_tone_accent__p02oh" },
          pill: { true: "Badge_root_pill_true__1pkvzdc", false: "Badge_root_pill_false__1it6ftn" }
        },
        defaults: { tone: "plain", pill: "false" },
        compound: [{ variants: { tone: "accent", pill: "true" }, className: "Badge_root_compound_0__crppfy" }]
      }
    })
  }
}`

export const badgeRuntimeCalls = `BadgeStyle.slots.root()
// "Badge_root__3f7lgg Badge_root_tone_plain__1lvkpo5 Badge_root_pill_false__1it6ftn"

BadgeStyle.slots.root({ tone: "accent", pill: true })
// "Badge_root__3f7lgg Badge_root_tone_accent__p02oh Badge_root_pill_true__1pkvzdc Badge_root_compound_0__crppfy"`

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

export interface SystemPageContent {
  readonly notice?: ReturnType<typeof NoticeBlockSchema.make>
  readonly sections: ReadonlyArray<ContentSection>
}

const targetTokens = `import * as Tokens from "./tokens.ts"

gap: Tokens.Spacing(2),
color: Tokens.Colors("fg"),
fontSize: Tokens.Text(2)`

const targetUse = `const look = { theme: shadcnTui, mode: "dark" }

h.box.children(
  ButtonTui(h, look, { tone: "primary", label: "Save" }),
  ButtonTui(h, look, { tone: "neutral", label: "Cancel", focused: true })
)`

export const systemPages: { readonly [Id in SystemPageId]: SystemPageContent } = {
  targets: {
    notice: NoticeBlockSchema.make({
      text: "This is a spike. Text and Button are written this way so far; every other component still uses the older, untyped CSS values. @weft/engine-html-css is the web engine, and will be renamed @weft/engine-html-css."
    }),
    sections: [
      {
        heading: "One recipe",
        blocks: [
          text(
            "A recipe says how a component looks using only portable styles: layout, spacing, colour, weight, states. Values are typed, so an engine reads data instead of parsing CSS strings. Keywords and numbers come from @weft/design-system/Style, and tokens are called with their key."
          ),
          CodeBlockSchema.make({ code: targetTokens }),
          CodeBlockSchema.make({
            code: buttonRecipe,
            title: "button.component.style.ts",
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
          CodeBlockSchema.make({ code: buttonWebRecipe, title: "button-web.component.style.ts" }),
          CodeBlockSchema.make({ code: buttonTuiRecipe, title: "button-tui.component.style.ts" }),
          text(
            "An override is a whole recipe for its target: the recipe's styles with the target's merged in. The web engine compiles web overrides and leaves other targets' alone, so terminal styles never reach the browser. The web Button's CSS is the same as before the split."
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
      },
      {
        heading: "In a terminal",
        blocks: [
          text(
            "@weft/engine-tui resolves a recipe at runtime: it picks the variants and compound rules for the props, applies the active states, reads tokens from the theme and returns OpenTUI box and text styles per slot. The component only puts them on OpenTUI elements."
          ),
          CodeBlockSchema.make({ code: buttonTuiComponent, title: "button-tui.component.ts" }),
          CodeBlockSchema.make({ code: targetUse }),
          text(
            "This is what Text and Button render in the shadcn terminal theme, dark. It's captured by a test that mounts them in OpenTUI's headless renderer, so CI fails if the output changes and this frame isn't updated."
          ),
          TerminalBlockSchema.make({
            title: "OpenTUI, 72 × 10",
            frame: Schema.decodeUnknownSync(TerminalFrameSchema)(JSON.parse(terminalFrame))
          })
        ]
      },
      {
        heading: "What a terminal shows",
        blocks: [
          CardsBlockSchema.make({
            cards: [
              {
                title: "Mapped",
                text: "display, flex direction and alignment, gap, padding, margin, sizes, colour, background, border, weight (semibold and up is bold), underline, uppercase, and opacity below 1 as dim.",
                mono: false
              },
              {
                title: "Dropped",
                text: "font size, line height, font family, overflow and transitions. The engine lists what it dropped for each slot, so nothing is skipped silently.",
                mono: false
              },
              {
                title: "Terminal only",
                text: "border (single, rounded, double, heavy) and attributes (bold, dim, italic, underline, inverse), in a terminal override.",
                mono: false
              }
            ]
          })
        ]
      }
    ]
  },
  overview: {
    notice: NoticeBlockSchema.make({
      text: "The Components docs are about using Weft's components. These pages are about what's underneath: the design-system interface those components are written in, and the engine that compiles it to CSS. Read them to write your own components, change the token contract, or see exactly what ships to the browser."
    }),
    sections: [
      {
        heading: "Two packages",
        blocks: [
          CardsBlockSchema.make({
            cards: [
              {
                title: "@weft/design-system",
                text: "The interface: token kinds, part descriptors, Style, Variant and Theme. Your app imports it, and so does every component.",
                mono: true
              },
              {
                title: "@weft/engine-html-css",
                text: "The compiler: evaluates style and theme files during the Vite build and writes static CSS. @weft/vite sets it up for you.",
                mono: true
              },
              {
                title: "No CSS framework",
                text: "No Tailwind, StyleX or vanilla-extract underneath. Styles are typed TypeScript objects, compiled by Weft's own Effect engine.",
                mono: false
              }
            ]
          }),
          text(
            "The engine doesn't know about Weft. It compiles whatever an adapter hands it, and @weft/design-system ships that adapter as @weft/engine-html-css/adapter. That split is why the interface can stay plain data, and why the engine could compile another style API too."
          )
        ]
      },
      {
        heading: "How it fits together",
        blocks: [
          text(
            "A component never holds a colour or a size. It names tokens, and the theme on the page supplies their values as CSS variables, so swapping the theme restyles everything without touching a component. You write four kinds of file, the build turns them into CSS and class names, and at render time props only pick class names."
          ),
          CodeBlockSchema.make({ code: systemFlow, language: "plain" }),
          text(
            "Design system walks through each kind of file, from tokens to themes, and Reference lists every module and error. CSS engine follows the same files through the build: what runs when, the CSS that comes out, what's left at runtime, and how to write an adapter."
          )
        ]
      }
    ]
  },
  tokens: {
    sections: [
      {
        heading: "Token groups",
        blocks: [
          text(
            "A token group is made by its kind's module: a CSS variable prefix and a list of keys. Each key becomes a reference to a CSS variable, typed by its kind, so a Length can never land where a Color is expected. Numeric keys work too, and a dot in a key becomes an underscore in the variable name."
          ),
          CodeBlockSchema.make({ code: tokensFile, title: "src/components/ui/tokens.ts" }),
          text(
            "The object of groups is the contract. Components import groups from it, and themes fill it in. Every group is also an Effect Context key, which is what a theme provides. The prefix must be unique across the contract, or the variables would collide."
          )
        ]
      },
      {
        heading: "Kinds",
        blocks: [
          text(
            "The kind decides which values a theme may give a token, and how they're written to CSS. A value of the wrong shape fails the build."
          ),
          CardsBlockSchema.make({
            cards: [
              { title: "TokenColor", text: "#hex, rgb(), hsl() or oklch(), written as is.", mono: true },
              { title: "TokenLength", text: 'A number of pixels, or "<n>px" or "<n>rem". 8 becomes 8px.', mono: true },
              { title: "TokenDuration", text: 'An Effect duration such as "150 millis", written in ms.', mono: true },
              {
                title: "TokenFont",
                text: "A font stack as an array. Names other than lowercase keywords are quoted.",
                mono: true
              },
              { title: "TokenShadow", text: "A box-shadow value, or none.", mono: true },
              { title: "TokenWeight", text: "A number from 100 to 900.", mono: true }
            ]
          })
        ]
      },
      {
        heading: "References",
        blocks: [
          text(
            "A reference is just the var() string, so it works anywhere CSS does. makeAlpha mixes a Color with transparency and makeCalc builds a calc() from Lengths. Both keep their kind."
          ),
          CodeBlockSchema.make({ code: refsExample }),
          text(
            "Weft's own contract, with every group its components use, is on Theming, and Tokens lists each token with its value in the current theme."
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
            "A kit descriptor names the parts of a ui-kit component and the selectors for each part's states, usually the data attributes ui-kit sets. pseudo picks which of hover, focusVisible and active the parts can use. A style can only target these parts and states."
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
            "A state's selector is appended to the part's class, so active: \"[data-active]\" styles .Badge_root[data-active], and hover styles .Badge_root:hover. A state the part doesn't declare is a type error, and fails the build with UnknownStateError if it gets that far. CSS engine shows the output."
          )
        ]
      }
    ]
  },
  styles: {
    sections: [
      {
        heading: "Recipe.make",
        blocks: [
          text(
            "Recipe.make takes a descriptor and returns a builder for that component's styles: base declarations per part, variants, and compound rules for combinations of variants. Under states, a key is one of the part's states and its declarations apply in that state. Under media, narrow applies at 860px and below."
          ),
          CodeBlockSchema.make({ code: styleFile, title: "card.component.style.ts", lineNumbers: true }),
          text(
            "When a component renders an element that isn't one of the kit's parts, pass extend to add slots: Recipe.make(MenuParts, { extend: [\"dangerItem\"] }). Extra slots can use the descriptor's pseudo states."
          )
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
            "Declarations are csstype's, narrowed where a token belongs. Colour properties take only Color tokens. Spacing, sizes, radii, borders and font size take a Length token or one of 0, auto, none, 100%, 100vh and the content keywords. Durations, shadows, font family and font weight take their own kinds, and line height takes a Length or a plain number. Everything else is ordinary CSS. So a hard-coded value is a type error:"
          ),
          CodeBlockSchema.make({ code: typeErrors })
        ]
      },
      {
        heading: "Using a style",
        blocks: [
          text(
            "Style files are named *.component.style.ts, and the build replaces each one with its class names. getRecipeClasses gives you a class name per part for the props passed, with defaults filled in and compound rules applied. Recipe.Props is the props type, built from the variants."
          ),
          CodeBlockSchema.make({ code: componentFile, title: "card.ts" }),
          text(
            "For a style with only a root part, Element.make turns it into a function that styles any element and adds an optional class. Weft's Text, Stack and Section are made this way."
          ),
          CodeBlockSchema.make({ code: usageExample })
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
            "Manifest.make describes a contract and its styles as plain data: each token group's prefix, kind and keys, and each component's slots and variants. It fails with DuplicatePrefixError if two groups share a prefix. These docs build the Tokens page and the theme panel from Weft's manifest."
          ),
          CodeBlockSchema.make({ code: manifestExample })
        ]
      },
      {
        heading: "Errors",
        blocks: [
          CardsBlockSchema.make({
            cards: [
              {
                title: "InvalidTokensError",
                text: "A theme value has the wrong shape. Thrown by Theme.make, so the build fails.",
                mono: true
              },
              {
                title: "UnknownStateError",
                text: "A style names a state its part doesn't have. A type error first, and a build error too.",
                mono: true
              },
              {
                title: "UncompiledStyleError",
                text: "getRecipeClasses got a style the CSS engine didn't compile.",
                mono: true
              },
              {
                title: "DuplicatePrefixError",
                text: "Two token groups in a manifest share a CSS variable prefix.",
                mono: true
              },
              {
                title: "EvaluationError",
                text: "The engine couldn't run a style or theme file. A bad theme value fails here, with its InvalidTokensError message.",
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
  engine: {
    sections: [
      {
        heading: "Setup",
        blocks: [
          text(
            "@weft/vite is the one plugin an app adds, and weft install writes it for you. Among other things it registers the CSS engine for style and theme files, with Weft's adapter."
          ),
          CodeBlockSchema.make({ code: weftViteConfig, title: "vite.config.ts" }),
          text("Underneath, that's the engine's own plugin with two options:"),
          CodeBlockSchema.make({ code: engineViteConfig, title: "the same, by hand" }),
          text(
            "include picks the files to compile. adapter is a module the engine imports to turn each export into CSS. The engine itself has no idea what a Style or a Theme is."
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
            "Each export of the file goes to the adapter's composeOutput. Weft's adapter recognises a style definition and returns a recipe per slot; it recognises a theme and returns global rules of CSS variables. Anything else it leaves alone, and that export is inlined into the new module as JSON, so other exports of a style file should be plain data."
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
            "The dev server compiles the same way, with readable class names. The engine records which files each style file imports, so editing a token file or a parts file recompiles every style that depends on it, and Vite hot-reloads the CSS. A failed compile shows in Vite's error overlay with the engine's message."
          )
        ]
      }
    ]
  },
  css: {
    sections: [
      {
        heading: "The input",
        blocks: [
          text(
            "One part with a state and a breakpoint, an enum variant, a flag and a compound rule: everything the compiler handles."
          ),
          CodeBlockSchema.make({ code: badgeStyleFile, title: "badge.component.style.ts", lineNumbers: true })
        ]
      },
      {
        heading: "The CSS",
        blocks: [
          text("This is the stylesheet the engine writes for it in dev, unedited:"),
          CodeBlockSchema.make({ code: badgeCss, language: "plain", title: "badge.component.style.ts.weft.css" }),
          CardsBlockSchema.make({
            cards: [
              {
                title: "Base",
                text: "One class per slot, named after the kit and slot: Badge_root.",
                mono: false
              },
              {
                title: "States",
                text: "The part's selector appended to the class: [data-active], :hover, :focus-visible.",
                mono: false
              },
              {
                title: "Media",
                text: "The same class inside an @media rule. narrow is screen and (max-width: 860px).",
                mono: false
              },
              {
                title: "Variants",
                text: "One class per value. A value with no styles, like plain, gets a class but no rule.",
                mono: false
              },
              {
                title: "Flags",
                text: "Values true and false, so pill: true is the class Badge_root_pill_true.",
                mono: false
              },
              {
                title: "Compound",
                text: "One class per compound rule, numbered in order: Badge_root_compound_0.",
                mono: false
              }
            ]
          })
        ]
      },
      {
        heading: "Declarations",
        blocks: [
          text(
            "Property names go from camelCase to kebab-case, and Webkit, Moz and ms prefixes get their leading dash. A number gets px, except 0 and properties that take plain numbers, such as opacity, lineHeight, flexGrow and zIndex. Token references are already var() strings, so they're written as they are. The theme decides their values separately."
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
            title: "badge.component.style.ts.weft.css, built"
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
  runtime: {
    sections: [
      {
        heading: "What replaces the style file",
        blocks: [
          text(
            "After the build, the style file is this module (formatted here). There are no declarations left in JavaScript, only class names, so a component's style costs a few strings."
          ),
          CodeBlockSchema.make({ code: badgeModule, title: "badge.component.style.ts, compiled" })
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
            "getRecipeClasses calls every slot with only the props that are variants, and returns a class per slot. Element.make does the same for a single root. Nothing is injected into the page at runtime and nothing is computed from tokens: the CSS was all written at build time."
          )
        ]
      },
      {
        heading: "Outside the build",
        blocks: [
          text(
            "Without the engine, in a test without the plugin say, a style file is still its definition, and getRecipeClasses fails with UncompiledStyleError, naming the kit and saying to add the plugin."
          )
        ]
      }
    ]
  },
  adapters: {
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
            "This one compiles any export with a box key into a recipe with a hover rule and a tight variant. @weft/engine-html-css/adapter is the same idea, built from Style definitions and Themes."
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
}
