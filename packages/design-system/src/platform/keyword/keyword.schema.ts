import { Schema } from "effect"

export const MapKeywordToPascalCaseInputSchema = Schema.Struct({ value: Schema.String })
export type MapKeywordToPascalCaseInput = typeof MapKeywordToPascalCaseInputSchema.Type
