import { FileTree } from "@weft/components/file-tree"
import { VStack } from "@weft/components/layout/stack"
import { Text } from "@weft/components/text"
import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Array, Schema } from "effect"

export const title = "Project files"
export const order = 1

const Msg = UiSchema.TaggedEnum({
  Toggled: { path: Schema.String, open: Schema.Boolean },
  Picked: { path: Schema.String }
})

const nodes = [
  {
    name: "src",
    children: [
      {
        name: "components",
        children: [
          {
            name: "ui",
            children: [
              { name: "button.ts", tag: "component" },
              { name: "button.component.recipe.ts", tag: "recipe" },
              { name: "button.component.recipe.web.ts", tag: "web" },
              { name: "tokens.ts", tag: "tokens" }
            ]
          }
        ]
      },
      { name: "main.ts" }
    ]
  },
  { name: "weft.config.ts" },
  { name: "package.json" }
]

export default Html.component({
  name: "FileTreeProject",
  model: Schema.Struct({
    expanded: Schema.Array(Schema.String),
    selected: Schema.String
  }),
  message: Msg
}).make({
  init: () => ({
    expanded: ["src", "src/components", "src/components/ui"],
    selected: "src/components/ui/button.ts"
  }),
  update: {
    Toggled: ($, { path, open }) =>
      $.evolve({
        expanded: [
          ...Array.filter($.model.expanded, (entry) => entry !== path),
          ...Array.filter([path], () => open)
        ]
      }),
    Picked: ($, { path }) => $.evolve({ selected: path })
  },
  view: (h, model) =>
    VStack(h.div, { gap: "3" })
      .attr("style", "width:100%;max-width:24rem")
      .children(
        FileTree(h, {
          label: "Project files",
          nodes,
          expanded: model.expanded,
          selected: model.selected,
          onToggle: ({ path, open }) => Msg.Toggled({ path, open }),
          onSelect: ({ path }) => Msg.Picked({ path })
        }),
        Text(h.p, { size: "1", tone: "muted", mono: true }).children(
          model.selected
        )
      )
})
