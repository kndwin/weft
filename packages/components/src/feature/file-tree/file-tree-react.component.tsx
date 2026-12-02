import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import type { ReactNode } from "react"
import { FileTreeWebRecipe } from "./file-tree.component.recipe.web.ts"
import type { FileTreeNamesSchema, FileTreeNode, FileTreeTagsSchema } from "./file-tree.schema.ts"

const Root = ReactStyle.make(FileTreeWebRecipe)("ul")
const Group = ReactStyle.make(FileTreeWebRecipe, { slot: "group" })("ul")
const Item = ReactStyle.make(FileTreeWebRecipe, { slot: "item" })("li")
const Row = ReactStyle.make(FileTreeWebRecipe, { slot: "row" })("button")
const Chevron = ReactStyle.make(FileTreeWebRecipe, { slot: "chevron" })("span")
const Name = ReactStyle.make(FileTreeWebRecipe, { slot: "name" })("span")
const Tag = ReactStyle.make(FileTreeWebRecipe, { slot: "tag" })("span")

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const getPath = (parent: string, name: string) =>
  Match.value(parent).pipe(
    Match.when("", () => name),
    Match.orElse(() => `${parent}/${name}`)
  )

export const FileTreeReact = ({
  label,
  nodes,
  expanded,
  selected,
  highlighted,
  onToggle,
  onSelect,
  names,
  tags
}: {
  readonly label: string
  readonly nodes: ReadonlyArray<FileTreeNode>
  readonly expanded: ReadonlyArray<string>
  readonly selected?: string | undefined
  readonly highlighted?: ReadonlyArray<string> | undefined
  readonly onToggle?: ((path: string, open: boolean) => void) | undefined
  readonly onSelect?: ((path: string) => void) | undefined
  readonly names?: typeof FileTreeNamesSchema.Type | undefined
  readonly tags?: typeof FileTreeTagsSchema.Type | undefined
}) => {
  const renderNode = (node: FileTreeNode, parent: string, level: number): ReactNode => {
    const path = getPath(parent, node.name)
    const folder = node.children !== undefined
    const open = folder && expanded.includes(path)
    const picked = !folder && selected === path
    return (
      <Item
        key={path}
        role="treeitem"
        aria-level={level}
        aria-expanded={Match.value(folder).pipe(
          Match.when(true, () => open),
          Match.orElse(() => undefined)
        )}
        aria-selected={Match.value(folder).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() => picked)
        )}
      >
        <Row
          type="button"
          data-path={path}
          data-selected={flagOf(picked)}
          data-open={flagOf(open)}
          data-highlighted={flagOf((highlighted ?? []).includes(path))}
          onClick={() =>
            Match.value(folder).pipe(
              Match.when(true, () => onToggle?.(path, !open)),
              Match.orElse(() => onSelect?.(path))
            )
          }
        >
          <Chevron aria-hidden="true">{(folder && ((open && "▾") || "▸")) || ""}</Chevron>
          {tags === "start" && node.tag !== undefined && <Tag tags={tags}>{node.tag}</Tag>}
          <Name names={names} title={node.name}>
            {node.name}
          </Name>
          {tags !== "start" && node.tag !== undefined && <Tag tags={tags}>{node.tag}</Tag>}
        </Row>
        {open && <Group role="group">{(node.children ?? []).map((child) => renderNode(child, path, level + 1))}</Group>}
      </Item>
    )
  }
  return (
    <Root role="tree" aria-label={label}>
      {nodes.map((node) => renderNode(node, "", 1))}
    </Root>
  )
}
