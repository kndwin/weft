import { Schema } from "effect"

export const MapNativeStyleToCssInputSchema = Schema.Struct({
  style: Schema.Record(Schema.String, Schema.Unknown)
})
export type MapNativeStyleToCssInput = typeof MapNativeStyleToCssInputSchema.Type

export const PlatformSchema = Schema.Literals(["web", "terminal", "ios", "android"])
export type Platform = typeof PlatformSchema.Type

export const RendererSchema = Schema.Literals(["effect-ui", "react"])
export type Renderer = typeof RendererSchema.Type

export const TargetSchema = Schema.Struct({ platform: PlatformSchema, renderer: RendererSchema })
export type Target = typeof TargetSchema.Type

export const SpecimenSchema = Schema.Record(Schema.String, Schema.Unknown)
export type Specimen = typeof SpecimenSchema.Type

export const ChildSpecimenSchema = Schema.Struct({ component: Schema.String, props: SpecimenSchema })
export type ChildSpecimen = typeof ChildSpecimenSchema.Type

export const GetChildSpecimensInputSchema = Schema.Struct({ specimen: SpecimenSchema })
export type GetChildSpecimensInput = typeof GetChildSpecimensInputSchema.Type

export const RendererNameSchema = Schema.Struct({ component: Schema.String, module: Schema.String })
export type RendererName = typeof RendererNameSchema.Type

export const LayoutSchema = Schema.Literals(["row", "column"])
export type Layout = typeof LayoutSchema.Type

export const MapSpecimensToSourceInputSchema = Schema.Struct({
  component: Schema.String,
  module: Schema.String,
  name: Schema.optional(Schema.String),
  layout: LayoutSchema,
  native: Schema.Boolean,
  specimens: Schema.Array(SpecimenSchema),
  renderers: Schema.optional(Schema.Record(Schema.String, RendererNameSchema))
})
export type MapSpecimensToSourceInput = typeof MapSpecimensToSourceInputSchema.Type

export const MapScreenSourceToCodeInputSchema = Schema.Struct({ source: Schema.String })
export type MapScreenSourceToCodeInput = typeof MapScreenSourceToCodeInputSchema.Type

export const MapValueToSourceInputSchema = Schema.Struct({
  value: Schema.Unknown,
  renderers: Schema.optional(Schema.Record(Schema.String, RendererNameSchema)),
  indent: Schema.optional(Schema.String)
})
export type MapValueToSourceInput = typeof MapValueToSourceInputSchema.Type

export const InteractionSchema = Schema.Struct({
  kind: Schema.Literals(["flip", "press", "pick", "multi", "list", "range", "dismiss", "text"]),
  key: Schema.optional(Schema.String),
  items: Schema.optional(Schema.String),
  label: Schema.optional(Schema.String),
  focus: Schema.optional(Schema.Literals(["self", "item", "none"])),
  follow: Schema.optional(Schema.Boolean),
  parent: Schema.optional(Schema.String),
  type: Schema.optional(Schema.String),
  step: Schema.optional(Schema.Number)
})
export type Interaction = typeof InteractionSchema.Type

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
  readonly interact?: Interaction | undefined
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
