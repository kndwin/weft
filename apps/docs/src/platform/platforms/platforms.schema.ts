import { Schema } from "effect"

export const MapNativeStyleToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown)
})
export type MapNativeStyleToCssInput = typeof MapNativeStyleToCssInputSchema.Type

export const PlatformSchema = Schema.Literals(["web", "terminal", "ios", "android"])
export type Platform = typeof PlatformSchema.Type

export const SpecimenSchema = Schema.Struct({
  label: Schema.String,
  tone: Schema.optionalKey(Schema.Literals(["primary", "neutral", "danger", "ghost"])),
  size: Schema.optionalKey(Schema.Literals(["1", "2"])),
  disabled: Schema.optionalKey(Schema.Boolean),
  focused: Schema.optionalKey(Schema.Boolean),
  pressed: Schema.optionalKey(Schema.Boolean)
})
export type Specimen = typeof SpecimenSchema.Type

export const MapSpecimensToSourceInputSchema = Schema.Struct({
  platform: PlatformSchema,
  specimens: Schema.Array(SpecimenSchema)
})
export type MapSpecimensToSourceInput = typeof MapSpecimensToSourceInputSchema.Type

export const GetTerminalVarsInputSchema = Schema.Struct({
  vars: Schema.Record(Schema.String, Schema.String),
  cells: Schema.Record(Schema.String, Schema.String)
})
export type GetTerminalVarsInput = typeof GetTerminalVarsInputSchema.Type
