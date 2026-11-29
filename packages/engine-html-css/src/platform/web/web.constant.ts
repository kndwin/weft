import type { Properties } from "csstype"
import * as EngineTarget from "@weft/design-system/EngineTarget"
import type { Pseudo } from "@weft/design-system/KitSchema"
import type { PortableDecl } from "@weft/design-system/Rule"
import type { Ref } from "@weft/design-system/Token"
import { Predicate, Schema } from "effect"

type CSSProperties = Properties<number | (string & {})>

type ColorProp = "outlineColor" | "fill" | "stroke" | `border${"Top" | "Right" | "Bottom" | "Left"}Color`
type LengthProp =
  | "borderRadius"
  | `border${"TopLeft" | "TopRight" | "BottomLeft" | "BottomRight"}Radius`
  | `border${"Top" | "Right" | "Bottom" | "Left"}Width`
  | "outlineWidth"
  | "outlineOffset"
  | "textUnderlineOffset"
  | "insetInline"
  | "insetBlock"
  | "paddingInlineStart"
  | "paddingInlineEnd"
type DurationProp = "animationDuration"
type ShadowProp = "boxShadow"

type WebOnlyDecl = Omit<CSSProperties, keyof PortableDecl | ColorProp | LengthProp | DurationProp | ShadowProp> & {
  readonly [P in ColorProp]?: Ref<"Color">
} & { readonly [P in LengthProp]?: Ref<"Length"> | 0 | "auto" | "none" | "100%" } & {
  readonly [P in DurationProp]?: Ref<"Duration">
} & { readonly [P in ShadowProp]?: Ref<"Shadow"> | "none" }

type CssOverride = { readonly [P in keyof PortableDecl]?: PortableDecl[P] | CSSProperties[P] }

export type Decl = WebOnlyDecl & CssOverride

export const breakpoints = { narrow: "screen and (max-width: 860px)" } as const
export type Breakpoint = keyof typeof breakpoints

export const pseudoSelectors: { readonly [P in Pseudo]: string } = {
  hover: ":hover",
  focusVisible: ":focus-visible",
  active: ":active"
}

export type Extensions = Decl & { readonly media?: { readonly [B in Breakpoint]?: Decl } }

export const Target = EngineTarget.make("web", {
  extensions: Schema.declare((u: unknown): u is Extensions => Predicate.isObject(u))
})
