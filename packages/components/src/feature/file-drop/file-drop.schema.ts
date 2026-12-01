import { Schema } from "effect"

export const FileDropRejectReasonSchema = Schema.Literals(["too-many-files", "invalid-type"])
export type FileDropRejectReason = typeof FileDropRejectReasonSchema.Type

export const FileInfoSchema = Schema.Struct({ name: Schema.String, type: Schema.String })
export type FileInfo = typeof FileInfoSchema.Type

export const IsFileAcceptedInputSchema = Schema.Struct({
  file: FileInfoSchema,
  accept: Schema.optional(Schema.Array(Schema.String))
})
export type IsFileAcceptedInput = typeof IsFileAcceptedInputSchema.Type
