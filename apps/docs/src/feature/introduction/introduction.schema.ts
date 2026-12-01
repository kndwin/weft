import { Schema } from "effect"

export const IntroductionLinksSchema = Schema.Struct({ start: Schema.String, example: Schema.String })
export type IntroductionLinks = typeof IntroductionLinksSchema.Type
