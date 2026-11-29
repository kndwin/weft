import { Schema } from "effect"

export const AppearanceSchema = Schema.Literals(["light", "dark"])
export type Appearance = typeof AppearanceSchema.Type

export const GetGeneratedScalesInputSchema = Schema.Struct({
  appearance: AppearanceSchema,
  accent: Schema.String,
  gray: Schema.String,
  background: Schema.String
})
export type GetGeneratedScalesInput = typeof GetGeneratedScalesInputSchema.Type

export const GeneratedScalesSchema = Schema.Struct({
  accent: Schema.Array(Schema.String),
  accentContrast: Schema.String,
  gray: Schema.Array(Schema.String),
  background: Schema.String
})
export type GeneratedScales = typeof GeneratedScalesSchema.Type

export const GetRadixScaleInputSchema = Schema.Struct({ name: Schema.String, appearance: AppearanceSchema })
export type GetRadixScaleInput = typeof GetRadixScaleInputSchema.Type

export const GetContrastColorInputSchema = Schema.Struct({ color: Schema.String })
export type GetContrastColorInput = typeof GetContrastColorInputSchema.Type
