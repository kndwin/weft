import type { PlatformEntry } from "../platforms.schema.ts"
import { LoginNative } from "../screens/login-native.view.ts"
import { LoginTui } from "../screens/login-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "login",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "LoginTui",
    module: "login-tui",
    render: (h, look) => LoginTui(h, look as never)
  },
  native: {
    component: "LoginNative",
    module: "login-native",
    render: (h, look) => LoginNative(h, look as never)
  }
}
