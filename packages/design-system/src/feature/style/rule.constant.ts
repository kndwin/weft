import type { Properties } from "csstype"
import type { Ref } from "../../platform/token/token.pure.ts"
import type { KeywordKind, Length, LengthUnit, LineHeight, Opacity } from "./style-value.schema.ts"

type CSSProperties = Properties<number | (string & {})>

export type KeywordOf<K extends KeywordKind, V extends string = string> = {
  readonly _tag: "Keyword"
  readonly kind: K
  readonly value: V
}

export type LengthOf<U extends LengthUnit = LengthUnit> = Length & { readonly unit: U }

type ColorProp = "color" | "background" | "backgroundColor" | "borderColor" | "outlineColor" | "fill" | "stroke"
type LengthProp =
  | "padding"
  | "paddingInline"
  | "paddingBlock"
  | "paddingTop"
  | "paddingRight"
  | "paddingBottom"
  | "paddingLeft"
  | "margin"
  | "marginInline"
  | "marginBlock"
  | "gap"
  | "rowGap"
  | "columnGap"
  | "borderRadius"
  | "borderWidth"
  | "outlineWidth"
  | "outlineOffset"
  | "width"
  | "height"
  | "minWidth"
  | "minHeight"
  | "maxWidth"
  | "maxHeight"
  | "fontSize"
  | "textUnderlineOffset"
  | "top"
  | "right"
  | "bottom"
  | "left"
  | "inset"
type DurationProp = "transitionDuration" | "animationDuration"
type ShadowProp = "boxShadow"

type LineHeightProp = "lineHeight"
type OpacityProp = "opacity"
type FontProp = "fontFamily"
type WeightProp = "fontWeight"

export const keywordProps = {
  display: "Display",
  flexDirection: "FlexDirection",
  alignItems: "Align",
  alignSelf: "Align",
  justifyContent: "Justify",
  overflow: "Overflow",
  textOverflow: "TextOverflow",
  whiteSpace: "WhiteSpace",
  textTransform: "TextTransform",
  textDecoration: "TextDecoration",
  borderStyle: "BorderStyle"
} as const satisfies Readonly<Record<string, KeywordKind>>
type KeywordProps = typeof keywordProps
type KeywordProp = keyof KeywordProps

type LengthKeyword = 0 | "auto" | "none" | "100%" | "100vh" | "fit-content" | "min-content" | "max-content"

export type Decl = Omit<
  CSSProperties,
  | ColorProp
  | LengthProp
  | DurationProp
  | ShadowProp
  | FontProp
  | WeightProp
  | LineHeightProp
  | OpacityProp
  | KeywordProp
> & { readonly [P in LineHeightProp]?: Ref<"Length"> | number | LineHeight } & {
  readonly [P in OpacityProp]?: CSSProperties[P] | Opacity
} & { readonly [P in FontProp]?: Ref<"Font"> } & {
  readonly [P in WeightProp]?: Ref<"Weight">
} & { readonly [P in DurationProp]?: Ref<"Duration"> } & { readonly [P in ShadowProp]?: Ref<"Shadow"> | "none" } & {
  readonly [P in ColorProp]?: Ref<"Color">
} & { readonly [P in LengthProp]?: Ref<"Length"> | LengthKeyword | Length } & {
  readonly [P in KeywordProp]?: CSSProperties[P] | KeywordOf<KeywordProps[P]>
}

export type PortableProp =
  | KeywordProp
  | Exclude<LengthProp, "borderRadius" | "outlineWidth" | "outlineOffset" | "textUnderlineOffset">
  | "color"
  | "background"
  | "backgroundColor"
  | "borderColor"
  | "opacity"
  | "lineHeight"
  | "fontFamily"
  | "fontWeight"
  | "flexGrow"
  | "flexShrink"
  | "transitionDuration"

export type PortableDecl = Pick<Decl, PortableProp>

export const breakpoints = { narrow: "screen and (max-width: 860px)" } as const
export type Breakpoint = keyof typeof breakpoints

export type SlotRule<State extends string> = Decl & {
  readonly media?: { readonly [B in Breakpoint]?: Decl }

  readonly states?: [State] extends [never] ? never : { readonly [S in State]?: Decl }
}

export type TargetSlotRule<State extends string, Ext> = PortableDecl &
  Ext & {
    readonly states?: [State] extends [never] ? never : { readonly [S in State]?: PortableDecl & Ext }
  }
