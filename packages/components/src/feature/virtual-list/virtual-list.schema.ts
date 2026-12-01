import { Schema } from "effect"

export const GetVirtualWindowInputSchema = Schema.Struct({
  count: Schema.Number,
  itemSize: Schema.Number,
  scrollOffset: Schema.Number,
  viewportSize: Schema.Number,
  overscan: Schema.Number,
  initialCount: Schema.Number
})
export type GetVirtualWindowInput = typeof GetVirtualWindowInputSchema.Type

export const VirtualWindowSchema = Schema.Struct({
  start: Schema.Number,
  end: Schema.Number,
  paddingStart: Schema.Number,
  paddingEnd: Schema.Number
})
export type VirtualWindow = typeof VirtualWindowSchema.Type
