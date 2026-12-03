import { Schema } from "effect"

export const SpacePropertySchema = Schema.Literals(["gap", "padding", "paddingInline", "paddingBlock"])
export type SpaceProperty = typeof SpacePropertySchema.Type

export const StackItemSizeSchema = Schema.Literals(["column", "card", "sidebar", "panel"])

export const ComposeSpaceVariantsInputSchema = Schema.Struct({ property: SpacePropertySchema })
export type ComposeSpaceVariantsInput = typeof ComposeSpaceVariantsInputSchema.Type
