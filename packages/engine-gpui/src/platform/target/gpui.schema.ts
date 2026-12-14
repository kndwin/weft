import { Schema } from "effect"

export const HexSchema = Schema.TemplateLiteral(["#", Schema.String])
export type Hex = typeof HexSchema.Type

export const AbsoluteSchema = Schema.Union([
  Schema.Number,
  Schema.TemplateLiteral([Schema.Number, "px"]),
  Schema.TemplateLiteral([Schema.Number, "rem"])
])
export type Absolute = typeof AbsoluteSchema.Type

export const LengthSchema = Schema.Union([AbsoluteSchema, Schema.TemplateLiteral([Schema.Number, "%"])])
export type Length = typeof LengthSchema.Type

export const SizeSchema = Schema.Union([LengthSchema, Schema.Literal("auto")])
export type Size = typeof SizeSchema.Type

export const ContainerSchema = Schema.Literals(["row", "column", "div"])
export type Container = typeof ContainerSchema.Type

const flag = Schema.optionalKey(Schema.Boolean)

export const GpuiFlagsSchema = Schema.Struct({
  size_full: flag,
  absolute: flag,
  inset_0: flag,
  overflow_hidden: flag,
  shadow_lg: flag,
  shadow_xs: flag,
  w_full: flag,
  h_full: flag,
  flex_1: flag,
  flex_none: flag,
  items_stretch: flag,
  overflow_y_scroll: flag,
  overflow_x_scroll: flag,
  whitespace_normal: flag,
  flex_wrap: flag,
  items_center: flag,
  justify_center: flag,
  justify_between: flag,
  font_bold: flag,
  font_medium: flag,
  font_semibold: flag,
  text_sm: flag,
  text_xl: flag,
  cursor_pointer: flag,
  cursor_grab: flag,
  cursor_grabbing: flag
})
export type GpuiFlags = typeof GpuiFlagsSchema.Type

export const GpuiStyleSchema = Schema.Struct({
  ...GpuiFlagsSchema.fields,
  w: Schema.optionalKey(SizeSchema),
  h: Schema.optionalKey(SizeSchema),
  max_w: Schema.optionalKey(SizeSchema),
  min_w: Schema.optionalKey(SizeSchema),
  min_h: Schema.optionalKey(SizeSchema),
  size: Schema.optionalKey(SizeSchema),
  m: Schema.optionalKey(SizeSchema),
  mx: Schema.optionalKey(SizeSchema),
  my: Schema.optionalKey(SizeSchema),
  p: Schema.optionalKey(LengthSchema),
  px: Schema.optionalKey(LengthSchema),
  py: Schema.optionalKey(LengthSchema),
  pt: Schema.optionalKey(LengthSchema),
  pr: Schema.optionalKey(LengthSchema),
  pb: Schema.optionalKey(LengthSchema),
  pl: Schema.optionalKey(LengthSchema),
  gap: Schema.optionalKey(LengthSchema),
  gap_x: Schema.optionalKey(LengthSchema),
  gap_y: Schema.optionalKey(LengthSchema),
  left: Schema.optionalKey(LengthSchema),
  top: Schema.optionalKey(LengthSchema),
  rounded: Schema.optionalKey(AbsoluteSchema),
  text_size: Schema.optionalKey(AbsoluteSchema),
  line_height: Schema.optionalKey(AbsoluteSchema),
  border: Schema.optionalKey(AbsoluteSchema),
  border_b: Schema.optionalKey(AbsoluteSchema),
  border_t: Schema.optionalKey(AbsoluteSchema),
  bg: Schema.optionalKey(HexSchema),
  text_color: Schema.optionalKey(HexSchema),
  border_color: Schema.optionalKey(HexSchema),
  opacity: Schema.optionalKey(Schema.Number),
  font_family: Schema.optionalKey(Schema.String),
  font_weight: Schema.optionalKey(Schema.Number)
})
export type GpuiStyle = typeof GpuiStyleSchema.Type

export const GpuiOnlySchema = Schema.Struct({ ...GpuiFlagsSchema.fields })
export type GpuiOnly = typeof GpuiOnlySchema.Type
