import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { VirtualListWebRecipe } from "./virtual-list.component.recipe.web.ts"
import { getVirtualWindow } from "./virtual-list.pure.ts"

export const VirtualListReact = ({
  label,
  count,
  itemSize,
  renderItem,
  initialCount = 20,
  overscan = 3,
  onRangeChange,
  className
}: {
  readonly label: string
  readonly count: number
  readonly itemSize: number
  readonly renderItem: (index: number) => ReactNode
  readonly initialCount?: number | undefined
  readonly overscan?: number | undefined
  readonly onRangeChange?: ((range: { readonly start: number; readonly end: number }) => void) | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: VirtualListWebRecipe, props: {} })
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
    <div
      ref={viewportRef}
      className={composeClassName({ parts: [classes.viewport, className] })}
      aria-label={label}
      tabIndex={Match.value(overflows).pipe(
        Match.when(true, () => 0),
        Match.orElse(() => -1)
      )}
      onScroll={(event) => setScrollOffset(event.currentTarget.scrollTop)}
    >
      <ul
        className={classes.list}
        role="list"
        style={{
          paddingBlockStart: range.paddingStart,
          paddingBlockEnd: range.paddingEnd,
          overflowAnchor: "none"
        }}
      >
        {Array.from({ length: range.end - range.start }, (_, offset) => range.start + offset).map((index) => (
          <li
            key={`item-${index}`}
            className={classes.item}
            role="listitem"
            aria-posinset={index + 1}
            aria-setsize={count}
            data-index={index}
          >
            {renderItem(index)}
          </li>
        ))}
      </ul>
    </div>
  )
}
