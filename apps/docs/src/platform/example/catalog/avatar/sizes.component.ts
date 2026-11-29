import { Avatar } from "@weft/components/avatar"
import { HStack } from "@weft/components/layout/stack"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"

export const title = "Sizes and shapes"
export const order = 2

export default Html.component({
  name: "AvatarSizes",
  model: Schema.Null,
  message: Schema.Never
}).make({
  init: () => null,
  update: ($) => $.model,
  view: (h) =>
    HStack(h.div, { gap: "3", wrap: true, justify: "center" }).children(
      Avatar(h, { name: "Ada Lovelace", size: "1", key: "1" }),
      Avatar(h, { name: "Ada Lovelace", size: "2", key: "2" }),
      Avatar(h, { name: "Ada Lovelace", size: "3", key: "3" }),
      Avatar(h, { name: "Grace Hopper", size: "1", shape: "square", key: "4" }),
      Avatar(h, { name: "Grace Hopper", size: "2", shape: "square", key: "5" }),
      Avatar(h, { name: "Grace Hopper", size: "3", shape: "square", key: "6" })
    )
})
