import { Schema } from "effect"

export const HexSchema = Schema.TemplateLiteral(["#", Schema.String])
export type Hex = typeof HexSchema.Type

export const PaletteSchema = Schema.Struct({ light: HexSchema, dark: HexSchema })
export type Palette = typeof PaletteSchema.Type

export const RoleSchema = Schema.Literals(["primary", "secondary", "accent"])
export type Role = typeof RoleSchema.Type

export const ColorSchema = Schema.Union([PaletteSchema, RoleSchema])
export type Color = typeof ColorSchema.Type

export const InsetsSchema = Schema.Struct({
  top: Schema.optionalKey(Schema.Number),
  leading: Schema.optionalKey(Schema.Number),
  bottom: Schema.optionalKey(Schema.Number),
  trailing: Schema.optionalKey(Schema.Number)
})
export type Insets = typeof InsetsSchema.Type

export const PaddingSchema = Schema.Union([Schema.Number, InsetsSchema])
export type Padding = typeof PaddingSchema.Type

export const FrameLimitSchema = Schema.Union([Schema.Number, Schema.Literal("fill")])
export type FrameLimit = typeof FrameLimitSchema.Type

export const AlignmentSchema = Schema.Literals([
  "topLeading",
  "top",
  "topTrailing",
  "leading",
  "center",
  "trailing",
  "bottomLeading",
  "bottom",
  "bottomTrailing"
])
export type Alignment = typeof AlignmentSchema.Type

export const StackAlignmentSchema = Schema.Literals(["leading", "center", "trailing"])
export type StackAlignment = typeof StackAlignmentSchema.Type

export const RowAlignmentSchema = Schema.Literals(["top", "center", "bottom"])
export type RowAlignment = typeof RowAlignmentSchema.Type

export const TextStyleSchema = Schema.Literals([
  "largeTitle",
  "title",
  "title2",
  "title3",
  "headline",
  "subheadline",
  "body",
  "callout",
  "footnote",
  "caption",
  "caption2"
])
export type TextStyle = typeof TextStyleSchema.Type

export const FontWeightSchema = Schema.Literals([
  "ultraLight",
  "thin",
  "light",
  "regular",
  "medium",
  "semibold",
  "bold",
  "heavy",
  "black"
])
export type FontWeight = typeof FontWeightSchema.Type

export const FontDesignSchema = Schema.Literals(["default", "monospaced", "rounded", "serif"])
export type FontDesign = typeof FontDesignSchema.Type

export const TextAlignmentSchema = Schema.Literals(["leading", "center", "trailing"])
export type TextAlignment = typeof TextAlignmentSchema.Type

export const ContainerSchema = Schema.Literals(["stack", "row", "zStack"])
export type Container = typeof ContainerSchema.Type

export const BorderSchema = Schema.Struct({ color: ColorSchema, width: Schema.Number })
export type Border = typeof BorderSchema.Type

export const BoxStyleSchema = Schema.Struct({
  width: Schema.optionalKey(Schema.Number),
  height: Schema.optionalKey(Schema.Number),
  minWidth: Schema.optionalKey(Schema.Number),
  maxWidth: Schema.optionalKey(FrameLimitSchema),
  minHeight: Schema.optionalKey(Schema.Number),
  maxHeight: Schema.optionalKey(FrameLimitSchema),
  padding: Schema.optionalKey(PaddingSchema),
  fill: Schema.optionalKey(ColorSchema),
  cornerRadius: Schema.optionalKey(Schema.Number),
  border: Schema.optionalKey(BorderSchema),
  opacity: Schema.optionalKey(Schema.Number),
  fixedSize: Schema.optionalKey(Schema.Boolean),
  frameAlignment: Schema.optionalKey(AlignmentSchema),
  layoutPriority: Schema.optionalKey(Schema.Number),
  zIndex: Schema.optionalKey(Schema.Number)
})
export type BoxStyle = typeof BoxStyleSchema.Type

export const StackStyleSchema = Schema.Struct({
  spacing: Schema.optionalKey(Schema.Number),
  alignment: Schema.optionalKey(Schema.Union([StackAlignmentSchema, RowAlignmentSchema]))
})
export type StackStyle = typeof StackStyleSchema.Type

export const LabelStyleSchema = Schema.Struct({
  foreground: Schema.optionalKey(ColorSchema),
  textStyle: Schema.optionalKey(TextStyleSchema)
})
export type LabelStyle = typeof LabelStyleSchema.Type

export const TextPropsSchema = Schema.Struct({
  fontSize: Schema.optionalKey(Schema.Number),
  fontWeight: Schema.optionalKey(FontWeightSchema),
  fontDesign: Schema.optionalKey(FontDesignSchema),
  monospaced: Schema.optionalKey(Schema.Boolean),
  italic: Schema.optionalKey(Schema.Boolean),
  underline: Schema.optionalKey(Schema.Boolean),
  strikethrough: Schema.optionalKey(Schema.Boolean),
  textCase: Schema.optionalKey(Schema.Literals(["uppercase", "lowercase"])),
  tracking: Schema.optionalKey(Schema.Number),
  lineSpacing: Schema.optionalKey(Schema.Number),
  multilineTextAlignment: Schema.optionalKey(TextAlignmentSchema),
  truncationMode: Schema.optionalKey(Schema.Literals(["head", "middle", "tail"])),
  lineLimit: Schema.optionalKey(Schema.Number)
})
export type TextProps = typeof TextPropsSchema.Type

export const SwiftUIOnlySchema = Schema.Struct({
  textStyle: Schema.optionalKey(TextStyleSchema),
  fontDesign: Schema.optionalKey(FontDesignSchema),
  fixedSize: Schema.optionalKey(Schema.Boolean),
  frameAlignment: Schema.optionalKey(AlignmentSchema),
  layoutPriority: Schema.optionalKey(Schema.Number)
})
export type SwiftUIOnly = typeof SwiftUIOnlySchema.Type
