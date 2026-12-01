import { PercentSchema, PxSchema } from "@weft/design-system/style-schema"
import { Schema } from "effect"

const RefSchema = Schema.String.check(Schema.isPattern(/^(var|calc|color-mix)\(/))

export const CursorSchema = Schema.TaggedStruct("Cursor", {
  value: Schema.Literals(["default", "pointer", "not-allowed", "grab", "grabbing", "ew-resize", "text"])
})
export type Cursor = typeof CursorSchema.Type

export const OutlineStyleSchema = Schema.TaggedStruct("OutlineStyle", { value: Schema.Literals(["solid", "none"]) })
export type OutlineStyle = typeof OutlineStyleSchema.Type

export const OutlineSchema = Schema.TaggedStruct("Outline", { value: Schema.Literals(["none"]) })
export type Outline = typeof OutlineSchema.Type

export const BoxShadowSchema = Schema.TaggedStruct("BoxShadow", { value: Schema.Literals(["none"]) })
export type BoxShadow = typeof BoxShadowSchema.Type

export const BoxSizingSchema = Schema.TaggedStruct("BoxSizing", {
  value: Schema.Literals(["border-box", "content-box"])
})
export type BoxSizing = typeof BoxSizingSchema.Type

export const BorderCollapseSchema = Schema.TaggedStruct("BorderCollapse", {
  value: Schema.Literals(["collapse", "separate"])
})
export type BorderCollapse = typeof BorderCollapseSchema.Type

export const DisplaySchema = Schema.TaggedStruct("WebDisplay", {
  value: Schema.Literals(["grid", "inline-grid", "inline-block", "contents"])
})
export type Display = typeof DisplaySchema.Type

export const PositionSchema = Schema.TaggedStruct("WebPosition", {
  value: Schema.Literals(["fixed", "sticky", "static"])
})
export type Position = typeof PositionSchema.Type

export const AlignSchema = Schema.TaggedStruct("WebAlign", { value: Schema.Literals(["start", "end", "stretch"]) })
export type Align = typeof AlignSchema.Type

export const FontVariantNumericSchema = Schema.TaggedStruct("FontVariantNumeric", {
  value: Schema.Literals(["tabular-nums"])
})
export type FontVariantNumeric = typeof FontVariantNumericSchema.Type

export const ListStyleSchema = Schema.TaggedStruct("ListStyle", { value: Schema.Literals(["none"]) })
export type ListStyle = typeof ListStyleSchema.Type

export const ObjectFitSchema = Schema.TaggedStruct("ObjectFit", { value: Schema.Literals(["cover", "contain"]) })
export type ObjectFit = typeof ObjectFitSchema.Type

export const OverflowWrapSchema = Schema.TaggedStruct("OverflowWrap", {
  value: Schema.Literals(["anywhere", "break-word"])
})
export type OverflowWrap = typeof OverflowWrapSchema.Type

export const PlaceItemsSchema = Schema.TaggedStruct("PlaceItems", {
  value: Schema.Literals(["center", "start", "end"])
})
export type PlaceItems = typeof PlaceItemsSchema.Type

export const PointerEventsSchema = Schema.TaggedStruct("PointerEvents", { value: Schema.Literals(["none", "auto"]) })
export type PointerEvents = typeof PointerEventsSchema.Type

export const TouchActionSchema = Schema.TaggedStruct("TouchAction", { value: Schema.Literals(["none", "auto"]) })
export type TouchAction = typeof TouchActionSchema.Type

export const TimingFunctionSchema = Schema.TaggedStruct("TimingFunction", {
  value: Schema.Literals(["ease", "ease-in", "ease-out", "ease-in-out", "linear"])
})
export type TimingFunction = typeof TimingFunctionSchema.Type

export const UserSelectSchema = Schema.TaggedStruct("UserSelect", { value: Schema.Literals(["none", "text", "auto"]) })
export type UserSelect = typeof UserSelectSchema.Type

export const VerticalAlignSchema = Schema.TaggedStruct("VerticalAlign", {
  value: Schema.Literals(["middle", "top", "bottom", "baseline"])
})
export type VerticalAlign = typeof VerticalAlignSchema.Type

export const TransitionPropertySchema = Schema.TaggedStruct("TransitionProperty", {
  value: Schema.Array(
    Schema.Literals([
      "background-color",
      "color",
      "border-color",
      "box-shadow",
      "opacity",
      "transform",
      "width",
      "height",
      "left"
    ])
  )
})
export type TransitionProperty = typeof TransitionPropertySchema.Type

export const ZIndexSchema = Schema.TaggedStruct("ZIndex", { value: Schema.Number.check(Schema.isInt()) })
export type ZIndex = typeof ZIndexSchema.Type

export const OrderSchema = Schema.TaggedStruct("Order", { value: Schema.Number.check(Schema.isInt()) })
export type Order = typeof OrderSchema.Type

export const TabSizeSchema = Schema.TaggedStruct("TabSize", { value: Schema.Number.check(Schema.isInt()) })
export type TabSize = typeof TabSizeSchema.Type

export const VhSchema = Schema.TaggedStruct("Vh", { value: Schema.Number.check(Schema.isFinite()) })
export type Vh = typeof VhSchema.Type

export const VarSchema = Schema.TaggedStruct("Var", {
  name: Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/)),
  fallback: Schema.optionalKey(Schema.Union([Schema.Number, PercentSchema, PxSchema]))
})
export type Var = typeof VarSchema.Type

export const CalcSchema = Schema.TaggedStruct("Calc", {
  value: Schema.Array(Schema.Union([Schema.Number, Schema.Literals(["+", "-", "*", "/"]), VarSchema]))
})
export type Calc = typeof CalcSchema.Type

const OffsetSchema = Schema.Union([PercentSchema, PxSchema, VarSchema, RefSchema])

export const ScaleSchema = Schema.TaggedStruct("Scale", { value: Schema.Number.check(Schema.isFinite()) })
export type Scale = typeof ScaleSchema.Type

export const TranslateSchema = Schema.TaggedStruct("Translate", { x: OffsetSchema, y: OffsetSchema })
export type Translate = typeof TranslateSchema.Type

export const TranslateXSchema = Schema.TaggedStruct("TranslateX", { value: OffsetSchema })
export type TranslateX = typeof TranslateXSchema.Type

export const TranslateYSchema = Schema.TaggedStruct("TranslateY", { value: OffsetSchema })
export type TranslateY = typeof TranslateYSchema.Type

export const ClipInsetSchema = Schema.TaggedStruct("ClipInset", { value: PercentSchema })
export type ClipInset = typeof ClipInsetSchema.Type

export const GridAreasSchema = Schema.TaggedStruct("GridAreas", {
  value: Schema.Array(Schema.Array(Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/))))
})
export type GridAreas = typeof GridAreasSchema.Type

export const GridAreaSchema = Schema.TaggedStruct("GridArea", {
  value: Schema.String.check(Schema.isPattern(/^[a-z][a-z0-9-]*$/))
})
export type GridArea = typeof GridAreaSchema.Type

export const GridSpanSchema = Schema.TaggedStruct("GridSpan", { value: Schema.Number.check(Schema.isInt()) })
export type GridSpan = typeof GridSpanSchema.Type

export const GridLineSchema = Schema.TaggedStruct("GridLine", {
  start: Schema.Number.check(Schema.isInt()),
  end: Schema.Number.check(Schema.isInt())
})
export type GridLine = typeof GridLineSchema.Type

export const FrSchema = Schema.TaggedStruct("Fr", { value: Schema.Number.check(Schema.isFinite()) })
export type Fr = typeof FrSchema.Type

export type Track =
  | Fr
  | typeof PercentSchema.Type
  | typeof PxSchema.Type
  | { readonly _tag: "Auto" }
  | string
  | { readonly _tag: "MinMax"; readonly min: Track; readonly max: Track }
  | { readonly _tag: "Min"; readonly value: ReadonlyArray<Track> }
  | { readonly _tag: "Repeat"; readonly count: number | "auto-fill"; readonly value: Track }

export const TrackSchema: Schema.Codec<Track> = Schema.Union([
  FrSchema,
  PercentSchema,
  PxSchema,
  Schema.TaggedStruct("Auto", {}),
  RefSchema,
  Schema.TaggedStruct("MinMax", {
    min: Schema.suspend((): Schema.Codec<Track> => TrackSchema),
    max: Schema.suspend((): Schema.Codec<Track> => TrackSchema)
  }),
  Schema.TaggedStruct("Min", { value: Schema.Array(Schema.suspend((): Schema.Codec<Track> => TrackSchema)) }),
  Schema.TaggedStruct("Repeat", {
    count: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Literal("auto-fill")]),
    value: Schema.suspend((): Schema.Codec<Track> => TrackSchema)
  })
])

export const MinMaxSchema = Schema.TaggedStruct("MinMax", { min: TrackSchema, max: TrackSchema })
export const MinSchema = Schema.TaggedStruct("Min", { value: Schema.Array(TrackSchema) })
export const RepeatSchema = Schema.TaggedStruct("Repeat", {
  count: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Literal("auto-fill")]),
  value: TrackSchema
})

export const GridTemplateSchema = Schema.TaggedStruct("GridTemplate", { value: Schema.Array(TrackSchema) })
export type GridTemplate = typeof GridTemplateSchema.Type

export const ScrollbarColorSchema = Schema.TaggedStruct("ScrollbarColor", { thumb: RefSchema, track: RefSchema })
export type ScrollbarColor = typeof ScrollbarColorSchema.Type

export const ScrollbarWidthSchema = Schema.TaggedStruct("ScrollbarWidth", {
  value: Schema.Literals(["auto", "thin", "none"])
})
export type ScrollbarWidth = typeof ScrollbarWidthSchema.Type

export const LinearGradientSchema = Schema.TaggedStruct("LinearGradient", {
  direction: Schema.Literals(["to bottom", "to top", "to right", "to left"]),
  stops: Schema.Array(RefSchema)
})
export type LinearGradient = typeof LinearGradientSchema.Type
