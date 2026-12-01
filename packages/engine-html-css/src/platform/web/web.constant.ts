import * as EngineTarget from "@weft/design-system/engine-target"
import * as Keyword from "@weft/design-system/keyword"
import type { Pseudo } from "@weft/design-system/kit-schema"
import { type PortableDecl, portableProps } from "@weft/design-system/rule"
import type { Length, StyleValue } from "@weft/design-system/style-schema"
import type { Ref } from "@weft/design-system/token"
import { Predicate, Schema } from "effect"
import {
  AlignSchema,
  BorderCollapseSchema,
  BoxShadowSchema,
  BoxSizingSchema,
  CalcSchema,
  ClipInsetSchema,
  CursorSchema,
  DisplaySchema,
  FontVariantNumericSchema,
  FrSchema,
  GridAreaSchema,
  GridAreasSchema,
  GridLineSchema,
  GridSpanSchema,
  GridTemplateSchema,
  LinearGradientSchema,
  ScrollbarColorSchema,
  ScrollbarWidthSchema,
  ListStyleSchema,
  MinMaxSchema,
  MinSchema,
  ObjectFitSchema,
  OrderSchema,
  OutlineSchema,
  OutlineStyleSchema,
  OverflowWrapSchema,
  PlaceItemsSchema,
  PointerEventsSchema,
  PositionSchema,
  RepeatSchema,
  ScaleSchema,
  TabSizeSchema,
  TimingFunctionSchema,
  TouchActionSchema,
  TransitionPropertySchema,
  TranslateSchema,
  TranslateXSchema,
  TranslateYSchema,
  UserSelectSchema,
  VarSchema,
  VerticalAlignSchema,
  VhSchema,
  ZIndexSchema
} from "./web.schema.ts"

type Web<S extends Schema.Top> = S["Type"]

export const webProps = {
  cursor: "Cursor",
  outline: "Outline",
  outlineStyle: "OutlineStyle",
  outlineColor: "Color",
  outlineWidth: "Length",
  outlineOffset: "Length",
  boxShadow: "Shadow",
  boxSizing: "BoxSizing",
  borderCollapse: "BorderCollapse",
  borderRadius: "Length",
  borderTopLeftRadius: "Length",
  borderTopRightRadius: "Length",
  borderBottomLeftRadius: "Length",
  borderBottomRightRadius: "Length",
  borderTopWidth: "Length",
  borderRightWidth: "Length",
  borderBottomWidth: "Length",
  borderLeftWidth: "Length",
  borderTopColor: "Color",
  borderRightColor: "Color",
  borderBottomColor: "Color",
  borderLeftColor: "Color",
  borderTopStyle: "BorderStyle",
  borderRightStyle: "BorderStyle",
  borderBottomStyle: "BorderStyle",
  borderLeftStyle: "BorderStyle",
  insetInline: "Length",
  insetBlock: "Length",
  paddingInlineStart: "Length",
  paddingInlineEnd: "Length",
  overflowX: "Overflow",
  overflowY: "Overflow",
  textDecorationLine: "TextDecoration",
  fontVariantNumeric: "FontVariantNumeric",
  listStyle: "ListStyle",
  objectFit: "ObjectFit",
  overflowWrap: "OverflowWrap",
  placeItems: "PlaceItems",
  pointerEvents: "PointerEvents",
  touchAction: "TouchAction",
  userSelect: "UserSelect",
  verticalAlign: "VerticalAlign",
  transitionProperty: "TransitionProperty",
  transitionTimingFunction: "TimingFunction",
  zIndex: "ZIndex",
  order: "Order",
  tabSize: "TabSize",
  transform: "Transform",
  transformOrigin: "Var",
  clipPath: "ClipInset",
  backgroundImage: "LinearGradient",
  scrollbarColor: "ScrollbarColor",
  scrollbarWidth: "ScrollbarWidth",
  gridTemplateAreas: "GridAreas",
  gridTemplateColumns: "GridTemplate",
  gridTemplateRows: "GridTemplate",
  gridArea: "GridArea",
  gridColumn: "GridPlacement"
} as const

type WebOnlyValue =
  | Web<typeof CursorSchema>
  | Web<typeof OutlineSchema>
  | Web<typeof OutlineStyleSchema>
  | Web<typeof BoxSizingSchema>
  | Web<typeof BorderCollapseSchema>
  | Web<typeof FontVariantNumericSchema>
  | Web<typeof ListStyleSchema>
  | Web<typeof ObjectFitSchema>
  | Web<typeof OverflowWrapSchema>
  | Web<typeof PlaceItemsSchema>
  | Web<typeof PointerEventsSchema>
  | Web<typeof TouchActionSchema>
  | Web<typeof UserSelectSchema>
  | Web<typeof VerticalAlignSchema>
  | Web<typeof TransitionPropertySchema>
  | Web<typeof TimingFunctionSchema>
  | Web<typeof ZIndexSchema>
  | Web<typeof OrderSchema>
  | Web<typeof TabSizeSchema>
  | Web<typeof ClipInsetSchema>
  | Web<typeof LinearGradientSchema>
  | Web<typeof ScrollbarColorSchema>
  | Web<typeof ScrollbarWidthSchema>
  | Web<typeof GridAreasSchema>
  | Web<typeof GridTemplateSchema>
  | Web<typeof GridAreaSchema>
  | Web<typeof VarSchema>

type WebLength = Length | Ref<"Length"> | Web<typeof VhSchema> | Web<typeof VarSchema>

type WebValueOf<K> = K extends "Length"
  ? WebLength
  : K extends "Color"
    ? Ref<"Color">
    : K extends "Shadow"
      ? Ref<"Shadow"> | Web<typeof BoxShadowSchema>
      : K extends "BorderStyle" | "Overflow" | "TextDecoration"
        ? Extract<StyleValue, { readonly _tag: K }>
        : K extends "Transform"
          ? | Web<typeof ScaleSchema>
            | Web<typeof TranslateSchema>
            | Web<typeof TranslateXSchema>
            | Web<typeof TranslateYSchema>
          : K extends "GridPlacement"
            ? Web<typeof GridSpanSchema> | Web<typeof GridLineSchema>
            : K extends "Var"
              ? Web<typeof VarSchema>
              : Extract<WebOnlyValue, { readonly _tag: K }>

type PortableOnWeb<K> = K extends "Length"
  ? Web<typeof VhSchema> | Web<typeof VarSchema>
  : K extends "Opacity"
    ? Web<typeof CalcSchema>
    : K extends "Display"
      ? Web<typeof DisplaySchema>
      : K extends "Position"
        ? Web<typeof PositionSchema>
        : K extends "Align"
          ? Web<typeof AlignSchema>
          : never

export type Decl = { readonly [P in keyof typeof webProps]?: WebValueOf<(typeof webProps)[P]> } & {
  readonly [P in keyof typeof portableProps]?: PortableDecl[P] | PortableOnWeb<(typeof portableProps)[P]>
}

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

export const Cursor = Keyword.make(CursorSchema)
export const Outline = Keyword.make(OutlineSchema)
export const OutlineStyle = Keyword.make(OutlineStyleSchema)
export const BoxShadow = Keyword.make(BoxShadowSchema)
export const BoxSizing = Keyword.make(BoxSizingSchema)
export const BorderCollapse = Keyword.make(BorderCollapseSchema)
export const Display = Keyword.make(DisplaySchema)
export const Position = Keyword.make(PositionSchema)
export const Align = Keyword.make(AlignSchema)
export const FontVariantNumeric = Keyword.make(FontVariantNumericSchema)
export const ListStyle = Keyword.make(ListStyleSchema)
export const ObjectFit = Keyword.make(ObjectFitSchema)
export const OverflowWrap = Keyword.make(OverflowWrapSchema)
export const PlaceItems = Keyword.make(PlaceItemsSchema)
export const PointerEvents = Keyword.make(PointerEventsSchema)
export const TouchAction = Keyword.make(TouchActionSchema)
export const UserSelect = Keyword.make(UserSelectSchema)
export const VerticalAlign = Keyword.make(VerticalAlignSchema)
export const TransitionProperty = TransitionPropertySchema.make
export const TimingFunction = Keyword.make(TimingFunctionSchema)
export const ZIndex = ZIndexSchema.make
export const Order = OrderSchema.make
export const TabSize = TabSizeSchema.make
export const Vh = VhSchema.make
export const Var = VarSchema.make
export const Calc = CalcSchema.make
export const Scale = ScaleSchema.make
export const Translate = TranslateSchema.make
export const TranslateX = TranslateXSchema.make
export const TranslateY = TranslateYSchema.make
export const ClipInset = ClipInsetSchema.make
export const LinearGradient = LinearGradientSchema.make
export const ScrollbarColor = ScrollbarColorSchema.make
export const ScrollbarWidth = Keyword.make(ScrollbarWidthSchema)
export const GridAreas = GridAreasSchema.make
export const GridArea = GridAreaSchema.make
export const GridSpan = GridSpanSchema.make
export const GridLine = GridLineSchema.make
export const GridTemplate = GridTemplateSchema.make
export const Fr = FrSchema.make
export const MinMax = MinMaxSchema.make
export const Min = MinSchema.make
export const Repeat = RepeatSchema.make
