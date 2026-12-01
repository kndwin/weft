export const heroTitle = "weft"

export const heroTagline = "A themeable design system for Effect UI."

export const heroReactTagline = "A themeable design system for Effect UI, with every component in React too."

export const heroCode = `// badge.component.recipe.ts: the look, as typed data that knows no engine
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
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
import * as Recipe from "@weft/design-system/Recipe"
import * as Web from "@weft/engine-html-css/Web"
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

// app.component.ts: use it in an @effect/ui view
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { HStack } from "@/components/ui/stack"
import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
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
import * as Kit from "@weft/design-system/Kit"
import * as Recipe from "@weft/design-system/Recipe"
import * as Style from "@weft/design-system/Style"
import * as Variant from "@weft/design-system/Variant"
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
import * as Recipe from "@weft/design-system/Recipe"
import * as Web from "@weft/engine-html-css/Web"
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
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { ComponentProps } from "react"
import { BadgeWebRecipe } from "./badge.component.recipe.web.ts"

export const Badge = ({ tone, className, ...props }: ComponentProps<"span"> & Recipe.Props<typeof BadgeWebRecipe>) => {
  const classes = getRecipeClasses({ recipe: BadgeWebRecipe, props: { tone } })
  return <span {...props} className={composeClassName({ parts: [classes.root, className] })} />
}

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
