import { AppDef } from "./app.define.ts"
import { subscriptions } from "./app.subscription.ts"
import { update } from "./app.update.ts"
import { view } from "./app.view.ts"

export const App = AppDef.make({
  init: ($) => ({
    route: $.props.route,
    run: 0,
    clips: [],
    at: null,
    args: "",
    from: 0,
    edit: { count: 0, patch: "" }
  }),
  update,
  subscriptions,
  view
})
