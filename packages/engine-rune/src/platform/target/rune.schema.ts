import { Schema } from "effect"

export const HexSchema = Schema.TemplateLiteral(["#", Schema.String])
export type Hex = typeof HexSchema.Type

export const ColorTokenSchema = Schema.Literals([
  "bg",
  "card",
  "text",
  "muted",
  "faint",
  "accent",
  "border",
  "danger",
  "warning",
  "success",
  "page",
  "bgBase",
  "bgDeep",
  "layer01",
  "layer02",
  "layer03",
  "layer04",
  "bgInverse",
  "bgContrast",
  "bgAccent",
  "textBase",
  "textMuted",
  "textFaint",
  "textInverse",
  "textContrast",
  "textAccent",
  "textStrong",
  "iconBase",
  "iconMuted",
  "iconAccent",
  "borderMuted",
  "borderBase",
  "borderStrong",
  "borderWeak",
  "surfaceBase",
  "surfaceWeak",
  "surfaceRaised",
  "surfaceFloat",
  "hover",
  "pressed",
  "scrim",
  "white",
  "black"
])
export type ColorToken = typeof ColorTokenSchema.Type

export const ColorPropSchema = Schema.Union([ColorTokenSchema, HexSchema])
export type ColorProp = typeof ColorPropSchema.Type

export const SizeSchema = Schema.Union([
  Schema.Number,
  Schema.Literal("full"),
  Schema.TemplateLiteral([Schema.Number, "%"])
])
export type Size = typeof SizeSchema.Type

export const RadiusTokenSchema = Schema.Literals(["xs", "sm", "md", "lg", "xl", "full"])
export type RadiusToken = typeof RadiusTokenSchema.Type

export const RadiusSchema = Schema.Union([Schema.Number, RadiusTokenSchema])
export type Radius = typeof RadiusSchema.Type

export const ElevationSchema = Schema.Literals(["raised", "floating", "overlay", "md"])
export type Elevation = typeof ElevationSchema.Type

export const FontSchema = Schema.Literals([
  "ui",
  "uiMedium",
  "uiCompact",
  "small",
  "smallMedium",
  "body",
  "bodyMedium",
  "mono"
])
export type Font = typeof FontSchema.Type

export const WeightSchema = Schema.Literals(["regular", "medium", "semibold", "bold"])
export type Weight = typeof WeightSchema.Type

export const AlignSchema = Schema.Literals(["start", "center", "end", "stretch"])
export type Align = typeof AlignSchema.Type

export const JustifySchema = Schema.Literals(["start", "center", "end", "between", "around", "evenly"])
export type Justify = typeof JustifySchema.Type

export const TextAlignSchema = Schema.Literals(["start", "center", "end"])
export type TextAlign = typeof TextAlignSchema.Type

export const TextWrapSchema = Schema.Literals(["word", "anywhere", "none"])
export type TextWrap = typeof TextWrapSchema.Type

export const ScrollSchema = Schema.Literals(["y", "x", "xy"])
export type Scroll = typeof ScrollSchema.Type

export const CursorSchema = Schema.Literals(["default", "pointer", "text", "grab", "grabbing", "notAllowed", "move"])
export type Cursor = typeof CursorSchema.Type

export const ContainerSchema = Schema.Literals(["row", "col", "box"])
export type Container = typeof ContainerSchema.Type

export const RuneStyleSchema = Schema.Struct({
  w: Schema.optionalKey(SizeSchema),
  h: Schema.optionalKey(SizeSchema),
  minW: Schema.optionalKey(Schema.Number),
  maxW: Schema.optionalKey(Schema.Number),
  minH: Schema.optionalKey(Schema.Number),
  maxH: Schema.optionalKey(Schema.Number),
  grow: Schema.optionalKey(Schema.Number),
  shrink: Schema.optionalKey(Schema.Boolean),
  aspect: Schema.optionalKey(Schema.Number),
  pad: Schema.optionalKey(Schema.Number),
  px: Schema.optionalKey(Schema.Number),
  py: Schema.optionalKey(Schema.Number),
  pt: Schema.optionalKey(Schema.Number),
  pr: Schema.optionalKey(Schema.Number),
  pb: Schema.optionalKey(Schema.Number),
  pl: Schema.optionalKey(Schema.Number),
  gap: Schema.optionalKey(Schema.Number),
  align: Schema.optionalKey(AlignSchema),
  justify: Schema.optionalKey(JustifySchema),
  wrap: Schema.optionalKey(Schema.Union([Schema.Boolean, TextWrapSchema])),
  scroll: Schema.optionalKey(ScrollSchema),
  fill: Schema.optionalKey(ColorPropSchema),
  radius: Schema.optionalKey(RadiusSchema),
  border: Schema.optionalKey(Schema.Number),
  borderColor: Schema.optionalKey(ColorPropSchema),
  shadow: Schema.optionalKey(ElevationSchema),
  opacity: Schema.optionalKey(Schema.Number),
  clip: Schema.optionalKey(Schema.Boolean),
  pressScale: Schema.optionalKey(Schema.Number),
  cursor: Schema.optionalKey(CursorSchema),
  font: Schema.optionalKey(FontSchema),
  size: Schema.optionalKey(Schema.Number),
  weight: Schema.optionalKey(WeightSchema),
  color: Schema.optionalKey(ColorPropSchema),
  lines: Schema.optionalKey(Schema.Number),
  textAlign: Schema.optionalKey(TextAlignSchema),
  truncate: Schema.optionalKey(Schema.Boolean),
  selectable: Schema.optionalKey(Schema.Boolean),
  enter: Schema.optionalKey(Schema.String),
  exit: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.Boolean)
})
export type RuneStyle = typeof RuneStyleSchema.Type

export const RuneOnlySchema = Schema.Struct({
  font: Schema.optionalKey(FontSchema),
  fill: Schema.optionalKey(ColorTokenSchema),
  radius: Schema.optionalKey(RadiusTokenSchema),
  shadow: Schema.optionalKey(ElevationSchema),
  pressScale: Schema.optionalKey(Schema.Number),
  lines: Schema.optionalKey(Schema.Number),
  truncate: Schema.optionalKey(Schema.Boolean),
  selectable: Schema.optionalKey(Schema.Boolean),
  enter: Schema.optionalKey(Schema.String),
  exit: Schema.optionalKey(Schema.String),
  layout: Schema.optionalKey(Schema.Boolean)
})
export type RuneOnly = typeof RuneOnlySchema.Type
