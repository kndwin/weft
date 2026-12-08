import { Match, Number as Num, Predicate } from "effect"
import type { Interaction, Specimen } from "../platforms/platforms.schema.ts"
import type {
  GetCurrentPreviewStateInput,
  GetInitialPreviewStateInput,
  GetKeyedPreviewStateInput,
  GetPressedPreviewStateInput,
  GetReleasedPreviewStateInput,
  GetShownSpecimensInput,
  PreviewItem as Item,
  PreviewState
} from "./live-preview.schema.ts"

const closeGlyphs = ["✕", "×", "✖"]

const getText = ({ value }: { readonly value: unknown }): string | undefined =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => text),
    Match.when(Match.number, (n) => String(n)),
    Match.orElse(() => undefined)
  )

const getFocusMode = ({ interaction }: { readonly interaction: Interaction }) =>
  interaction.focus ??
  Match.value(interaction.kind).pipe(
    Match.when("pick", () => "item" as const),
    Match.when("multi", () => "item" as const),
    Match.when("dismiss", () => "none" as const),
    Match.orElse(() => "self" as const)
  )

const getItems = ({
  interaction,
  specimen
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
}): ReadonlyArray<Item> => {
  const list =
    specimen[
      interaction.items ??
        Match.value(interaction.kind).pipe(
          Match.when("dismiss", () => "actions"),
          Match.orElse(() => "items")
        )
    ]
  const labelKey = interaction.label ?? "label"
  return Match.value(list).pipe(
    Match.when(Array.isArray, (entries: ReadonlyArray<unknown>) =>
      entries
        .filter((entry): entry is Record<string, unknown> => typeof entry === "object" && entry !== null)
        .flatMap((entry): ReadonlyArray<Item> => {
          const label = getText({ value: entry[labelKey] })
          return Match.value(label).pipe(
            Match.when(Predicate.isUndefined, () => []),
            Match.orElse((found) => [
              { value: getText({ value: entry["value"] }) ?? found, label: found, disabled: entry["disabled"] === true }
            ])
          )
        })
    ),
    Match.orElse(() => [])
  )
}

const isWordChar = ({ char }: { readonly char: string | undefined }) => char !== undefined && /[\p{L}\p{N}]/u.test(char)

const hasWord = ({ text, word }: { readonly text: string; readonly word: string }): boolean => {
  const search = (from: number): boolean => {
    const at = text.indexOf(word, from)
    return Match.value(at).pipe(
      Match.when(-1, () => false),
      Match.orElse(
        () => (!isWordChar({ char: text[at - 1] }) && !isWordChar({ char: text[at + word.length] })) || search(at + 1)
      )
    )
  }
  return word.length > 0 && search(0)
}

const getLabel = ({
  labels,
  texts
}: {
  readonly labels: ReadonlyArray<string>
  readonly texts: ReadonlyArray<string>
}): string | undefined =>
  Match.value(texts[0]).pipe(
    Match.when(Predicate.isUndefined, () => undefined),
    Match.orElse((text) => {
      const found = [...new Set(labels.filter((label) => hasWord({ text, word: label })))]
      return Match.value(found.length).pipe(
        Match.when(0, () => getLabel({ labels, texts: texts.slice(1) })),
        Match.when(1, () => found[0]),
        Match.orElse(() => undefined)
      )
    })
  )

const isDisabled = ({ specimen }: { readonly specimen: Specimen | undefined }) => specimen?.["disabled"] === true

const getCurrentItem = ({
  interaction,
  specimen
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
}) => {
  const enabled = getItems({ interaction, specimen }).filter((item) => !item.disabled)
  const value = specimen["value"]
  const selected = Match.value(value).pipe(
    Match.when(Match.string, (v) => v),
    Match.when(Array.isArray, (values: ReadonlyArray<unknown>) => getText({ value: values[0] })),
    Match.orElse(() => undefined)
  )
  return enabled.find((item) => item.value === selected)?.value ?? enabled[0]?.value
}

const getSteppedItem = ({
  items,
  from,
  delta
}: {
  readonly items: ReadonlyArray<Item>
  readonly from: unknown
  readonly delta: number
}): string | undefined => {
  const enabled = items.filter((item) => !item.disabled)
  const at = enabled.findIndex((item) => item.value === from)
  const next = Match.value(at).pipe(
    Match.when(-1, () =>
      Match.value(delta > 0).pipe(
        Match.when(true, () => 0),
        Match.orElse(() => enabled.length - 1)
      )
    ),
    Match.orElse((i) => (i + delta + enabled.length) % Math.max(enabled.length, 1))
  )
  return enabled[next]?.value
}

const getFlipped = ({ key, specimen }: { readonly key: string; readonly specimen: Specimen }): Specimen => ({
  ...specimen,
  [key]: specimen[key] !== true,
  ...Match.value("indeterminate" in specimen && key === "checked").pipe(
    Match.when(true, () => ({ indeterminate: false })),
    Match.orElse(() => ({}))
  )
})

const getToggledValues = ({
  values,
  value
}: {
  readonly values: unknown
  readonly value: string
}): ReadonlyArray<string> => {
  const current = Match.value(values).pipe(
    Match.when(Array.isArray, (list: ReadonlyArray<unknown>) => list.filter((v): v is string => typeof v === "string")),
    Match.orElse((): ReadonlyArray<string> => [])
  )
  return Match.value(current.includes(value)).pipe(
    Match.when(true, () => current.filter((v) => v !== value)),
    Match.orElse(() => [...current, value])
  )
}

const getNumber = ({ value, fallback }: { readonly value: unknown; readonly fallback: number }) =>
  Match.value(value).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => fallback)
  )

const getSteppedRange = ({
  interaction,
  specimen,
  delta,
  wrap
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly delta: number
  readonly wrap: boolean
}): Specimen => {
  const min = getNumber({ value: specimen["min"], fallback: 0 })
  const max = getNumber({ value: specimen["max"], fallback: 100 })
  const value = getNumber({ value: specimen["value"], fallback: min })
  const next = value + delta * (interaction.step ?? 10)
  return {
    ...specimen,
    value: Match.value(wrap && value >= max && delta > 0).pipe(
      Match.when(true, () => min),
      Match.orElse(() => Num.clamp(next, { minimum: min, maximum: max }))
    )
  }
}

const isOpen = ({ interaction, specimen }: { readonly interaction: Interaction; readonly specimen: Specimen }) =>
  Match.value(interaction.key).pipe(
    Match.when(Predicate.isUndefined, () => true),
    Match.orElse((key) => specimen[key] === true)
  )

const getWithOpen = ({
  interaction,
  specimen,
  open
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly open: boolean
}): Specimen =>
  Match.value(interaction.key).pipe(
    Match.when(Predicate.isUndefined, () => specimen),
    Match.orElse((key) => ({ ...specimen, [key]: open }))
  )

const getOpenedList = ({
  interaction,
  specimen
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
}): Specimen => ({
  ...getWithOpen({ interaction, specimen, open: true }),
  highlighted: getText({ value: specimen["highlighted"] }) ?? getCurrentItem({ interaction, specimen })
})

const getChosenListItem = ({
  interaction,
  specimen,
  value
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly value: string
}): Specimen => ({
  ...getWithOpen({ interaction, specimen, open: false }),
  highlighted: value,
  ...Match.value("value" in specimen).pipe(
    Match.when(true, () => ({ value })),
    Match.orElse(() => ({}))
  )
})

const getPickedItem = ({ specimen, value }: { readonly specimen: Specimen; readonly value: string }): Specimen => ({
  ...specimen,
  value,
  focused: value
})

const getMultiItem = ({ specimen, value }: { readonly specimen: Specimen; readonly value: string }): Specimen => ({
  ...specimen,
  value: getToggledValues({ values: specimen["value"], value }),
  focused: value
})

const getPressed = ({
  state,
  index,
  specimen
}: {
  readonly state: PreviewState
  readonly index: number
  readonly specimen: Specimen
}): PreviewState => {
  const count = (state.presses[String(index)] ?? 0) + 1
  return {
    ...state,
    specimens: getReplaced({ specimens: state.specimens, index, specimen: { ...specimen, pressed: true } }),
    presses: { ...state.presses, [String(index)]: count },
    note: `Pressed “${getText({ value: specimen["label"] }) ?? "button"}” ${count}×`
  }
}

const getReplaced = ({
  specimens,
  index,
  specimen
}: {
  readonly specimens: ReadonlyArray<Specimen>
  readonly index: number
  readonly specimen: Specimen
}) =>
  specimens.map((current, i) =>
    Match.value(i === index).pipe(
      Match.when(true, () => specimen),
      Match.orElse(() => current)
    )
  )

const getWithSpecimen = ({
  state,
  index,
  specimen
}: {
  readonly state: PreviewState
  readonly index: number
  readonly specimen: Specimen
}): PreviewState => ({
  ...state,
  specimens: getReplaced({ specimens: state.specimens, index, specimen })
})

const getTypeKey = ({ interaction }: { readonly interaction: Interaction }) =>
  interaction.type ??
  Match.value(interaction.kind).pipe(
    Match.when("text", () => interaction.key ?? "value"),
    Match.orElse(() => undefined)
  )

export const getInitialPreviewState = ({ specimens }: GetInitialPreviewStateInput): PreviewState => {
  const focus = specimens.findIndex((specimen) => {
    const focused = specimen["focused"]
    return focused === true || typeof focused === "string"
  })
  return {
    specimens,
    focus: Match.value(focus).pipe(
      Match.when(-1, () => null),
      Match.orElse((i) => i)
    ),
    hidden: [],
    presses: {},
    note: null
  }
}

export const getCurrentPreviewState = ({ state, specimens }: GetCurrentPreviewStateInput): PreviewState =>
  Match.value(state !== null && state.specimens.length === specimens.length).pipe(
    Match.when(true, () => state!),
    Match.orElse(() => getInitialPreviewState({ specimens }))
  )

export const getPressedPreviewState = ({
  state,
  interaction,
  index,
  texts
}: GetPressedPreviewStateInput): PreviewState => {
  const specimen = state.specimens[index]
  const focused: PreviewState = {
    ...state,
    focus: Match.value(getFocusMode({ interaction })).pipe(
      Match.when("none", () => state.focus),
      Match.orElse(() => index)
    )
  }
  return Match.value({ hidden: state.hidden.includes(index), specimen }).pipe(
    Match.when({ hidden: true }, () => ({ ...state, hidden: state.hidden.filter((i) => i !== index) })),
    Match.when(
      ({ specimen: v }) => v === undefined,
      () => state
    ),
    Match.when(
      ({ specimen: s }) => isDisabled({ specimen: s }),
      () => state
    ),
    Match.orElse(({ specimen: s }) => {
      const current = s!
      const items = getItems({ interaction, specimen: current })
      const labels = [
        ...items.filter((item) => !item.disabled).map((item) => item.label),
        ...Match.value(interaction.parent).pipe(
          Match.when(Predicate.isUndefined, () => []),
          Match.orElse((key) => [getText({ value: current[key] })].filter((label) => label !== undefined))
        )
      ]
      const label = getLabel({ labels, texts })
      const item = items.find((entry) => entry.label === label && !entry.disabled)
      return Match.value(interaction.kind).pipe(
        Match.when("flip", () =>
          getWithSpecimen({
            state: focused,
            index,
            specimen: getFlipped({ key: interaction.key ?? "checked", specimen: current })
          })
        ),
        Match.when("press", () => getPressed({ state: focused, index, specimen: current })),
        Match.when("pick", () =>
          Match.value(item).pipe(
            Match.when(Predicate.isUndefined, () => focused),
            Match.orElse((found) =>
              getWithSpecimen({
                state: focused,
                index,
                specimen: getPickedItem({ specimen: current, value: found.value })
              })
            )
          )
        ),
        Match.when("multi", () =>
          Match.value({
            item,
            parent: label !== undefined && label === getText({ value: current[interaction.parent ?? ""] })
          }).pipe(
            Match.when({ parent: true }, () => {
              const all = items.filter((entry) => !entry.disabled).map((entry) => entry.value)
              const selected = Match.value(current["value"]).pipe(
                Match.when(Array.isArray, (values: ReadonlyArray<unknown>) => values),
                Match.orElse((): ReadonlyArray<unknown> => [])
              )
              return getWithSpecimen({
                state: focused,
                index,
                specimen: {
                  ...current,
                  value: Match.value(all.every((value) => selected.includes(value))).pipe(
                    Match.when(true, (): ReadonlyArray<string> => []),
                    Match.orElse(() => all)
                  )
                }
              })
            }),
            Match.when(
              ({ item: v }) => v === undefined,
              () => focused
            ),
            Match.orElse(({ item: found }) =>
              getWithSpecimen({
                state: focused,
                index,
                specimen: getMultiItem({ specimen: current, value: found!.value })
              })
            )
          )
        ),
        Match.when("list", () =>
          Match.value({ open: isOpen({ interaction, specimen: current }), item }).pipe(
            Match.when({ open: false }, () =>
              getWithSpecimen({ state: focused, index, specimen: getOpenedList({ interaction, specimen: current }) })
            ),
            Match.when(
              ({ item: v }) => v === undefined,
              () =>
                getWithSpecimen({
                  state: focused,
                  index,
                  specimen: getWithOpen({ interaction, specimen: current, open: false })
                })
            ),
            Match.orElse(({ item: found }) =>
              getWithSpecimen({
                state: focused,
                index,
                specimen: getChosenListItem({ interaction, specimen: current, value: found!.value })
              })
            )
          )
        ),
        Match.when("range", () =>
          getWithSpecimen({
            state: focused,
            index,
            specimen: Match.value((texts[0] ?? "").trim()).pipe(
              Match.when(
                (text: string) => text.includes("━"),
                () => getSteppedRange({ interaction, specimen: current, delta: -1, wrap: false })
              ),
              Match.when(
                (text: string) => text === "" || /^[─●◉]+$/u.test(text),
                () => getSteppedRange({ interaction, specimen: current, delta: 1, wrap: true })
              ),
              Match.orElse(() => current)
            )
          })
        ),
        Match.when("dismiss", () => {
          const closes = [
            ...labels,
            getText({ value: current["close"] }) ?? "Close",
            getText({ value: current["confirm"] }) ?? "Cancel",
            "Cancel"
          ]
          const hit =
            getLabel({ labels: closes, texts }) !== undefined ||
            closeGlyphs.some((glyph) => (texts[0] ?? "").trim() === glyph)
          return Match.value(hit).pipe(
            Match.when(true, () => ({ ...focused, hidden: [...state.hidden, index] })),
            Match.orElse(() => focused)
          )
        }),
        Match.orElse(() => focused)
      )
    })
  )
}

const getNextFocus = ({
  state,
  shift
}: {
  readonly state: PreviewState
  readonly shift: boolean
}): number | undefined => {
  const focusable = state.specimens
    .map((specimen, i) => ({ specimen, i }))
    .filter(({ specimen }) => !isDisabled({ specimen }))
    .map(({ i }) => i)
  const at = Match.value(state.focus).pipe(
    Match.when(null, () => -1),
    Match.orElse((focus) => focusable.indexOf(focus))
  )
  return Match.value({ none: at === -1, shift }).pipe(
    Match.when({ none: true, shift: false }, () => focusable[0]),
    Match.when({ none: true, shift: true }, () => focusable[focusable.length - 1]),
    Match.when({ shift: true }, () => focusable[at - 1]),
    Match.orElse(() => focusable[at + 1])
  )
}

const getTyped = ({ key, text }: { readonly key: string; readonly text: unknown }): string | undefined => {
  const current = getText({ value: text }) ?? ""
  return Match.value(key).pipe(
    Match.when("Backspace", () => current.slice(0, -1)),
    Match.when(
      (k: string) => [...k].length === 1,
      (k) => `${current}${k}`
    ),
    Match.orElse(() => undefined)
  )
}

const getKeyedItems = ({
  interaction,
  specimen,
  key
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly key: string
}): Specimen | undefined => {
  const items = getItems({ interaction, specimen })
  const focused = specimen["focused"]
  const from = Match.value(focused).pipe(
    Match.when(Match.string, (f) => f),
    Match.orElse(() => getCurrentItem({ interaction, specimen }))
  )
  const move = (delta: number) =>
    Match.value(getSteppedItem({ items, from, delta })).pipe(
      Match.when(Predicate.isUndefined, () => undefined),
      Match.orElse((value) =>
        Match.value(interaction.follow === true).pipe(
          Match.when(true, () => getPickedItem({ specimen, value })),
          Match.orElse(() => ({ ...specimen, focused: value }))
        )
      )
    )
  const activate = () =>
    Match.value(from).pipe(
      Match.when(Predicate.isUndefined, () => undefined),
      Match.orElse((value) =>
        Match.value(interaction.kind).pipe(
          Match.when("multi", () => getMultiItem({ specimen, value })),
          Match.orElse(() => getPickedItem({ specimen, value }))
        )
      )
    )
  return Match.value(key).pipe(
    Match.when("ArrowRight", () => move(1)),
    Match.when("ArrowDown", () => move(1)),
    Match.when("ArrowLeft", () => move(-1)),
    Match.when("ArrowUp", () => move(-1)),
    Match.when("Enter", activate),
    Match.when(" ", activate),
    Match.orElse(() => undefined)
  )
}

const getKeyedList = ({
  interaction,
  specimen,
  key
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly key: string
}): Specimen | undefined => {
  const open = isOpen({ interaction, specimen })
  const items = getItems({ interaction, specimen })
  const highlighted = getText({ value: specimen["highlighted"] })
  const move = (delta: number) =>
    Match.value(open).pipe(
      Match.when(false, () => getOpenedList({ interaction, specimen })),
      Match.orElse(() => ({ ...specimen, highlighted: getSteppedItem({ items, from: highlighted, delta }) }))
    )
  const choose = () =>
    Match.value({ open, highlighted }).pipe(
      Match.when({ open: false }, () => getOpenedList({ interaction, specimen })),
      Match.when(
        ({ highlighted: v }) => v === undefined,
        () => getWithOpen({ interaction, specimen, open: false })
      ),
      Match.orElse(() => getChosenListItem({ interaction, specimen, value: highlighted! }))
    )
  return Match.value(key).pipe(
    Match.when("ArrowDown", () => move(1)),
    Match.when("ArrowUp", () => move(-1)),
    Match.when("Enter", choose),
    Match.when(() => key === " " && interaction.type === undefined, choose),
    Match.when(
      () => key === "Escape" && interaction.key !== undefined && open,
      () => getWithOpen({ interaction, specimen, open: false })
    ),
    Match.orElse(() => undefined)
  )
}

const getKeyedRange = ({
  interaction,
  specimen,
  key
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly key: string
}): Specimen | undefined =>
  Match.value(key).pipe(
    Match.when("ArrowRight", () => getSteppedRange({ interaction, specimen, delta: 1, wrap: false })),
    Match.when("ArrowUp", () => getSteppedRange({ interaction, specimen, delta: 1, wrap: false })),
    Match.when("ArrowLeft", () => getSteppedRange({ interaction, specimen, delta: -1, wrap: false })),
    Match.when("ArrowDown", () => getSteppedRange({ interaction, specimen, delta: -1, wrap: false })),
    Match.when("Home", () => ({ ...specimen, value: getNumber({ value: specimen["min"], fallback: 0 }) })),
    Match.when("End", () => ({ ...specimen, value: getNumber({ value: specimen["max"], fallback: 100 }) })),
    Match.orElse(() => undefined)
  )

const getKeyedTyped = ({
  interaction,
  specimen,
  key
}: {
  readonly interaction: Interaction
  readonly specimen: Specimen
  readonly key: string
}): Specimen | undefined =>
  Match.value(getTypeKey({ interaction })).pipe(
    Match.when(Predicate.isUndefined, () => undefined),
    Match.orElse((field) =>
      Match.value(getTyped({ key, text: specimen[field] })).pipe(
        Match.when(Predicate.isUndefined, () => undefined),
        Match.orElse((text) => {
          const edited = { ...specimen, [field]: text }
          return Match.value(interaction.kind).pipe(
            Match.when("list", () => getWithOpen({ interaction, specimen: edited, open: true })),
            Match.orElse(() => edited)
          )
        })
      )
    )
  )

export const getKeyedPreviewState = ({
  state,
  interaction,
  key,
  shift
}: GetKeyedPreviewStateInput): PreviewState | undefined => {
  const focus = state.focus
  const specimen = Match.value(focus).pipe(
    Match.when(null, () => undefined),
    Match.orElse((i) => state.specimens[i])
  )
  return Match.value({ key, focus, specimen }).pipe(
    Match.when({ key: "Tab" }, () =>
      Match.value(getNextFocus({ state, shift })).pipe(
        Match.when(Predicate.isUndefined, () => undefined),
        Match.orElse((next) => ({ ...state, focus: next }))
      )
    ),
    Match.when(
      ({ focus: v }) => v === null,
      () => undefined
    ),
    Match.when(
      ({ specimen: v }) => v === undefined,
      () => undefined
    ),
    Match.when(
      () => state.hidden.includes(focus!),
      () =>
        Match.value(key === "Enter" || key === " ").pipe(
          Match.when(true, () => ({ ...state, hidden: state.hidden.filter((i) => i !== focus) })),
          Match.orElse(() => undefined)
        )
    ),
    Match.when(
      ({ specimen: s }) => isDisabled({ specimen: s }),
      () => undefined
    ),
    Match.orElse(({ specimen: s }) => {
      const current = s!
      const index = focus!
      const activate = key === "Enter" || key === " "
      const edit = (next: Specimen | undefined) =>
        Match.value(next).pipe(
          Match.when(Predicate.isUndefined, () => undefined),
          Match.orElse((value) => getWithSpecimen({ state, index, specimen: value }))
        )
      return Match.value(interaction.kind).pipe(
        Match.when("flip", () =>
          Match.value(activate).pipe(
            Match.when(true, () => edit(getFlipped({ key: interaction.key ?? "checked", specimen: current }))),
            Match.orElse(() => undefined)
          )
        ),
        Match.when("press", () =>
          Match.value(activate).pipe(
            Match.when(true, () => getPressed({ state, index, specimen: current })),
            Match.orElse(() => undefined)
          )
        ),
        Match.when("pick", () => edit(getKeyedItems({ interaction, specimen: current, key }))),
        Match.when("multi", () => edit(getKeyedItems({ interaction, specimen: current, key }))),
        Match.when("list", () =>
          edit(
            getKeyedTyped({ interaction, specimen: current, key }) ??
              getKeyedList({ interaction, specimen: current, key })
          )
        ),
        Match.when("range", () => edit(getKeyedRange({ interaction, specimen: current, key }))),
        Match.when("text", () => edit(getKeyedTyped({ interaction, specimen: current, key }))),
        Match.when("dismiss", () =>
          Match.value(key === "Escape" || key === "Enter").pipe(
            Match.when(true, () => ({ ...state, hidden: [...state.hidden, index] })),
            Match.orElse(() => undefined)
          )
        ),
        Match.exhaustive
      )
    })
  )
}

export const getReleasedPreviewState = ({ state, index }: GetReleasedPreviewStateInput): PreviewState =>
  Match.value(state.specimens[index]).pipe(
    Match.when(Predicate.isUndefined, () => state),
    Match.orElse((specimen) => getWithSpecimen({ state, index, specimen: { ...specimen, pressed: false } }))
  )

export const getShownSpecimens = ({ state, interaction }: GetShownSpecimensInput): ReadonlyArray<Specimen> =>
  state.specimens.map((specimen, i) =>
    Match.value({ mode: getFocusMode({ interaction }), focused: i === state.focus }).pipe(
      Match.when({ mode: "none" }, () => specimen),
      Match.when({ mode: "self" }, ({ focused }) => ({ ...specimen, focused })),
      Match.when({ focused: true }, () => ({
        ...specimen,
        focused: getText({ value: specimen["focused"] }) ?? getCurrentItem({ interaction, specimen })
      })),
      Match.orElse(() => ({ ...specimen, focused: undefined }))
    )
  )
