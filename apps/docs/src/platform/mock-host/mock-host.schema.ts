import { Schema } from "effect"

export interface MockNode {
  readonly tag: string
  readonly style: Readonly<Record<string, unknown>>
  readonly props: Readonly<Record<string, unknown>>
  readonly handlers: Readonly<Record<string, unknown>>
  readonly children: ReadonlyArray<MockNode | string>
}

export type MockForward = (node: MockBuilder) => MockBuilder

export type MockState = MockNode & { readonly forwards: ReadonlyArray<MockForward> }

export interface MockBuilder {
  readonly recorded: MockState
  readonly props: Readonly<Record<string, unknown>>
  readonly handlers: Readonly<Record<string, unknown>>
  readonly [method: string]: unknown
}

export const MockNodeSchema: Schema.Codec<MockNode> = Schema.Struct({
  tag: Schema.String,
  style: Schema.Record(Schema.String, Schema.Unknown),
  props: Schema.Record(Schema.String, Schema.Unknown),
  handlers: Schema.Record(Schema.String, Schema.Unknown),
  children: Schema.Array(Schema.Union([Schema.String, Schema.suspend(() => MockNodeSchema)]))
})

const DirectionSchema = Schema.Literals(["row", "column"])

export const MapTuiBoxToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown),
  direction: Schema.optional(DirectionSchema)
})
export type MapTuiBoxToCssInput = typeof MapTuiBoxToCssInputSchema.Type

export const MapTuiTextToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown),
  background: Schema.String,
  direction: Schema.optional(DirectionSchema)
})
export type MapTuiTextToCssInput = typeof MapTuiTextToCssInputSchema.Type

export const MapMockNodeToTextInputSchema = Schema.Struct({
  node: Schema.Union([Schema.String, MockNodeSchema])
})
export type MapMockNodeToTextInput = typeof MapMockNodeToTextInputSchema.Type
