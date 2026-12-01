import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Array, Match, Option } from "effect"
import { useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from "react"
import { SortableListWebRecipe } from "./sortable-list.component.recipe.web.ts"
import { getSortableDropSlot, getSortableTarget } from "./sortable-list.pure.ts"
import type { SortableEnded, SortableMoving } from "./sortable-list.schema.ts"

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const List = ReactStyle.make(SortableListWebRecipe, { slot: "list" })("ul")
const Item = ReactStyle.make(SortableListWebRecipe, { slot: "item" })("li")
const Handle = ReactStyle.make(SortableListWebRecipe, { slot: "handle" })("button")
const Label = ReactStyle.make(SortableListWebRecipe, { slot: "label" })("span")
const Status = ReactStyle.make(SortableListWebRecipe, { slot: "status" })("div")

export const SortableListReact = ({
  label,
  items,
  onReorder,
  onMoveChange,
  renderTrailing,
  orientation = "vertical",
  disabled = false,
  stacked = false
}: {
  readonly label: string
  readonly items: ReadonlyArray<{ readonly id: string; readonly label: string }>
  readonly onReorder?: ((from: number, to: number) => void) | undefined
  readonly onMoveChange?: ((move: { readonly id: string; readonly to: number } | null) => void) | undefined
  readonly renderTrailing?: ((item: { readonly id: string; readonly label: string }) => ReactNode) | undefined
  readonly orientation?: "horizontal" | "vertical" | undefined
  readonly disabled?: boolean | undefined
  readonly stacked?: boolean | undefined
}) => {
  const dragType = `application/x-sortable-list-${useId()
    .replace(/[^a-z0-9]/gi, "")
    .toLowerCase()}`
  const [moving, setMovingState] = useState<SortableMoving | null>(null)
  const [ended, setEnded] = useState<SortableEnded | null>(null)
  const [focusId, setFocusId] = useState<string | null>(null)
  const pressed = useRef(false)
  const listRef = useRef<HTMLUListElement | null>(null)
  const handles = useRef(new Map<string, HTMLButtonElement>())
  const rows = useRef(new Map<string, HTMLLIElement>())
  const ids = items.map((item) => item.id)
  const count = ids.length
  const indexOf = (id: string) => ids.indexOf(id)
  const from = Match.value(moving).pipe(
    Match.when(null, () => -1),
    Match.orElse(({ id }) => indexOf(id))
  )
  const move = Match.value(disabled || from < 0).pipe(
    Match.when(true, () => undefined),
    Match.orElse(() => ({ id: moving?.id ?? "", from, to: Math.min(moving?.to ?? 0, count - 1) }))
  )
  const keyboard = move !== undefined && moving?.dragging === false
  const indicated = Match.value(move !== undefined && move.to !== move.from && moving?.over === true).pipe(
    Match.when(true, () => ids[move?.to ?? 0]),
    Match.orElse(() => undefined)
  )

  useEffect(() => {
    Match.value(focusId).pipe(
      Match.when(null, () => undefined),
      Match.orElse((id) => {
        handles.current.get(id)?.focus()
        setFocusId(null)
      })
    )
  }, [focusId])

  const setMoving = (next: SortableMoving | null) => {
    setMovingState(next)
    onMoveChange?.(
      Match.value(next).pipe(
        Match.when(null, () => null),
        Match.orElse(({ id, to }) => ({ id, to }))
      )
    )
  }

  const pickUp = (id: string, at: number, dragging: boolean) => {
    setMoving({ id, to: at, stepped: false, dragging, over: !dragging })
    setEnded(null)
    pressed.current = false
  }

  const commit = (target: number, focus: boolean) =>
    Match.value(moving).pipe(
      Match.when(null, () => undefined),
      Match.orElse(({ id }) => {
        const to = Math.min(target, count - 1)
        setMoving(null)
        setEnded({ dropped: true, id, from, to, count })
        pressed.current = false
        Match.value(to === from).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() => onReorder?.(from, to))
        )
        Match.value(focus).pipe(
          Match.when(true, () => setFocusId(id)),
          Match.orElse(() => undefined)
        )
      })
    )

  const cancel = () =>
    Match.value(moving).pipe(
      Match.when(null, () => undefined),
      Match.orElse((current) => {
        setMoving(null)
        pressed.current = false
        setEnded(
          Match.value(current.dragging || from < 0).pipe(
            Match.when(true, () => null),
            Match.orElse(() => ({ dropped: false, id: current.id, from, to: from, count }))
          )
        )
      })
    )

  const rtl = () =>
    Match.value(listRef.current).pipe(
      Match.when(null, () => false),
      Match.orElse((list) => getComputedStyle(list).direction === "rtl")
    )

  const isAfter = (event: DragEvent<HTMLLIElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    return Match.value(orientation).pipe(
      Match.when("horizontal", () => event.clientX - box.left >= box.width / 2 !== rtl()),
      Match.orElse(() => event.clientY - box.top >= box.height / 2)
    )
  }

  const dragging = !disabled && moving?.dragging === true

  const announcement = Match.value(move).pipe(
    Match.when(undefined, () =>
      Match.value(ended).pipe(
        Match.when(null, () => undefined),
        Match.orElse((last) => {
          const at = indexOf(last.id)
          return Match.value(last.count === count && (at === last.to || at === last.from)).pipe(
            Match.when(true, () => ({
              id: last.id,
              action: Match.value(last.dropped).pipe(
                Match.when(true, () => "dropped"),
                Match.orElse(() => "cancelled")
              ),
              position: at + 1
            })),
            Match.orElse(() => undefined)
          )
        })
      )
    ),
    Match.orElse((current) =>
      Match.value(moving?.dragging === true).pipe(
        Match.when(true, () => undefined),
        Match.orElse(() => ({
          id: current.id,
          action: Match.value(moving?.stepped === true).pipe(
            Match.when(true, () => "moved"),
            Match.orElse(() => "picked up")
          ),
          position: current.to + 1
        }))
      )
    )
  )

  const labelOf = (id: string) =>
    Array.findFirst(items, (item) => item.id === id).pipe(
      Option.map((item) => item.label),
      Option.getOrElse(() => id)
    )

  return (
    <div>
      <List
        ref={listRef}
        stacked={stacked}
        aria-label={label}
        data-orientation={orientation}
        data-moving={flagOf(move !== undefined)}
        data-disabled={flagOf(disabled)}
        onBlur={(event) =>
          Match.value(
            keyboard && !pressed.current && !event.currentTarget.contains(event.relatedTarget as Node | null)
          ).pipe(
            Match.when(true, cancel),
            Match.orElse(() => undefined)
          )
        }
        onDragEnter={() =>
          Match.value(dragging && moving?.over === false).pipe(
            Match.when(true, () => setMovingState({ ...(moving as SortableMoving), over: true })),
            Match.orElse(() => undefined)
          )
        }
        onDragLeave={(event) =>
          Match.value(
            dragging && moving?.over === true && !event.currentTarget.contains(event.relatedTarget as Node | null)
          ).pipe(
            Match.when(true, () => setMovingState({ ...(moving as SortableMoving), over: false })),
            Match.orElse(() => undefined)
          )
        }
        onDragOver={(event) =>
          Match.value(dragging && event.dataTransfer.types.includes(dragType)).pipe(
            Match.when(true, () => {
              event.preventDefault()
              event.dataTransfer.dropEffect = "move"
            }),
            Match.orElse(() => undefined)
          )
        }
        onDrop={(event) =>
          Match.value(dragging).pipe(
            Match.when(true, () => {
              event.preventDefault()
              commit(moving?.to ?? from, false)
            }),
            Match.orElse(() => undefined)
          )
        }
      >
        {items.map((item) => (
          <Item
            key={item.id}
            stacked={stacked}
            ref={(node) => {
              Match.value(node).pipe(
                Match.when(null, () => undefined),
                Match.orElse((row) => rows.current.set(item.id, row))
              )
              return () => {
                rows.current.delete(item.id)
              }
            }}
            draggable={Match.value(disabled).pipe(
              Match.when(true, () => undefined),
              Match.orElse(() => true)
            )}
            data-moving={flagOf(move?.id === item.id)}
            data-drop-position={Match.value(indicated === item.id).pipe(
              Match.when(true, () =>
                Match.value((move?.to ?? 0) > (move?.from ?? 0)).pipe(
                  Match.when(true, () => "after"),
                  Match.orElse(() => "before")
                )
              ),
              Match.orElse(() => undefined)
            )}
            onDragStart={(event) =>
              Match.value(disabled).pipe(
                Match.when(true, () => undefined),
                Match.orElse(() => {
                  event.dataTransfer.setData(dragType, item.id)
                  event.dataTransfer.effectAllowed = "move"
                  pickUp(item.id, indexOf(item.id), true)
                })
              )
            }
            onDragOver={(event) =>
              Match.value(dragging).pipe(
                Match.when(true, () => {
                  event.preventDefault()
                  event.stopPropagation()
                  event.dataTransfer.dropEffect = "move"
                  const to = getSortableDropSlot({ from, over: indexOf(item.id), after: isAfter(event) })
                  Match.value(moving?.over === true && moving.to === to).pipe(
                    Match.when(true, () => undefined),
                    Match.orElse(() => setMovingState({ ...(moving as SortableMoving), to, over: true }))
                  )
                }),
                Match.orElse(() => undefined)
              )
            }
            onDrop={(event) =>
              Match.value(dragging).pipe(
                Match.when(true, () => {
                  event.preventDefault()
                  event.stopPropagation()
                  commit(getSortableDropSlot({ from, over: indexOf(item.id), after: isAfter(event) }), false)
                }),
                Match.orElse(() => undefined)
              )
            }
            onDragEnd={() =>
              Match.value(moving?.dragging === true).pipe(
                Match.when(true, cancel),
                Match.orElse(() => undefined)
              )
            }
          >
            <Handle
              ref={(node) => {
                Match.value(node).pipe(
                  Match.when(null, () => undefined),
                  Match.orElse((button) => handles.current.set(item.id, button))
                )
                return () => {
                  handles.current.delete(item.id)
                }
              }}
              type="button"
              stacked={stacked}
              aria-label={`Reorder ${item.label}`}
              aria-pressed={keyboard && move?.id === item.id}
              disabled={disabled}
              data-moving={flagOf(move?.id === item.id)}
              data-disabled={flagOf(disabled)}
              onMouseDown={() => {
                pressed.current = keyboard
              }}
              onClick={() => {
                const at = indexOf(item.id)
                Match.value({ blocked: disabled || at < 0, idle: moving === null || moving.dragging || from < 0 }).pipe(
                  Match.when({ blocked: true }, () => undefined),
                  Match.when({ idle: true }, () => pickUp(item.id, at, false)),
                  Match.orElse(() =>
                    commit(
                      Match.value(item.id === moving?.id).pipe(
                        Match.when(true, () => moving?.to ?? at),
                        Match.orElse(() => at)
                      ),
                      true
                    )
                  )
                )
              }}
              onKeyDown={(event) => {
                const plain =
                  keyboard &&
                  !event.nativeEvent.isComposing &&
                  !event.altKey &&
                  !event.ctrlKey &&
                  !event.metaKey &&
                  !event.shiftKey
                Match.value({ plain, key: event.key }).pipe(
                  Match.when({ plain: false }, () => undefined),
                  Match.when({ key: "Escape" }, () => {
                    event.preventDefault()
                    cancel()
                  }),
                  Match.orElse(({ key }) => {
                    const at = move?.to ?? 0
                    const target = getSortableTarget({ key, at, last: count - 1, orientation, rtl: rtl() })
                    Match.value(target).pipe(
                      Match.when(null, () => undefined),
                      Match.orElse((to) => {
                        event.preventDefault()
                        Match.value(to === at).pipe(
                          Match.when(true, () => undefined),
                          Match.orElse(() => {
                            setMoving({ ...(moving as SortableMoving), to, stepped: true })
                            rows.current.get(ids[to] ?? "")?.scrollIntoView({ block: "nearest", inline: "nearest" })
                          })
                        )
                      })
                    )
                  })
                )
              }}
            >
              ⠿
            </Handle>
            <Label stacked={stacked}>{item.label}</Label>
            {renderTrailing?.(item)}
          </Item>
        ))}
      </List>
      <Status stacked={stacked} role="status" aria-live="polite" aria-atomic="true">
        {Match.value(announcement).pipe(
          Match.when(undefined, () => ""),
          Match.orElse(({ id, action, position }) => [labelOf(id), action, `${position} of ${count}`].join(", "))
        )}
      </Status>
    </div>
  )
}
