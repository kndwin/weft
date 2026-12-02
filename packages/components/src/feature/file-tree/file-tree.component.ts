import type * as Recipe from "@weft/design-system/recipe"
import { getRecipeClasses } from "@weft/engine-html-css/classes"
import type { Html } from "effect/ui/html"
import type { Content } from "effect/ui/View"
import { Match } from "effect"
import { FileTreeWebRecipe } from "./file-tree.component.recipe.web.ts"
import type { FileTreeNode } from "./file-tree.schema.ts"

export type FileTreeProps = Recipe.Props<typeof FileTreeWebRecipe>

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

export const FileTree = <Msg>(
  h: Html.H<Msg>,
  options: FileTreeProps & {
    readonly label: string
    readonly nodes: ReadonlyArray<FileTreeNode>
    readonly expanded: ReadonlyArray<string>
    readonly selected?: string | undefined
    readonly highlighted?: ReadonlyArray<string> | undefined
    readonly onToggle: (event: { readonly path: string; readonly open: boolean }) => NoInfer<Msg>
    readonly onSelect: (event: { readonly path: string }) => NoInfer<Msg>
  }
): Content<Msg, never> => {
  const classes = getRecipeClasses({ recipe: FileTreeWebRecipe, props: options })
  const nameOf = (node: FileTreeNode) => h.span.class(classes.name).attr("title", node.name).children(node.name)
  const tagOf = (node: FileTreeNode) =>
    Match.value(node.tag).pipe(
      Match.when(undefined, () => []),
      Match.orElse((tag) => [h.span.class(classes.tag).children(tag)])
    )
  const renderNode = (node: FileTreeNode, parent: string, level: number): Content<Msg, never> => {
    const path = Match.value(parent).pipe(
      Match.when("", () => node.name),
      Match.orElse(() => `${parent}/${node.name}`)
    )
    const folder = node.children !== undefined
    const open = folder && options.expanded.includes(path)
    const selected = !folder && options.selected === path
    const row = h.button
      .class(classes.row)
      .attr("type", "button")
      .attr("data-path", path)
      .attr("data-selected", flagOf(selected))
      .attr("data-open", flagOf(open))
      .attr("data-highlighted", flagOf((options.highlighted ?? []).includes(path)))
      .on(
        "click",
        Match.value(folder).pipe(
          Match.when(true, () => options.onToggle({ path, open: !open })),
          Match.orElse(() => options.onSelect({ path }))
        ) as Msg
      )
      .children(
        h.span
          .class(classes.chevron)
          .attr("aria-hidden", "true")
          .children(
            Match.value({ folder, open }).pipe(
              Match.when({ folder: false }, () => ""),
              Match.when({ open: true }, () => "▾"),
              Match.orElse(() => "▸")
            )
          ),
        ...Match.value(options.tags).pipe(
          Match.when("start", () => [...tagOf(node), nameOf(node)]),
          Match.orElse(() => [nameOf(node), ...tagOf(node)])
        )
      )
    return h.li
      .class(classes.item)
      .key(path)
      .attr("role", "treeitem")
      .attr("aria-level", String(level))
      .attr(
        "aria-expanded",
        Match.value(folder).pipe(
          Match.when(true, () => `${open}` as const),
          Match.orElse(() => undefined)
        )
      )
      .attr(
        "aria-selected",
        Match.value(folder).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() => `${selected}` as const)
        )
      )
      .children(
        row,
        ...Match.value(open).pipe(
          Match.when(true, () => [
            h.ul
              .class(classes.group)
              .attr("role", "group")
              .children(...(node.children ?? []).map((child) => renderNode(child, path, level + 1)))
          ]),
          Match.orElse(() => [])
        )
      )
  }
  return h.ul
    .class(classes.root)
    .attr("role", "tree")
    .attr("aria-label", options.label)
    .children(...options.nodes.map((node) => renderNode(node, "", 1)))
}
