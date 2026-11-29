import { LivePreviewDef } from "./live-preview.define.ts"
import { update } from "./live-preview.update.ts"
import { view } from "./live-preview.view.ts"

export const LivePreview = LivePreviewDef.make({ init: () => ({ state: null }), update, view })
