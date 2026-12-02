import {
  StepDiagramEdgeSchema,
  StepDiagramNodeSchema,
  StepDiagramStepSchema
} from "@weft/components/step-diagram-schema"
import { Schema } from "effect"

export const LanguageSchema = Schema.Literals(["ts", "shell", "plain"])

export const TextBlockSchema = Schema.TaggedStruct("Text", { text: Schema.String })

export const NoticeBlockSchema = Schema.TaggedStruct("Notice", { text: Schema.String })

export const CodeBlockSchema = Schema.TaggedStruct("Code", {
  code: Schema.String,
  title: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(LanguageSchema),
  lineNumbers: Schema.optionalKey(Schema.Boolean),
  collapsible: Schema.optionalKey(Schema.Boolean),
  files: Schema.optionalKey(Schema.Array(Schema.Struct({ name: Schema.String, code: Schema.String })))
})

export const EntrySchema = Schema.Struct({
  title: Schema.String,
  text: Schema.String,
  mono: Schema.Boolean,
  code: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(LanguageSchema)
})
export type Entry = typeof EntrySchema.Type

export const EntriesBlockSchema = Schema.TaggedStruct("Entries", { entries: Schema.Array(EntrySchema) })

export const DiagramBlockSchema = Schema.TaggedStruct("Diagram", {
  title: Schema.String,
  idle: Schema.String,
  width: Schema.Number,
  height: Schema.Number,
  nodes: Schema.Array(StepDiagramNodeSchema),
  edges: Schema.Array(StepDiagramEdgeSchema),
  steps: Schema.Array(StepDiagramStepSchema)
})

export const TerminalSpanSchema = Schema.Struct({
  text: Schema.String,
  fg: Schema.String,
  bg: Schema.String,
  bold: Schema.Boolean,
  dim: Schema.Boolean
})
export type TerminalSpan = typeof TerminalSpanSchema.Type

export const TerminalFrameSchema = Schema.Struct({
  cols: Schema.Number,
  background: Schema.String,
  lines: Schema.Array(Schema.Array(TerminalSpanSchema))
})
export type TerminalFrame = typeof TerminalFrameSchema.Type

export const TerminalBlockSchema = Schema.TaggedStruct("Terminal", {
  title: Schema.String,
  frame: TerminalFrameSchema
})

export const ImageBlockSchema = Schema.TaggedStruct("Image", {
  src: Schema.String,
  alt: Schema.String,
  width: Schema.Number,
  height: Schema.Number,
  caption: Schema.optionalKey(Schema.String)
})

export const LoomBlockSchema = Schema.TaggedStruct("Loom", {
  title: Schema.String,
  renderer: Schema.Literals(["effect-ui", "react"]),
  scenarios: Schema.Array(Schema.String),
  scenario: Schema.optionalKey(Schema.String)
})

export const BlockSchema = Schema.Union([
  LoomBlockSchema,
  TextBlockSchema,
  NoticeBlockSchema,
  CodeBlockSchema,
  EntriesBlockSchema,
  DiagramBlockSchema,
  TerminalBlockSchema,
  ImageBlockSchema
])
export type Block = typeof BlockSchema.Type

export const ContentSectionSchema = Schema.Struct({ heading: Schema.String, blocks: Schema.Array(BlockSchema) })
export type ContentSection = typeof ContentSectionSchema.Type
