import { UiSchema } from "@effect/ui"
import { Schema } from "effect"
import { ChoicesSchema } from "@weft/components/customize-schema"
import { ModeSchema } from "../theme/theme.schema.ts"
import { PlatformSchema, RendererSchema } from "../platforms/platforms.schema.ts"
import { AppRoute } from "./app.route.ts"
import { PageSchema } from "../content/content.schema.ts"

export const AppPropsSchema = Schema.Struct({ route: AppRoute, initialSystem: ModeSchema })

export const AppModelSchema = Schema.Struct({
  route: AppRoute,
  panel: Schema.Boolean,
  choices: ChoicesSchema,
  copied: Schema.Boolean,
  menu: Schema.Boolean,
  rendererMenu: Schema.Boolean,
  platformMenu: Schema.Boolean,
  system: ModeSchema
})
export type AppModel = typeof AppModelSchema.Type

export const AppMessageSchema = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute },
  PressedMode: {},
  ChangedSystemMode: { mode: ModeSchema },
  ToggledMenu: {},
  ChangedPanel: { open: Schema.Boolean },
  PickedTheme: { theme: Schema.String },
  PickedMode: { mode: ModeSchema },
  PickedPlatform: { platform: PlatformSchema },
  PickedRenderer: { renderer: RendererSchema },
  ChangedRendererMenu: { open: Schema.Boolean },
  ChangedPlatformMenu: { open: Schema.Boolean },
  Chose: { choices: ChoicesSchema },
  ResetChoices: {},
  PressedCopyPage: {},
  CopiedPage: {},
  CopyPageFailed: {},
  ClearedCopiedPage: {}
})

export const GetPageInputSchema = Schema.Struct({ route: AppRoute })
export type GetPageInput = typeof GetPageInputSchema.Type

export const GetPageAreaInputSchema = Schema.Struct({ page: Schema.optional(PageSchema) })
export type GetPageAreaInput = typeof GetPageAreaInputSchema.Type

export const GetPageRouteInputSchema = Schema.Struct({ id: Schema.String, route: AppRoute })
export type GetPageRouteInput = typeof GetPageRouteInputSchema.Type
