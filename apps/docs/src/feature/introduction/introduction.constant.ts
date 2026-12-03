import type { ShowcaseModel } from "./showcase.schema.ts"
export const heroTitle = "weft"

export const heroTagline = "A themeable design system for Effect UI."

export const heroReactTagline = "A themeable design system, built in Effect, for React."

export const heroCode = `// badge.component.recipe.ts: the look, as typed data that knows no engine
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Variant from "@weft/design-system/variant"
import { Schema } from "effect"
import * as Tokens from "./tokens.ts"

export const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: {
          root: {
            background: Tokens.Accent({ value: 9 }),
            color: Tokens.Accent.Contrast
          }
        }
      },
      { default: "plain" }
    )
  }
})

// badge.component.recipe.web.ts: what only the web does, compiled to static CSS
import * as Recipe from "@weft/design-system/recipe"
import * as Web from "@weft/engine-html-css/web"
import { BadgeBaseRecipe } from "./badge.component.recipe.ts"
import * as Tokens from "./tokens.ts"

export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Default
    }
  }
})

// badge.ts: the component, typed by the recipe's variants
import * as EffectUIStyle from "@weft/engine-html-css/effect-ui-style"
import { BadgeWebRecipe } from "./badge.component.recipe.web.ts"

export const Badge = EffectUIStyle.make(BadgeWebRecipe)

// app.component.ts: use it in an effect/ui view
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"
import { UiSchema } from "effect/ui"
import { Html } from "effect/ui/html"
import { Schema } from "effect"

const Msg = UiSchema.TaggedEnum({ Read: {} })

export const App = Html.component({
  name: "App",
  model: Schema.Number,
  message: Msg
}).make({
  init: () => 3,
  update: { Read: () => 0 },
  view: (h, unread) =>
    HStack(h.div, { gap: "2", align: "center" }).children(
      Badge(h.span, { tone: "accent" }).children(\`\${unread} unread\`),
      Button(h, { tone: "ghost", onPress: Msg.Read(), children: "Mark all read" })
    )
})`

export const heroReactCode = `// badge.component.recipe.ts: the look, as typed data that knows no engine
import * as Kit from "@weft/design-system/kit"
import * as Recipe from "@weft/design-system/recipe"
import * as Style from "@weft/design-system/style"
import * as Variant from "@weft/design-system/variant"
import { Schema } from "effect"
import * as Tokens from "./tokens.ts"

export const BadgeParts = Kit.makeSingle("Badge", { active: "[data-active]" })

export const BadgeBaseRecipe = Recipe.make(BadgeParts)({
  base: {
    root: {
      display: Style.Display.InlineFlex,
      paddingInline: Tokens.Spacing({ value: 2 }),
      color: Tokens.Gray({ value: 12 }),
      states: { active: { color: Tokens.Accent({ value: 11 }) } }
    }
  },
  variants: {
    tone: Variant.make(
      Schema.Literals(["plain", "accent"]),
      {
        plain: {},
        accent: {
          root: {
            background: Tokens.Accent({ value: 9 }),
            color: Tokens.Accent.Contrast
          }
        }
      },
      { default: "plain" }
    )
  }
})

// badge.component.recipe.web.ts: what only the web does, compiled to static CSS
import * as Recipe from "@weft/design-system/recipe"
import * as Web from "@weft/engine-html-css/web"
import { BadgeBaseRecipe } from "./badge.component.recipe.ts"
import * as Tokens from "./tokens.ts"

export const BadgeWebRecipe = Recipe.makeOverride(BadgeBaseRecipe, Web.Target)({
  base: {
    root: {
      borderRadius: Tokens.Radius.Full,
      cursor: Web.Cursor.Default
    }
  }
})

// badge.tsx: the component, typed by the recipe's variants
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { BadgeWebRecipe } from "./badge.component.recipe.web.ts"

export const Badge = ReactStyle.make(BadgeWebRecipe)("span")

// app.tsx: use it in a React app
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"
import { useState } from "react"

export const App = () => {
  const [unread, setUnread] = useState(3)
  return (
    <HStack gap="2" align="center">
      <Badge tone="accent">{unread} unread</Badge>
      <Button tone="ghost" onClick={() => setUnread(0)}>Mark all read</Button>
    </HStack>
  )
}`

export const brandsTitle = "Any brand, every template"
export const brandsLead =
  "Pick a theme and the same recipes take its colours, type, radii and spacing. The template below is live: switch theme, template or platform and it follows."
export const showcaseTemplates = [
  { page: "login", title: "Login" },
  { page: "dashboard", title: "Dashboard" },
  { page: "settings", title: "Settings" },
  { page: "checkout", title: "Checkout" },
  { page: "kanban", title: "Kanban" },
  { page: "product-gallery", title: "Products" },
  { page: "file-explorer", title: "Files" }
]

export const initialShowcase: ShowcaseModel = { template: "login" }
