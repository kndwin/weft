import type { PlatformEntry } from "../platforms.schema.ts"
import * as LoginNative from "../screens/login-native.component.ts"
import * as LoginTui from "../screens/login-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "login",
  layout: "column",
  showcase: [{}],
  tui: { component: "LoginTui", module: "login-tui", render: Screen.make(LoginTui) },
  native: { component: "LoginNative", module: "login-native", render: Screen.make(LoginNative) }
}
