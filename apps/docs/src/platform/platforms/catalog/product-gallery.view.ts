import type { PlatformEntry } from "../platforms.schema.ts"
import * as ProductGalleryNative from "../screens/product-gallery-native.component.ts"
import * as ProductGalleryTui from "../screens/product-gallery-tui.component.ts"
import * as Screen from "../screens/screen.make.ts"

export const Platform: PlatformEntry = {
  recipe: "product-gallery",
  layout: "column",
  showcase: [{}],
  tui: { component: "ProductGalleryTui", module: "product-gallery-tui", render: Screen.make(ProductGalleryTui) },
  native: {
    component: "ProductGalleryNative",
    module: "product-gallery-native",
    render: Screen.make(ProductGalleryNative)
  }
}
