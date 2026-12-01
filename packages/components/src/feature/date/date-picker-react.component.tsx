import { Popover as BasePopover } from "@base-ui/react/popover"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { useMemo, useRef, useState } from "react"
import { CalendarReact } from "./calendar-react.component.tsx"
import { getDateFormat, getMonthStart } from "./calendar-grid.pure.ts"
import { mapDateTextToIsoDate, mapIsoDateToDateText } from "./calendar-grid.pure.map.ts"
import { isSameMonth } from "./calendar-grid.pure.predicate.ts"
import { DateFieldWebRecipe } from "./date-field.component.recipe.web.ts"

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const getLocalToday = () => {
  const now = new Date()
  return [
    String(now.getFullYear()).padStart(4, "0"),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-")
}

const Root = ReactStyle.make(DateFieldWebRecipe)("div")
const Label = ReactStyle.make(DateFieldWebRecipe, { slot: "label" })("span")
const Group = ReactStyle.make(DateFieldWebRecipe, { slot: "group" })("div")
const Input = ReactStyle.make(DateFieldWebRecipe, { slot: "input" })("input")
const Trigger = ReactStyle.make(DateFieldWebRecipe, { slot: "trigger" })(BasePopover.Trigger)
const Positioner = ReactStyle.make(DateFieldWebRecipe, { slot: "positioner" })(BasePopover.Positioner)
const Popup = ReactStyle.make(DateFieldWebRecipe, { slot: "popup" })(BasePopover.Popup)

export const DatePickerReact = ({
  label,
  value,
  defaultValue = null,
  onValueChange,
  onInputValueChange,
  onInvalid,
  open,
  defaultOpen = false,
  onOpenChange,
  month,
  defaultMonth,
  onMonthChange,
  today,
  min,
  max,
  locale,
  name,
  disabled = false,
  readOnly = false
}: {
  readonly label: string
  readonly value?: string | null | undefined
  readonly defaultValue?: string | null | undefined
  readonly onValueChange?: ((value: string | null) => void) | undefined
  readonly onInputValueChange?: ((text: string) => void) | undefined
  readonly onInvalid?: ((text: string) => void) | undefined
  readonly open?: boolean | undefined
  readonly defaultOpen?: boolean | undefined
  readonly onOpenChange?: ((open: boolean) => void) | undefined
  readonly month?: string | undefined
  readonly defaultMonth?: string | undefined
  readonly onMonthChange?: ((month: string) => void) | undefined
  readonly today?: string | undefined
  readonly min?: string | undefined
  readonly max?: string | undefined
  readonly locale?: string | undefined
  readonly name?: string | undefined
  readonly disabled?: boolean | undefined
  readonly readOnly?: boolean | undefined
}) => {
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const popupRef = useRef<HTMLDivElement | null>(null)
  const format = useMemo(() => getDateFormat({ locale }), [locale])
  const [localToday] = useState(getLocalToday)
  const day = today ?? localToday
  const [innerValue, setInnerValue] = useState(defaultValue)
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const [draft, setDraft] = useState<string | null>(null)
  const current = Match.value(value).pipe(
    Match.when(undefined, () => innerValue),
    Match.orElse((controlled) => controlled)
  )
  const [innerMonth, setInnerMonth] = useState(() => getMonthStart({ date: defaultMonth ?? current ?? day }))
  const shownMonth = month ?? innerMonth
  const isOpen = (open ?? innerOpen) && !disabled
  const locked = disabled || readOnly
  const changeOpen = (next: boolean) => {
    setInnerOpen(next)
    onOpenChange?.(next)
  }
  const changeMonth = (next: string) => {
    setInnerMonth(next)
    onMonthChange?.(next)
  }
  const pick = (date: string | null) => {
    setInnerValue(date)
    onValueChange?.(date)
    Match.value(date).pipe(
      Match.when(
        (picked) => picked !== null && !isSameMonth({ date: picked, month: shownMonth }),
        (picked) => changeMonth(getMonthStart({ date: picked ?? shownMonth }))
      ),
      Match.orElse(() => undefined)
    )
  }
  const commit = (keepOnInvalid: boolean) =>
    Match.value(draft).pipe(
      Match.when(null, () => undefined),
      Match.orElse((typed) =>
        Match.value(mapDateTextToIsoDate({ text: typed, format })).pipe(
          Match.tag("Invalid", () => {
            onInvalid?.(typed)
            Match.value(keepOnInvalid).pipe(
              Match.when(true, () => undefined),
              Match.orElse(() => setDraft(null))
            )
          }),
          Match.orElse((parsed) => {
            const date = Match.value(parsed).pipe(
              Match.tag("Valid", ({ value }) => value),
              Match.orElse(() => null)
            )
            setDraft(null)
            Match.value(date === current).pipe(
              Match.when(true, () => undefined),
              Match.orElse(() => pick(date))
            )
          })
        )
      )
    )
  const text = Match.value(draft !== null && !disabled).pipe(
    Match.when(true, () => draft ?? ""),
    Match.orElse(() => mapIsoDateToDateText({ value: current, format }))
  )
  return (
    <BasePopover.Root open={isOpen} onOpenChange={(next) => changeOpen(next)}>
      <Root ref={setContainer} data-disabled={flagOf(disabled)}>
        <Label aria-hidden="true">{label}</Label>
        <Group>
          <Input
            ref={inputRef}
            type="text"
            aria-label={label}
            placeholder={format.pattern}
            value={text}
            disabled={disabled}
            readOnly={readOnly}
            data-disabled={flagOf(disabled)}
            data-readonly={flagOf(readOnly)}
            onChange={() => undefined}
            onInput={(event) =>
              Match.value(locked).pipe(
                Match.when(true, () => undefined),
                Match.orElse(() => {
                  setDraft(event.currentTarget.value)
                  onInputValueChange?.(event.currentTarget.value)
                })
              )
            }
            onBlur={() =>
              Match.value(locked).pipe(
                Match.when(true, () => setDraft(null)),
                Match.orElse(() => commit(false))
              )
            }
            onKeyDown={(event) =>
              Match.value(
                !locked &&
                  !event.nativeEvent.isComposing &&
                  !event.altKey &&
                  !event.ctrlKey &&
                  !event.metaKey &&
                  !event.shiftKey &&
                  event.key === "Enter"
              ).pipe(
                Match.when(true, () => commit(true)),
                Match.orElse(() => undefined)
              )
            }
          />
          <Trigger
            aria-label="Choose date"
            disabled={disabled}
            data-disabled={flagOf(disabled)}
            data-readonly={flagOf(readOnly)}
          >
            ▦
          </Trigger>
        </Group>
        {name !== undefined && <input type="hidden" name={name} value={current ?? ""} disabled={disabled} />}
        {container !== null && (
          <BasePopover.Portal container={container} style={{ display: "contents" }}>
            <Positioner anchor={inputRef} side="bottom" align="start" sideOffset={4}>
              <Popup
                ref={popupRef}
                aria-label={label}
                initialFocus={() => popupRef.current?.querySelector<HTMLElement>('table button[tabindex="0"]') ?? true}
              >
                <CalendarReact
                  value={current}
                  month={shownMonth}
                  onMonthChange={changeMonth}
                  today={day}
                  min={min}
                  max={max}
                  locale={locale}
                  disabled={disabled}
                  readOnly={readOnly}
                  onValueChange={(date) => {
                    pick(date)
                    changeOpen(false)
                  }}
                />
              </Popup>
            </Positioner>
          </BasePopover.Portal>
        )}
      </Root>
    </BasePopover.Root>
  )
}
