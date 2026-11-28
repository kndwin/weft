import { Schema } from "effect"

export const KeywordKindSchema = Schema.Literals([
  "Display",
  "FlexDirection",
  "Align",
  "Justify",
  "Overflow",
  "TextOverflow",
  "WhiteSpace",
  "TextTransform",
  "TextDecoration",
  "BorderStyle"
])
export type KeywordKind = typeof KeywordKindSchema.Type

export const KeywordSchema = Schema.TaggedStruct("Keyword", { kind: KeywordKindSchema, value: Schema.String })
export type Keyword = typeof KeywordSchema.Type

export const LengthUnitSchema = Schema.Literals(["px", "percent", "auto"])
export type LengthUnit = typeof LengthUnitSchema.Type

export const LengthSchema = Schema.TaggedStruct("Length", {
  unit: LengthUnitSchema,
  value: Schema.Number.check(Schema.isFinite())
})
export type Length = typeof LengthSchema.Type

export const OpacitySchema = Schema.TaggedStruct("Opacity", {
  value: Schema.Number.check(Schema.isBetween({ minimum: 0, maximum: 1 }))
})
export type Opacity = typeof OpacitySchema.Type

export const LineHeightSchema = Schema.TaggedStruct("LineHeight", {
  value: Schema.Number.check(Schema.isGreaterThan(0))
})
export type LineHeight = typeof LineHeightSchema.Type

export const StyleValueSchema = Schema.Union([KeywordSchema, LengthSchema, OpacitySchema, LineHeightSchema])
export type StyleValue = typeof StyleValueSchema.Type

export const IsStyleValueInputSchema = Schema.Struct({ value: Schema.Unknown })
export type IsStyleValueInput = typeof IsStyleValueInputSchema.Type

export const MapStyleValueToCssInputSchema = Schema.Struct({ value: StyleValueSchema })
export type MapStyleValueToCssInput = typeof MapStyleValueToCssInputSchema.Type

export const MapDeclToCssInputSchema = Schema.Struct({ decl: Schema.Record(Schema.String, Schema.Unknown) })
export type MapDeclToCssInput = typeof MapDeclToCssInputSchema.Type
