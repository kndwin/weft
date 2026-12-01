import { Schema } from "effect"

export const SortableOrientationSchema = Schema.Literals(["horizontal", "vertical"])
export type SortableOrientation = typeof SortableOrientationSchema.Type

export const GetSortableTargetInputSchema = Schema.Struct({
  key: Schema.String,
  at: Schema.Number,
  last: Schema.Number,
  orientation: SortableOrientationSchema,
  rtl: Schema.Boolean
})
export type GetSortableTargetInput = typeof GetSortableTargetInputSchema.Type

export const GetSortableDropSlotInputSchema = Schema.Struct({
  from: Schema.Number,
  over: Schema.Number,
  after: Schema.Boolean
})
export type GetSortableDropSlotInput = typeof GetSortableDropSlotInputSchema.Type

export const SortableMovingSchema = Schema.Struct({
  id: Schema.String,
  to: Schema.Number,
  stepped: Schema.Boolean,
  dragging: Schema.Boolean,
  over: Schema.Boolean
})
export type SortableMoving = typeof SortableMovingSchema.Type

export const SortableEndedSchema = Schema.Struct({
  dropped: Schema.Boolean,
  id: Schema.String,
  from: Schema.Number,
  to: Schema.Number,
  count: Schema.Number
})
export type SortableEnded = typeof SortableEndedSchema.Type
