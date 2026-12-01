import * as Recipe from "@weft/design-system/recipe"
import * as Theme from "@weft/design-system/theme"
import * as TokenColor from "@weft/design-system/token-color"
import * as Variant from "@weft/design-system/variant"
import { AvatarParts as AvatarKit } from "../src/feature/avatar/avatar.parts.constant.ts"
import { ButtonParts as ButtonKit } from "../src/platform/button/button.parts.constant.ts"
import { UiSchema } from "@effect/ui"
import { Layer } from "effect"
import type { Html } from "@effect/ui/html"
import { Avatar } from "../src/feature/avatar/avatar.component.ts"
import { Button } from "../src/platform/button/button.component.ts"
import type { ButtonWebRecipe } from "../src/platform/button/button.component.recipe.web.ts"
import { Accent, Spacing, Tokens } from "../src/platform/token/contract.token.ts"
import { ToneSchema } from "../src/platform/scale/scales.schema.ts"

const M = UiSchema.TaggedEnum({ A: {} })
declare const h: Html.H<typeof M.Type>

Button(h, { tone: "primary", size: "1", onPress: M.A(), children: "ok" })
Avatar(h, { name: "Ada Lovelace", size: "3", shape: "square" })
export type P = Recipe.Props<typeof ButtonWebRecipe>

// @ts-expect-error
Button(h, { tone: "warning", children: "x" })
// @ts-expect-error
Button(h, { size: "3", children: "x" })

// @ts-expect-error
Avatar(h, { size: "1" })

// @ts-expect-error
Recipe.make(ButtonKit)({ base: { icon: {} } })
// @ts-expect-error
Recipe.make(ButtonKit)({ base: { root: { states: { highlighted: {} } } } })
// @ts-expect-error
Recipe.make(AvatarKit)({ base: { image: { states: { loaded: {} } } } })

Recipe.make(ButtonKit)({
  // @ts-expect-error
  variants: { tone: Variant.make(ToneSchema, { primary: {}, neutral: {} }) }
})

// @ts-expect-error
void Accent({ value: 13 })

// @ts-expect-error
Recipe.make(ButtonKit)({ base: { root: { background: "#ff0000" } } })
// @ts-expect-error
Recipe.make(ButtonKit)({ base: { root: { color: Spacing[2] } } })
// @ts-expect-error
Recipe.make(ButtonKit)({ base: { root: { paddingInline: "12px" } } })

// @ts-expect-error
Recipe.make(ButtonKit)({ base: { root: { height: TokenColor.make("x", ["a"]).a } } })

// @ts-expect-error
Theme.make(Tokens, { name: "partial", layer: Layer.succeed(Tokens.Gray, {} as typeof Tokens.Gray.Service) })

// @ts-expect-error
Layer.succeed(Tokens.Accent, { 9: "#000" })
