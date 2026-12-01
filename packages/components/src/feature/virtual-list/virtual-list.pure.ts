import { Match } from "effect"
import type { GetVirtualWindowInput, VirtualWindow } from "./virtual-list.schema.ts"

export const getVirtualWindow = ({
  count,
  itemSize,
  scrollOffset,
  viewportSize,
  overscan,
  initialCount
}: GetVirtualWindowInput): VirtualWindow => {
  const size = Math.max(itemSize, 1)
  const range = Match.value(viewportSize > 0).pipe(
    Match.when(true, () => ({
      start: Math.max(0, Math.min(count, Math.floor(scrollOffset / size) - overscan)),
      end: Math.max(0, Math.min(count, Math.ceil((scrollOffset + viewportSize) / size) + overscan))
    })),
    Match.orElse(() => ({ start: 0, end: Math.max(0, Math.min(count, initialCount)) }))
  )
  return { ...range, paddingStart: range.start * size, paddingEnd: (count - range.end) * size }
}
