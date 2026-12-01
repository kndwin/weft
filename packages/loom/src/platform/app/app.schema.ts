import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { ControlKindSchema } from "../../feature/controls/controls.schema.ts"
import { ClipSchema, StepDirectionSchema } from "../../feature/timeline/timeline.schema.ts"
import { RendererSchema } from "../loom/loom.schema.ts"
import { LoomRoute } from "../route/route.route.ts"

export const LoomEntrySchema = Schema.Struct({
  title: Schema.String,
  renderer: RendererSchema,
  scenarios: Schema.Array(Schema.String),
  file: Schema.String,
  sketch: Schema.Boolean,
  modified: Schema.Number
})
export type LoomEntry = typeof LoomEntrySchema.Type

export const ModeSchema = Schema.Literals(["light", "dark"])
export type Mode = typeof ModeSchema.Type

export const SelectedSchema = Schema.Struct({ title: Schema.String, scenario: Schema.String, renderer: RendererSchema })
export type Selected = typeof SelectedSchema.Type

export const ThemeEntrySchema = Schema.Struct({ name: Schema.String, modes: Schema.Array(Schema.String) })
export type ThemeEntry = typeof ThemeEntrySchema.Type

export const EditSchema = Schema.Struct({ count: Schema.Number, patch: Schema.String })

export const AppPropsSchema = Schema.Struct({
  route: LoomRoute,
  looms: Schema.Array(LoomEntrySchema),
  themes: Schema.Array(ThemeEntrySchema),
  theme: Schema.String
})

export const AppModelSchema = Schema.Struct({
  route: LoomRoute,
  run: Schema.Number,
  clips: Schema.Array(ClipSchema),
  at: Schema.NullOr(Schema.Number),
  args: Schema.String,
  from: Schema.Number,
  edit: EditSchema
})
export type AppModel = typeof AppModelSchema.Type

export const ViewModelSchema = Schema.Struct({
  ...AppModelSchema.fields,
  selected: SelectedSchema,
  theme: Schema.String,
  mode: ModeSchema
})
export type ViewModel = typeof ViewModelSchema.Type

export const AppMessageSchema = UiSchema.TaggedEnum({
  ChangedRoute: { route: LoomRoute },
  PressedScenario: { selected: SelectedSchema },
  PressedRenderer: { renderer: RendererSchema },
  PressedFollow: {},
  PressedRun: {},
  PressedStep: { direction: StepDirectionSchema },
  Scrubbed: { at: Schema.Number },
  PressedMode: {},
  PressedTheme: { theme: Schema.String },
  EditedArg: { name: Schema.String, kind: ControlKindSchema, value: Schema.String },
  Recorded: { clips: Schema.Array(ClipSchema), args: Schema.String, from: Schema.Number }
})

export const GetSelectedInputSchema = Schema.Struct({ looms: Schema.Array(LoomEntrySchema), route: LoomRoute })
export type GetSelectedInput = typeof GetSelectedInputSchema.Type

export const GetSidebarLoomsInputSchema = Schema.Struct({
  looms: Schema.Array(LoomEntrySchema),
  renderer: RendererSchema
})
export type GetSidebarLoomsInput = typeof GetSidebarLoomsInputSchema.Type

export const GetRenderersInputSchema = Schema.Struct({ looms: Schema.Array(LoomEntrySchema), title: Schema.String })
export type GetRenderersInput = typeof GetRenderersInputSchema.Type

export const GetLookInputSchema = Schema.Struct({
  themes: Schema.Array(ThemeEntrySchema),
  theme: Schema.String,
  route: LoomRoute
})
export type GetLookInput = typeof GetLookInputSchema.Type

export const LookSchema = Schema.Struct({ theme: Schema.String, mode: ModeSchema })
export type Look = typeof LookSchema.Type

export const MapWidthInputSchema = Schema.Struct({ width: Schema.String })
export type MapWidthInput = typeof MapWidthInputSchema.Type
