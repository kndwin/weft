import { Schema } from "effect"

export const ComposeOutputInputSchema = Schema.Struct({ value: Schema.Unknown, exportName: Schema.String })
export type ComposeOutputInput = typeof ComposeOutputInputSchema.Type

export const MapStyleValueToCssInputSchema = Schema.Struct({ value: Schema.Unknown })
export type MapStyleValueToCssInput = typeof MapStyleValueToCssInputSchema.Type

export const MapDeclToCssInputSchema = Schema.Struct({ decl: Schema.Record(Schema.String, Schema.Unknown) })
export type MapDeclToCssInput = typeof MapDeclToCssInputSchema.Type

export const MapSlotRuleToSelectorsInputSchema = Schema.Struct({
  rule: Schema.optional(Schema.Record(Schema.String, Schema.Unknown)),
  partStates: Schema.Record(Schema.String, Schema.String)
})
export type MapSlotRuleToSelectorsInput = typeof MapSlotRuleToSelectorsInputSchema.Type

export const GetThemeSelectorInputSchema = Schema.Struct({
  name: Schema.String,
  isDefault: Schema.Boolean,
  mode: Schema.optionalKey(Schema.String)
})
export type GetThemeSelectorInput = typeof GetThemeSelectorInputSchema.Type
