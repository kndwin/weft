import { Schema } from "effect"

export const ComposeClassNameInputSchema = Schema.Struct({
  parts: Schema.Array(Schema.UndefinedOr(Schema.String))
})
export type ComposeClassNameInput = typeof ComposeClassNameInputSchema.Type
