import { Schema } from "effect"

export const VarsSchema = Schema.Record(Schema.String, Schema.String)
export type Vars = typeof VarsSchema.Type

export const LookSchema = Schema.Struct({
  theme: Schema.Struct({
    vars: Schema.Struct({ base: VarsSchema, modes: Schema.Record(Schema.String, VarsSchema) }),
    recipes: Schema.optionalKey(Schema.Array(Schema.Unknown))
  }),
  mode: Schema.optionalKey(Schema.String)
})
export type Look = typeof LookSchema.Type

export const DeclarationSchema = Schema.Tuple([Schema.String, Schema.Unknown])
export type Declaration = typeof DeclarationSchema.Type

export const GetSlotDeclarationsInputSchema = Schema.Struct({
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetSlotDeclarationsInput = typeof GetSlotDeclarationsInputSchema.Type

export const MapVarRefsToValuesInputSchema = Schema.Struct({ value: Schema.String, vars: VarsSchema })
export type MapVarRefsToValuesInput = typeof MapVarRefsToValuesInputSchema.Type

export const GetThemeRecipeInputSchema = Schema.Struct({ recipe: Schema.Unknown, theme: LookSchema.fields.theme })
export type GetThemeRecipeInput = typeof GetThemeRecipeInputSchema.Type
