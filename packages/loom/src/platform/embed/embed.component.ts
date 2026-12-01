import { EmbedDef } from "./embed.define.ts"
import { update } from "./embed.update.ts"
import { view } from "./embed.view.ts"

export const Embed = EmbedDef.make({
  init: ($) => ({
    scenario: $.props.scenario ?? "",
    run: 0,
    clips: [],
    at: null,
    args: "",
    from: 0,
    edit: { count: 0, patch: "" }
  }),
  update,
  view
})
