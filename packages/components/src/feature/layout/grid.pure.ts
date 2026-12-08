import { Array, Match } from "effect"
import type { GetGridRowsInput, GridCell } from "./grid.schema.ts"

const getTotal = ({ row }: { readonly row: ReadonlyArray<GridCell> }) => row.reduce((sum, cell) => sum + cell.span, 0)

export const getGridRows = ({ items, columns, auto }: GetGridRowsInput) => {
  const count = Match.value(columns ?? "1").pipe(
    Match.when("auto", () => auto),
    Match.orElse((value) => Number(value))
  )
  const cells = items.map((item): GridCell =>
    Match.value(item).pipe(
      Match.when(Match.string, (label) => ({ label, span: 1 })),
      Match.orElse(({ label, span }) => ({
        label,
        span: Math.min(
          count,
          Match.value(span ?? "1").pipe(
            Match.when("full", () => count),
            Match.orElse((value) => Number(value))
          )
        )
      }))
    )
  )
  const rows = Array.reduce(cells, [] as ReadonlyArray<ReadonlyArray<GridCell>>, (acc, cell) => {
    const last = acc.at(-1) ?? []
    return Match.value(acc.length > 0 && getTotal({ row: last }) + cell.span <= count).pipe(
      Match.when(true, () => [...acc.slice(0, -1), [...last, cell]]),
      Match.orElse(() => [...acc, [cell]])
    )
  })
  return rows.map((row) => ({
    cells: row,
    rest: Array.makeBy(count, (index) => index).slice(0, count - getTotal({ row }))
  }))
}
