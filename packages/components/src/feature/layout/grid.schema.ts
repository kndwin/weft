import { Schema } from "effect"
import { ColumnsSchema, SpanSchema } from "../../platform/scale/scales.schema.ts"

export const GridItemSchema = Schema.Union([
  Schema.String,
  Schema.Struct({ label: Schema.String, span: Schema.optional(SpanSchema) })
])
export type GridItem = typeof GridItemSchema.Type

export const GridCellSchema = Schema.Struct({ label: Schema.String, span: Schema.Number })
export type GridCell = typeof GridCellSchema.Type

export const GetGridRowsInputSchema = Schema.Struct({
  items: Schema.Array(GridItemSchema),
  columns: Schema.optional(ColumnsSchema),
  auto: Schema.Number
})
export type GetGridRowsInput = typeof GetGridRowsInputSchema.Type
