import { Schema } from "effect"

export const DisplaySchema = Schema.TaggedStruct("Display", {
  value: Schema.Literals(["flex", "inline-flex", "block", "none"])
})
export type Display = typeof DisplaySchema.Type

export const FlexDirectionSchema = Schema.TaggedStruct("FlexDirection", {
  value: Schema.Literals(["row", "column", "row-reverse", "column-reverse"])
})
export type FlexDirection = typeof FlexDirectionSchema.Type

export const FlexWrapSchema = Schema.TaggedStruct("FlexWrap", { value: Schema.Literals(["wrap", "nowrap"]) })
export type FlexWrap = typeof FlexWrapSchema.Type

export const AlignSchema = Schema.TaggedStruct("Align", {
  value: Schema.Literals(["flex-start", "center", "flex-end", "stretch", "baseline"])
})
export type Align = typeof AlignSchema.Type

export const JustifySchema = Schema.TaggedStruct("Justify", {
  value: Schema.Literals(["flex-start", "center", "flex-end", "space-between", "space-around"])
})
export type Justify = typeof JustifySchema.Type

export const PositionSchema = Schema.TaggedStruct("Position", { value: Schema.Literals(["relative", "absolute"]) })
export type Position = typeof PositionSchema.Type

export const OverflowSchema = Schema.TaggedStruct("Overflow", { value: Schema.Literals(["visible", "hidden", "auto"]) })
export type Overflow = typeof OverflowSchema.Type

export const TextOverflowSchema = Schema.TaggedStruct("TextOverflow", { value: Schema.Literals(["ellipsis", "clip"]) })
export type TextOverflow = typeof TextOverflowSchema.Type

export const WhiteSpaceSchema = Schema.TaggedStruct("WhiteSpace", {
  value: Schema.Literals(["normal", "nowrap", "pre", "pre-wrap"])
})
export type WhiteSpace = typeof WhiteSpaceSchema.Type

export const TextAlignSchema = Schema.TaggedStruct("TextAlign", { value: Schema.Literals(["left", "center", "right"]) })
export type TextAlign = typeof TextAlignSchema.Type

export const TextTransformSchema = Schema.TaggedStruct("TextTransform", {
  value: Schema.Literals(["none", "uppercase"])
})
export type TextTransform = typeof TextTransformSchema.Type

export const TextDecorationSchema = Schema.TaggedStruct("TextDecoration", {
  value: Schema.Literals(["none", "underline", "line-through"])
})
export type TextDecoration = typeof TextDecorationSchema.Type

export const FontStyleSchema = Schema.TaggedStruct("FontStyle", { value: Schema.Literals(["normal", "italic"]) })
export type FontStyle = typeof FontStyleSchema.Type

export const BorderStyleSchema = Schema.TaggedStruct("BorderStyle", {
  value: Schema.Literals(["solid", "dashed", "none"])
})
export type BorderStyle = typeof BorderStyleSchema.Type

export const PxSchema = Schema.TaggedStruct("Px", { value: Schema.Number.check(Schema.isFinite()) })
export type Px = typeof PxSchema.Type

export const PercentSchema = Schema.TaggedStruct("Percent", { value: Schema.Number.check(Schema.isFinite()) })
export type Percent = typeof PercentSchema.Type

export const AutoSchema = Schema.TaggedStruct("Auto", {})
export type Auto = typeof AutoSchema.Type

export const NoLimitSchema = Schema.TaggedStruct("NoLimit", {})
export type NoLimit = typeof NoLimitSchema.Type

export const LengthSchema = Schema.Union([PxSchema, PercentSchema, AutoSchema, NoLimitSchema])
export type Length = typeof LengthSchema.Type

export const OpacitySchema = Schema.TaggedStruct("Opacity", {
  value: Schema.Number.check(Schema.isBetween({ minimum: 0, maximum: 1 }))
})
export type Opacity = typeof OpacitySchema.Type

export const LineHeightSchema = Schema.TaggedStruct("LineHeight", {
  value: Schema.Number.check(Schema.isGreaterThan(0))
})
export type LineHeight = typeof LineHeightSchema.Type

export const FlexFactorSchema = Schema.TaggedStruct("FlexFactor", {
  value: Schema.Number.check(Schema.isGreaterThanOrEqualTo(0))
})
export type FlexFactor = typeof FlexFactorSchema.Type

export const KeywordSchema = Schema.Union([
  DisplaySchema,
  FlexDirectionSchema,
  FlexWrapSchema,
  AlignSchema,
  JustifySchema,
  PositionSchema,
  OverflowSchema,
  TextOverflowSchema,
  WhiteSpaceSchema,
  TextAlignSchema,
  TextTransformSchema,
  TextDecorationSchema,
  FontStyleSchema,
  BorderStyleSchema
])
export type Keyword = typeof KeywordSchema.Type

export const StyleValueSchema = Schema.Union([
  KeywordSchema,
  LengthSchema,
  OpacitySchema,
  LineHeightSchema,
  FlexFactorSchema
])
export type StyleValue = typeof StyleValueSchema.Type

export const IsStyleValueInputSchema = Schema.Struct({ value: Schema.Unknown })
export type IsStyleValueInput = typeof IsStyleValueInputSchema.Type
