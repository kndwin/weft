import { Schema } from "effect"
import { BlockSchema } from "../content/block.schema.ts"
import { PageSchema } from "../content/content.schema.ts"

export const MapBlockToMarkdownInputSchema = Schema.Struct({ block: BlockSchema })
export type MapBlockToMarkdownInput = typeof MapBlockToMarkdownInputSchema.Type

export const GetPageMarkdownInputSchema = Schema.Struct({ page: PageSchema })
export type GetPageMarkdownInput = typeof GetPageMarkdownInputSchema.Type

export const GetMarkdownFilesInputSchema = Schema.Struct({ pages: Schema.Array(PageSchema) })
export type GetMarkdownFilesInput = typeof GetMarkdownFilesInputSchema.Type

export const MarkdownFileSchema = Schema.Struct({ path: Schema.String, content: Schema.String })
export type MarkdownFile = typeof MarkdownFileSchema.Type

export const GetShellFilesInputSchema = Schema.Struct({ pages: Schema.Array(PageSchema), shell: Schema.String })
export type GetShellFilesInput = typeof GetShellFilesInputSchema.Type

export const GetNotFoundShellInputSchema = Schema.Struct({ shell: Schema.String })
export type GetNotFoundShellInput = typeof GetNotFoundShellInputSchema.Type

export const RedirectSchema = Schema.Struct({ from: Schema.String, to: Schema.String })

export const GetRedirectsFileInputSchema = Schema.Struct({ redirects: Schema.Array(RedirectSchema) })
export type GetRedirectsFileInput = typeof GetRedirectsFileInputSchema.Type

export const GetPageShellInputSchema = Schema.Struct({ page: PageSchema, shell: Schema.String })
export type GetPageShellInput = typeof GetPageShellInputSchema.Type
