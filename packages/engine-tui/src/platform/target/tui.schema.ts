import { Schema } from "effect"

export const BoxBorderSchema = Schema.Literals(["single", "rounded", "double", "heavy"])
export type BoxBorder = typeof BoxBorderSchema.Type

export const BorderSchema = Schema.Literals([...BoxBorderSchema.literals, "half"])
export type Border = typeof BorderSchema.Type

export const AttributeSchema = Schema.Literals(["bold", "dim", "italic", "underline", "inverse"])
export type Attribute = typeof AttributeSchema.Type

export const ExtensionsSchema = Schema.Struct({
  border: Schema.optionalKey(BorderSchema),
  attributes: Schema.optionalKey(Schema.Array(AttributeSchema))
})
export type Extensions = typeof ExtensionsSchema.Type
