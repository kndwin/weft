import { Schema } from "effect"

export const HeroCardSchema = Schema.Struct({ label: Schema.String, title: Schema.String, text: Schema.String })
export type HeroCard = typeof HeroCardSchema.Type

export const IntroductionLinksSchema = Schema.Struct({ start: Schema.String, example: Schema.String })
export type IntroductionLinks = typeof IntroductionLinksSchema.Type
