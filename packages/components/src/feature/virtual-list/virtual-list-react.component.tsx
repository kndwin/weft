import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { VirtualListWebRecipe } from "./virtual-list.component.recipe.web.ts"
import { getVirtualWindow } from "./virtual-list.pure.ts"

const Viewport = ReactStyle.make(VirtualListWebRecipe, { slot: "viewport" })("div")
const List = ReactStyle.make(VirtualListWebRecipe, { slot: "list" })("ul")
const Item = ReactStyle.make(VirtualListWebRecipe, { slot: "item" })("li")

export const VirtualListReact = ({
  label,
  count,
  itemSize,
  renderItem,
  initialCount = 20,
  overscan = 3,
  onRangeChange
}: {
  readonly label: string
  readonly count: number
  readonly itemSize: number
  readonly renderItem: (index: number) => ReactNode
  readonly initialCount?: number | undefined
  readonly overscan?: number | undefined
  readonly onRangeChange?: ((range: { readonly start: number; readonly end: number }) => void) | undefined
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const [scrollOffset, setScrollOffset] = useState(0)
  const [viewportSize, setViewportSize] = useState(0)
  const range = getVirtualWindow({ count, itemSize, scrollOffset, viewportSize, overscan, initialCount })
  const overflows = count * itemSize > viewportSize

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    return Match.value(viewport).pipe(
      Match.when(null, () => undefined),
      Match.orElse((node) => {
        setViewportSize(node.clientHeight)
        setScrollOffset(node.scrollTop)
        const observer = new ResizeObserver(() => setViewportSize(node.clientHeight))
        observer.observe(node)
        return () => observer.disconnect()
      })
    )
  }, [])

  useEffect(() => {
    onRangeChange?.({ start: range.start, end: range.end })
  }, [range.start, range.end])

  return (
    <Viewport
      ref={viewportRef}
      aria-label={label}
      tabIndex={Match.value(overflows).pipe(
        Match.when(true, () => 0),
        Match.orElse(() => -1)
      )}
      onScroll={(event) => setScrollOffset(event.currentTarget.scrollTop)}
    >
      <List
        role="list"
        style={{
          paddingBlockStart: range.paddingStart,
          paddingBlockEnd: range.paddingEnd,
          overflowAnchor: "none"
        }}
      >
        {Array.from({ length: range.end - range.start }, (_, offset) => range.start + offset).map((index) => (
          <Item key={`item-${index}`} role="listitem" aria-posinset={index + 1} aria-setsize={count} data-index={index}>
            {renderItem(index)}
          </Item>
        ))}
      </List>
    </Viewport>
  )
}
