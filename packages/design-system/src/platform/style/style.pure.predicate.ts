import { Schema } from "effect"
import { type IsStyleValueInput, StyleValueSchema } from "./style.schema.ts"

const isValue = Schema.is(StyleValueSchema)

export const isStyleValue = ({ value }: IsStyleValueInput): boolean => isValue(value)
