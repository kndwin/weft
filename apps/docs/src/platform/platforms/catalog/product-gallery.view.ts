import type { PlatformEntry } from "../platforms.schema.ts"
import { ProductGalleryNative } from "../screens/product-gallery-native.view.ts"
import { ProductGalleryTui } from "../screens/product-gallery-tui.view.ts"

export const Platform: PlatformEntry = {
  recipe: "product-gallery",
  layout: "column",
  showcase: [{}],
  tui: {
    component: "ProductGalleryTui",
    module: "product-gallery-tui",
    render: (h, look) => ProductGalleryTui(h, look as never)
  },
  native: {
    component: "ProductGalleryNative",
    module: "product-gallery-native",
    render: (h, look) => ProductGalleryNative(h, look as never)
  }
}
