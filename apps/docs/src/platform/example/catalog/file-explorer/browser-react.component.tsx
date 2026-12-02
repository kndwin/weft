import { ButtonReact } from "@weft/components/button-react"
import { SectionReact } from "@weft/components/section-react"
import { SeparatorReact } from "@weft/components/separator-react"
import {
  HStackReact,
  StackItemReact,
  StackReact,
  VStackReact
} from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { Fragment, useState } from "react"

export const title = "Column browser"
export const order = 1

type Node = {
  name: string
  parent: string | null
  folder: boolean
  size: string
  modified: string
}

const folder = (name: string, parent: string | null): Node => ({
  name,
  parent,
  folder: true,
  size: "",
  modified: ""
})

const file = (
  name: string,
  parent: string,
  size: string,
  modified: string
): Node => ({ name, parent, folder: false, size, modified })

const nodes: Record<string, Node> = {
  root: folder("weft", null),
  apps: folder("apps", "root"),
  packages: folder("packages", "root"),
  readme: file("README.md", "root", "9 KB", "Today, 13:20"),
  logo: file("logo.svg", "root", "1 KB", "Today, 12:58"),
  docs: folder("docs", "apps"),
  alchemy: file("alchemy.run.ts", "docs", "1 KB", "Yesterday"),
  build: file("docs.build.ts", "docs", "2 KB", "Mon"),
  components: folder("components", "packages"),
  design: folder("design-system", "packages"),
  engine: folder("engine-html-css", "packages"),
  contract: file("contract.token.ts", "components", "3 KB", "Today, 11:02"),
  button: file("button.component.ts", "components", "2 KB", "Tue"),
  style: file("style.make.ts", "design", "4 KB", "Last week"),
  theme: file("theme.make.ts", "design", "5 KB", "Last week"),
  vite: file("vite.build.ts", "engine", "6 KB", "Oct 30")
}

const getName = (id: string) => nodes[id]?.name ?? ""

const getChildren = (parent: string) =>
  Object.keys(nodes)
    .filter((id) => nodes[id]?.parent === parent)
    .sort(
      (a, b) =>
        Number(!nodes[a]?.folder) - Number(!nodes[b]?.folder) ||
        getName(a).localeCompare(getName(b))
    )

const Details = ({
  selected = null,
  path = []
}: {
  selected?: string | null
  path?: ReadonlyArray<string>
}) => {
  const node = (selected !== null && nodes[selected]) || undefined
  if (node === undefined) {
    return (
      <TextReact as="p" size="2" tone="muted">
        Select a file to see its details.
      </TextReact>
    )
  }
  const rows = [
    ["Kind", node.name.split(".").pop()?.toUpperCase() ?? "File"],
    ["Size", node.size],
    ["Modified", node.modified],
    ["Where", path.map(getName).join(" / ")]
  ]
  return (
    <>
      <TextReact as="h3" weight="semibold">
        {node.name}
      </TextReact>
      <SeparatorReact />
      {rows.map(([label, value]) => (
        <VStackReact key={label} gap="0">
          <TextReact size="1" tone="muted">
            {label}
          </TextReact>
          <TextReact size="2">{value}</TextReact>
        </VStackReact>
      ))}
      <HStackReact gap="2">
        <ButtonReact size="1" tone="primary">
          Open
        </ButtonReact>
        <ButtonReact size="1">Download</ButtonReact>
      </HStackReact>
    </>
  )
}

export const FileExplorerBrowser = () => {
  const [path, setPath] = useState(["root", "packages", "components"])
  const [selected, setSelected] = useState<string | null>("contract")
  const press = (id: string, depth: number) => {
    if (nodes[id]?.folder) {
      setPath([...path.slice(0, depth + 1), id])
      setSelected(null)
      return
    }
    setSelected(id)
  }
  return (
    <VStackReact gap="3" style={{ width: "100%" }}>
      <StackReact
        as="nav"
        aria-label="Breadcrumb"
        direction="row"
        gap="1"
        align="center"
        wrap
      >
        {path.map((id, depth) => (
          <Fragment key={id}>
            {depth > 0 && (
              <TextReact size="2" tone="muted" aria-hidden="true">
                /
              </TextReact>
            )}
            <ButtonReact
              tone="ghost"
              size="1"
              pressed={depth === path.length - 1}
              onClick={() => {
                setPath(path.slice(0, depth + 1))
                setSelected(null)
              }}
            >
              {getName(id)}
            </ButtonReact>
          </Fragment>
        ))}
      </StackReact>
      <HStackReact gap="2" align="start" wrap>
        {path.map((parent, depth) => (
          <SectionReact
            key={parent}
            as="div"
            role="list"
            aria-label={getName(parent)}
            surface="card"
            pad="2"
            gap="1"
            style={{ flex: "1 1 10rem", minWidth: "10rem" }}
          >
            {getChildren(parent).map((id) => (
              <ButtonReact
                key={id}
                tone="ghost"
                size="1"
                fill
                pressed={path[depth + 1] === id || selected === id}
                onClick={() => press(id, depth)}
              >
                <StackReact
                  as="span"
                  direction="row"
                  align="center"
                  justify="between"
                  gap="2"
                  style={{ width: "100%" }}
                >
                  <TextReact size="2" truncate>
                    {(nodes[id]?.folder && `▸ ${getName(id)}`) || getName(id)}
                  </TextReact>
                  <TextReact size="1" tone="muted">
                    {nodes[id]?.size}
                  </TextReact>
                </StackReact>
              </ButtonReact>
            ))}
          </SectionReact>
        ))}
        <StackItemReact grow style={{ flexBasis: "12rem" }}>
          <SectionReact as="aside" surface="muted" pad="4" gap="3">
            <Details selected={selected} path={path} />
          </SectionReact>
        </StackItemReact>
      </HStackReact>
    </VStackReact>
  )
}
