import { Match } from "effect"
import type { GetSortableDropSlotInput, GetSortableTargetInput, SortableOrientation } from "./sortable-list.schema.ts"

const getArrows = ({ orientation, rtl }: { readonly orientation: SortableOrientation; readonly rtl: boolean }) =>
  Match.value({ orientation, rtl }).pipe(
    Match.when({ orientation: "vertical" }, () => ({ next: "ArrowDown", previous: "ArrowUp" })),
    Match.when({ rtl: true }, () => ({ next: "ArrowLeft", previous: "ArrowRight" })),
    Match.orElse(() => ({ next: "ArrowRight", previous: "ArrowLeft" }))
  )

export const getSortableTarget = ({ key, at, last, orientation, rtl }: GetSortableTargetInput) => {
  const { next, previous } = getArrows({ orientation, rtl })
  return Match.value(key).pipe(
    Match.when("Home", () => 0),
    Match.when("End", () => last),
    Match.when(next, () => Math.min(at + 1, last)),
    Match.when(previous, () => Math.max(at - 1, 0)),
    Match.orElse(() => null)
  )
}

export const getSortableDropSlot = ({ from, over, after }: GetSortableDropSlotInput) => {
  const slot = over + Number(after)
  return slot - Number(slot > from)
}
