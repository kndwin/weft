import { LookSchema } from "@weft/design-system/resolve-schema"
import {
  BoxStyleSchema,
  ContainerSchema,
  LabelStyleSchema,
  StackStyleSchema,
  TextPropsSchema
} from "../../platform/target/swiftui.schema.ts"
import { Schema } from "effect"

export const SlotStyleSchema = Schema.Struct({
  box: BoxStyleSchema,
  stack: StackStyleSchema,
  label: LabelStyleSchema,
  text: TextPropsSchema,
  container: ContainerSchema,
  dropped: Schema.Array(Schema.String)
})
export type SlotStyle = typeof SlotStyleSchema.Type

export const FlatStyleSchema = Schema.Struct({
  box: Schema.Record(Schema.String, Schema.Unknown),
  insets: Schema.Record(Schema.String, Schema.Number),
  stack: Schema.Record(Schema.String, Schema.Unknown),
  label: Schema.Record(Schema.String, Schema.Unknown),
  text: Schema.Record(Schema.String, Schema.Unknown),
  colors: Schema.Record(Schema.String, Schema.String),
  display: Schema.UndefinedOr(Schema.String),
  direction: Schema.UndefinedOr(Schema.String),
  align: Schema.UndefinedOr(Schema.String),
  borderWidth: Schema.UndefinedOr(Schema.Number),
  lineHeight: Schema.UndefinedOr(Schema.Number),
  lineHeightScale: Schema.UndefinedOr(Schema.Number),
  dropped: Schema.Array(Schema.String)
})
export type FlatStyle = typeof FlatStyleSchema.Type

export const GetSwiftUIStylesInputSchema = Schema.Struct({
  ...LookSchema.fields,
  darkMode: Schema.optionalKey(Schema.String),
  recipe: Schema.Unknown,
  props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
  states: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean))
})
export type GetSwiftUIStylesInput = typeof GetSwiftUIStylesInputSchema.Type
