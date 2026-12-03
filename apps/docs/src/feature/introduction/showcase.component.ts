import { ShowcaseDef } from "./showcase.define.ts"
import { initialShowcase } from "./introduction.constant.ts"
import { update } from "./showcase.update.ts"
import { view } from "./showcase.view.ts"

export const Showcase = ShowcaseDef.make({ init: () => initialShowcase, update, view })
