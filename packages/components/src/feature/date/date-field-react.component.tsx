import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { useId, useMemo, useState, type ReactNode } from "react"
import { getDateFormat } from "./calendar-grid.pure.ts"
import { mapDateTextToIsoDate, mapIsoDateToDateText } from "./calendar-grid.pure.map.ts"
import { DateFieldWebRecipe } from "./date-field.component.recipe.web.ts"

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

export const DateFieldReact = ({
  label,
  value,
  defaultValue = null,
  onValueChange,
  onInputValueChange,
  onInvalid,
  locale,
  name,
  disabled = false,
  readOnly = false,
  required = false,
  className
}: {
  readonly label: ReactNode
  readonly value?: string | null | undefined
  readonly defaultValue?: string | null | undefined
  readonly onValueChange?: ((value: string | null) => void) | undefined
  readonly onInputValueChange?: ((text: string) => void) | undefined
  readonly onInvalid?: ((text: string) => void) | undefined
  readonly locale?: string | undefined
  readonly name?: string | undefined
  readonly disabled?: boolean | undefined
  readonly readOnly?: boolean | undefined
  readonly required?: boolean | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: DateFieldWebRecipe, props: {} })
  const id = useId()
  const format = useMemo(() => getDateFormat({ locale }), [locale])
  const [innerValue, setInnerValue] = useState(defaultValue)
  const [draft, setDraft] = useState<string | null>(null)
  const current = Match.value(value).pipe(
    Match.when(undefined, () => innerValue),
    Match.orElse((controlled) => controlled)
  )
  const locked = disabled || readOnly
  const text = Match.value(draft !== null && !disabled).pipe(
    Match.when(true, () => draft ?? ""),
    Match.orElse(() => mapIsoDateToDateText({ value: current, format }))
  )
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
              Match.orElse(() => {
                setInnerValue(date)
                onValueChange?.(date)
              })
            )
          })
        )
      )
    )
  return (
    <div className={composeClassName({ parts: [classes.root, className] })} data-disabled={flagOf(disabled)}>
      <label className={classes.label} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        className={classes.input}
        placeholder={format.pattern}
        value={text}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        data-disabled={flagOf(disabled)}
        data-readonly={flagOf(readOnly)}
        data-required={flagOf(required)}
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
      {name !== undefined && <input type="hidden" name={name} value={current ?? ""} disabled={disabled} />}
    </div>
  )
}
