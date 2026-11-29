import { Schema } from "effect"

export const MapNativeStyleToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown)
})
export type MapNativeStyleToCssInput = typeof MapNativeStyleToCssInputSchema.Type

export const PlatformSchema = Schema.Literals(["web", "terminal", "ios", "android"])
export type Platform = typeof PlatformSchema.Type

export const SpecimenSchema = Schema.Record(Schema.String, Schema.Unknown)
export type Specimen = typeof SpecimenSchema.Type

export const LayoutSchema = Schema.Literals(["row", "column"])
export type Layout = typeof LayoutSchema.Type

export const MapSpecimensToSourceInputSchema = Schema.Struct({
  component: Schema.String,
  module: Schema.String,
  layout: LayoutSchema,
  native: Schema.Boolean,
  specimens: Schema.Array(SpecimenSchema)
})
export type MapSpecimensToSourceInput = typeof MapSpecimensToSourceInputSchema.Type

export const MapValueToSourceInputSchema = Schema.Struct({ value: Schema.Unknown })
export type MapValueToSourceInput = typeof MapValueToSourceInputSchema.Type

export interface PlatformRenderer {
  readonly component: string
  readonly module: string
  readonly render: (h: never, look: { readonly theme: { readonly vars: unknown } }, props: Specimen) => unknown
}

export interface PlatformEntry {
  readonly recipe: string
  readonly layout: Layout
  readonly nativeLayout?: Layout | undefined
  readonly showcase: ReadonlyArray<Specimen>
  readonly tui?: PlatformRenderer | undefined
  readonly native?: PlatformRenderer | undefined
}

export const GetTerminalVarsInputSchema = Schema.Struct({
  vars: Schema.Record(Schema.String, Schema.String),
  cells: Schema.Record(Schema.String, Schema.String)
})
export type GetTerminalVarsInput = typeof GetTerminalVarsInputSchema.Type

export const RecipeFileSchema = Schema.Struct({ name: Schema.String, code: Schema.String })
export type RecipeFile = typeof RecipeFileSchema.Type

export const GetRecipeFilesInputSchema = Schema.Struct({
  recipe: Schema.String,
  platform: Schema.optional(PlatformSchema),
  sources: Schema.Record(Schema.String, Schema.String)
})
export type GetRecipeFilesInput = typeof GetRecipeFilesInputSchema.Type
