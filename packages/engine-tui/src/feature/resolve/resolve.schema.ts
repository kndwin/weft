import { Schema } from "effect"
import { AttributeSchema, BoxBorderSchema } from "../../platform/target/tui.schema.ts"

const SizeSchema = Schema.Union([Schema.Number, Schema.Literal("auto"), Schema.TemplateLiteral([Schema.Number, "%"])])

export const BoxStyleSchema = Schema.Struct({
  visible: Schema.optionalKey(Schema.Boolean),
  flexDirection: Schema.optionalKey(Schema.Literals(["row", "column"])),
  alignItems: Schema.optionalKey(Schema.Literals(["flex-start", "center", "flex-end", "stretch", "baseline"])),
  alignSelf: Schema.optionalKey(Schema.Literals(["flex-start", "center", "flex-end", "stretch", "baseline"])),
  justifyContent: Schema.optionalKey(
    Schema.Literals(["flex-start", "center", "flex-end", "space-between", "space-around"])
  ),
  position: Schema.optionalKey(Schema.Literals(["relative", "absolute"])),
  top: Schema.optionalKey(SizeSchema),
  right: Schema.optionalKey(SizeSchema),
  bottom: Schema.optionalKey(SizeSchema),
  left: Schema.optionalKey(SizeSchema),
  flexWrap: Schema.optionalKey(Schema.Literals(["wrap", "no-wrap"])),
  flexBasis: Schema.optionalKey(SizeSchema),
  flexGrow: Schema.optionalKey(Schema.Number),
  flexShrink: Schema.optionalKey(Schema.Number),
  gap: Schema.optionalKey(Schema.Number),
  rowGap: Schema.optionalKey(Schema.Number),
  columnGap: Schema.optionalKey(Schema.Number),
  paddingTop: Schema.optionalKey(Schema.Number),
  paddingRight: Schema.optionalKey(Schema.Number),
  paddingBottom: Schema.optionalKey(Schema.Number),
  paddingLeft: Schema.optionalKey(Schema.Number),
  marginTop: Schema.optionalKey(SizeSchema),
  marginRight: Schema.optionalKey(SizeSchema),
  marginBottom: Schema.optionalKey(SizeSchema),
  marginLeft: Schema.optionalKey(SizeSchema),
  width: Schema.optionalKey(SizeSchema),
  height: Schema.optionalKey(SizeSchema),
  minWidth: Schema.optionalKey(SizeSchema),
  minHeight: Schema.optionalKey(SizeSchema),
  maxWidth: Schema.optionalKey(SizeSchema),
  maxHeight: Schema.optionalKey(SizeSchema),
  backgroundColor: Schema.optionalKey(Schema.String),
  border: Schema.optionalKey(Schema.Boolean),
  borderColor: Schema.optionalKey(Schema.String),
  borderStyle: Schema.optionalKey(BoxBorderSchema)
})
export type BoxStyle = typeof BoxStyleSchema.Type

export const TextStyleSchema = Schema.Struct({
  fg: Schema.optionalKey(Schema.String),
  attributes: Schema.optionalKey(Schema.Number)
})
export type TextStyle = typeof TextStyleSchema.Type

export const SlotStyleSchema = Schema.Struct({
  box: BoxStyleSchema,
  text: TextStyleSchema,
  attributes: Schema.Array(AttributeSchema),
  uppercase: Schema.Boolean,
  half: Schema.Boolean,
  dropped: Schema.Array(Schema.String)
})
export type SlotStyle = typeof SlotStyleSchema.Type

export const LookSchema = Schema.Struct({
  theme: Schema.Struct({
    vars: Schema.Struct({
      base: Schema.Record(Schema.String, Schema.String),
      modes: Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String))
    })
  }),
  mode: Schema.optionalKey(Schema.String)
})
export type Look = typeof LookSchema.Type

export const FlatStyleSchema = Schema.Struct({
  box: Schema.Record(Schema.String, Schema.Unknown),
  fg: Schema.UndefinedOr(Schema.String),
  attributes: Schema.Array(AttributeSchema),
  uppercase: Schema.Boolean,
  half: Schema.Boolean,
  dropped: Schema.Array(Schema.String)
})
export type FlatStyle = typeof FlatStyleSchema.Type

export const GetTuiStylesInputSchema = Schema.Struct({
  ...LookSchema.fields,
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetTuiStylesInput = typeof GetTuiStylesInputSchema.Type
