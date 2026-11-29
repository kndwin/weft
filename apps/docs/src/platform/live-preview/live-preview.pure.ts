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

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null

const textOf = (value: unknown): string | undefined =>
  Match.value(value).pipe(
    Match.when(Match.string, (text) => text),
    Match.when(Match.number, (n) => String(n)),
    Match.orElse(() => undefined)
  )

const focusModeOf = (interaction: Interaction) =>
  interaction.focus ??
  Match.value(interaction.kind).pipe(
    Match.when("pick", () => "item" as const),
    Match.when("multi", () => "item" as const),
    Match.when("dismiss", () => "none" as const),
    Match.orElse(() => "self" as const)
  )

const itemsOf = (interaction: Interaction, specimen: Specimen): ReadonlyArray<Item> => {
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
      entries.filter(isRecord).flatMap((entry): ReadonlyArray<Item> => {
        const label = textOf(entry[labelKey])
        return Match.value(label).pipe(
          Match.when(Predicate.isUndefined, () => []),
          Match.orElse((found) => [
            { value: textOf(entry["value"]) ?? found, label: found, disabled: entry["disabled"] === true }
          ])
        )
      })
    ),
    Match.orElse(() => [])
  )
}

const isWordChar = (char: string | undefined) => char !== undefined && /[\p{L}\p{N}]/u.test(char)

const containsWord = (text: string, word: string): boolean => {
  const search = (from: number): boolean => {
    const at = text.indexOf(word, from)
    return Match.value(at).pipe(
      Match.when(-1, () => false),
      Match.orElse(() => (!isWordChar(text[at - 1]) && !isWordChar(text[at + word.length])) || search(at + 1))
    )
  }
  return word.length > 0 && search(0)
}

const findLabel = (labels: ReadonlyArray<string>, texts: ReadonlyArray<string>): string | undefined =>
  Match.value(texts[0]).pipe(
    Match.when(Predicate.isUndefined, () => undefined),
    Match.orElse((text) => {
      const found = [...new Set(labels.filter((label) => containsWord(text, label)))]
      return Match.value(found.length).pipe(
        Match.when(0, () => findLabel(labels, texts.slice(1))),
        Match.when(1, () => found[0]),
        Match.orElse(() => undefined)
      )
    })
  )

const isDisabled = (specimen: Specimen | undefined) => specimen?.["disabled"] === true

const currentItem = (interaction: Interaction, specimen: Specimen) => {
  const enabled = itemsOf(interaction, specimen).filter((item) => !item.disabled)
  const value = specimen["value"]
  const selected = Match.value(value).pipe(
    Match.when(Match.string, (v) => v),
    Match.when(Array.isArray, (values: ReadonlyArray<unknown>) => textOf(values[0])),
    Match.orElse(() => undefined)
  )
  return enabled.find((item) => item.value === selected)?.value ?? enabled[0]?.value
}

const stepItem = (items: ReadonlyArray<Item>, from: unknown, delta: number): string | undefined => {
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

const flip = (key: string, specimen: Specimen): Specimen => ({
  ...specimen,
  [key]: specimen[key] !== true,
  ...Match.value("indeterminate" in specimen && key === "checked").pipe(
    Match.when(true, () => ({ indeterminate: false })),
    Match.orElse(() => ({}))
  )
})

const toggleValue = (values: unknown, value: string): ReadonlyArray<string> => {
  const current = Match.value(values).pipe(
    Match.when(Array.isArray, (list: ReadonlyArray<unknown>) => list.filter((v): v is string => typeof v === "string")),
    Match.orElse((): ReadonlyArray<string> => [])
  )
  return Match.value(current.includes(value)).pipe(
    Match.when(true, () => current.filter((v) => v !== value)),
    Match.orElse(() => [...current, value])
  )
}

const numberOf = (value: unknown, fallback: number) =>
  Match.value(value).pipe(
    Match.when(Match.number, (n) => n),
    Match.orElse(() => fallback)
  )

const stepRange = (interaction: Interaction, specimen: Specimen, delta: number, wrap: boolean): Specimen => {
  const min = numberOf(specimen["min"], 0)
  const max = numberOf(specimen["max"], 100)
  const value = numberOf(specimen["value"], min)
  const next = value + delta * (interaction.step ?? 10)
  return {
    ...specimen,
    value: Match.value(wrap && value >= max && delta > 0).pipe(
      Match.when(true, () => min),
      Match.orElse(() => Num.clamp(next, { minimum: min, maximum: max }))
    )
  }
}

const isOpen = (interaction: Interaction, specimen: Specimen) =>
  Match.value(interaction.key).pipe(
    Match.when(Predicate.isUndefined, () => true),
    Match.orElse((key) => specimen[key] === true)
  )

const withOpen = (interaction: Interaction, specimen: Specimen, open: boolean): Specimen =>
  Match.value(interaction.key).pipe(
    Match.when(Predicate.isUndefined, () => specimen),
    Match.orElse((key) => ({ ...specimen, [key]: open }))
  )

const openList = (interaction: Interaction, specimen: Specimen): Specimen => ({
  ...withOpen(interaction, specimen, true),
  highlighted: textOf(specimen["highlighted"]) ?? currentItem(interaction, specimen)
})

const chooseListItem = (interaction: Interaction, specimen: Specimen, value: string): Specimen => ({
  ...withOpen(interaction, specimen, false),
  highlighted: value,
  ...Match.value("value" in specimen).pipe(
    Match.when(true, () => ({ value })),
    Match.orElse(() => ({}))
  )
})

const pickItem = (specimen: Specimen, value: string): Specimen => ({ ...specimen, value, focused: value })

const multiItem = (specimen: Specimen, value: string): Specimen => ({
  ...specimen,
  value: toggleValue(specimen["value"], value),
  focused: value
})

const press = (state: PreviewState, index: number, specimen: Specimen): PreviewState => {
  const count = (state.presses[String(index)] ?? 0) + 1
  return {
    ...state,
    specimens: replace(state.specimens, index, { ...specimen, pressed: true }),
    presses: { ...state.presses, [String(index)]: count },
    note: `Pressed “${textOf(specimen["label"]) ?? "button"}” ${count}×`
  }
}

const replace = (specimens: ReadonlyArray<Specimen>, index: number, specimen: Specimen) =>
  specimens.map((current, i) =>
    Match.value(i === index).pipe(
      Match.when(true, () => specimen),
      Match.orElse(() => current)
    )
  )

const withSpecimen = (state: PreviewState, index: number, specimen: Specimen): PreviewState => ({
  ...state,
  specimens: replace(state.specimens, index, specimen)
})

const typeKeyOf = (interaction: Interaction) =>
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
    focus: Match.value(focusModeOf(interaction)).pipe(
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
      ({ specimen: s }) => isDisabled(s),
      () => state
    ),
    Match.orElse(({ specimen: s }) => {
      const current = s!
      const items = itemsOf(interaction, current)
      const labels = [
        ...items.filter((item) => !item.disabled).map((item) => item.label),
        ...Match.value(interaction.parent).pipe(
          Match.when(Predicate.isUndefined, () => []),
          Match.orElse((key) => [textOf(current[key])].filter((label) => label !== undefined))
        )
      ]
      const label = findLabel(labels, texts)
      const item = items.find((entry) => entry.label === label && !entry.disabled)
      return Match.value(interaction.kind).pipe(
        Match.when("flip", () => withSpecimen(focused, index, flip(interaction.key ?? "checked", current))),
        Match.when("press", () => press(focused, index, current)),
        Match.when("pick", () =>
          Match.value(item).pipe(
            Match.when(Predicate.isUndefined, () => focused),
            Match.orElse((found) => withSpecimen(focused, index, pickItem(current, found.value)))
          )
        ),
        Match.when("multi", () =>
          Match.value({
            item,
            parent: label !== undefined && label === textOf(current[interaction.parent ?? ""])
          }).pipe(
            Match.when({ parent: true }, () => {
              const all = items.filter((entry) => !entry.disabled).map((entry) => entry.value)
              const selected = Match.value(current["value"]).pipe(
                Match.when(Array.isArray, (values: ReadonlyArray<unknown>) => values),
                Match.orElse((): ReadonlyArray<unknown> => [])
              )
              return withSpecimen(focused, index, {
                ...current,
                value: Match.value(all.every((value) => selected.includes(value))).pipe(
                  Match.when(true, (): ReadonlyArray<string> => []),
                  Match.orElse(() => all)
                )
              })
            }),
            Match.when(
              ({ item: v }) => v === undefined,
              () => focused
            ),
            Match.orElse(({ item: found }) => withSpecimen(focused, index, multiItem(current, found!.value)))
          )
        ),
        Match.when("list", () =>
          Match.value({ open: isOpen(interaction, current), item }).pipe(
            Match.when({ open: false }, () => withSpecimen(focused, index, openList(interaction, current))),
            Match.when(
              ({ item: v }) => v === undefined,
              () => withSpecimen(focused, index, withOpen(interaction, current, false))
            ),
            Match.orElse(({ item: found }) =>
              withSpecimen(focused, index, chooseListItem(interaction, current, found!.value))
            )
          )
        ),
        Match.when("range", () =>
          withSpecimen(
            focused,
            index,
            Match.value((texts[0] ?? "").trim()).pipe(
              Match.when(
                (text: string) => text.includes("━"),
                () => stepRange(interaction, current, -1, false)
              ),
              Match.when(
                (text: string) => text === "" || /^[─●◉]+$/u.test(text),
                () => stepRange(interaction, current, 1, true)
              ),
              Match.orElse(() => current)
            )
          )
        ),
        Match.when("dismiss", () => {
          const closes = [
            ...labels,
            textOf(current["close"]) ?? "Close",
            textOf(current["confirm"]) ?? "Cancel",
            "Cancel"
          ]
          const hit =
            findLabel(closes, texts) !== undefined || closeGlyphs.some((glyph) => (texts[0] ?? "").trim() === glyph)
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

const nextFocus = (state: PreviewState, shift: boolean): number | undefined => {
  const focusable = state.specimens
    .map((specimen, i) => ({ specimen, i }))
    .filter(({ specimen }) => !isDisabled(specimen))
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

const typed = (key: string, text: unknown): string | undefined => {
  const current = textOf(text) ?? ""
  return Match.value(key).pipe(
    Match.when("Backspace", () => current.slice(0, -1)),
    Match.when(
      (k: string) => [...k].length === 1,
      (k) => `${current}${k}`
    ),
    Match.orElse(() => undefined)
  )
}

const keyItems = (interaction: Interaction, specimen: Specimen, key: string): Specimen | undefined => {
  const items = itemsOf(interaction, specimen)
  const focused = specimen["focused"]
  const from = Match.value(focused).pipe(
    Match.when(Match.string, (f) => f),
    Match.orElse(() => currentItem(interaction, specimen))
  )
  const move = (delta: number) =>
    Match.value(stepItem(items, from, delta)).pipe(
      Match.when(Predicate.isUndefined, () => undefined),
      Match.orElse((value) =>
        Match.value(interaction.follow === true).pipe(
          Match.when(true, () => pickItem(specimen, value)),
          Match.orElse(() => ({ ...specimen, focused: value }))
        )
      )
    )
  const activate = () =>
    Match.value(from).pipe(
      Match.when(Predicate.isUndefined, () => undefined),
      Match.orElse((value) =>
        Match.value(interaction.kind).pipe(
          Match.when("multi", () => multiItem(specimen, value)),
          Match.orElse(() => pickItem(specimen, value))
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

const keyList = (interaction: Interaction, specimen: Specimen, key: string): Specimen | undefined => {
  const open = isOpen(interaction, specimen)
  const items = itemsOf(interaction, specimen)
  const highlighted = textOf(specimen["highlighted"])
  const move = (delta: number) =>
    Match.value(open).pipe(
      Match.when(false, () => openList(interaction, specimen)),
      Match.orElse(() => ({ ...specimen, highlighted: stepItem(items, highlighted, delta) }))
    )
  const choose = () =>
    Match.value({ open, highlighted }).pipe(
      Match.when({ open: false }, () => openList(interaction, specimen)),
      Match.when(
        ({ highlighted: v }) => v === undefined,
        () => withOpen(interaction, specimen, false)
      ),
      Match.orElse(() => chooseListItem(interaction, specimen, highlighted!))
    )
  return Match.value(key).pipe(
    Match.when("ArrowDown", () => move(1)),
    Match.when("ArrowUp", () => move(-1)),
    Match.when("Enter", choose),
    Match.when(() => key === " " && interaction.type === undefined, choose),
    Match.when(
      () => key === "Escape" && interaction.key !== undefined && open,
      () => withOpen(interaction, specimen, false)
    ),
    Match.orElse(() => undefined)
  )
}

const keyRange = (interaction: Interaction, specimen: Specimen, key: string): Specimen | undefined =>
  Match.value(key).pipe(
    Match.when("ArrowRight", () => stepRange(interaction, specimen, 1, false)),
    Match.when("ArrowUp", () => stepRange(interaction, specimen, 1, false)),
    Match.when("ArrowLeft", () => stepRange(interaction, specimen, -1, false)),
    Match.when("ArrowDown", () => stepRange(interaction, specimen, -1, false)),
    Match.when("Home", () => ({ ...specimen, value: numberOf(specimen["min"], 0) })),
    Match.when("End", () => ({ ...specimen, value: numberOf(specimen["max"], 100) })),
    Match.orElse(() => undefined)
  )

const keyTyped = (interaction: Interaction, specimen: Specimen, key: string): Specimen | undefined =>
  Match.value(typeKeyOf(interaction)).pipe(
    Match.when(Predicate.isUndefined, () => undefined),
    Match.orElse((field) =>
      Match.value(typed(key, specimen[field])).pipe(
        Match.when(Predicate.isUndefined, () => undefined),
        Match.orElse((text) => {
          const edited = { ...specimen, [field]: text }
          return Match.value(interaction.kind).pipe(
            Match.when("list", () => withOpen(interaction, edited, true)),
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
      Match.value(nextFocus(state, shift)).pipe(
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
      ({ specimen: s }) => isDisabled(s),
      () => undefined
    ),
    Match.orElse(({ specimen: s }) => {
      const current = s!
      const index = focus!
      const activate = key === "Enter" || key === " "
      const edit = (next: Specimen | undefined) =>
        Match.value(next).pipe(
          Match.when(Predicate.isUndefined, () => undefined),
          Match.orElse((value) => withSpecimen(state, index, value))
        )
      return Match.value(interaction.kind).pipe(
        Match.when("flip", () =>
          Match.value(activate).pipe(
            Match.when(true, () => edit(flip(interaction.key ?? "checked", current))),
            Match.orElse(() => undefined)
          )
        ),
        Match.when("press", () =>
          Match.value(activate).pipe(
            Match.when(true, () => press(state, index, current)),
            Match.orElse(() => undefined)
          )
        ),
        Match.when("pick", () => edit(keyItems(interaction, current, key))),
        Match.when("multi", () => edit(keyItems(interaction, current, key))),
        Match.when("list", () => edit(keyTyped(interaction, current, key) ?? keyList(interaction, current, key))),
        Match.when("range", () => edit(keyRange(interaction, current, key))),
        Match.when("text", () => edit(keyTyped(interaction, current, key))),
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
    Match.orElse((specimen) => withSpecimen(state, index, { ...specimen, pressed: false }))
  )

export const getShownSpecimens = ({ state, interaction }: GetShownSpecimensInput): ReadonlyArray<Specimen> =>
  state.specimens.map((specimen, i) =>
    Match.value({ mode: focusModeOf(interaction), focused: i === state.focus }).pipe(
      Match.when({ mode: "none" }, () => specimen),
      Match.when({ mode: "self" }, ({ focused }) => ({ ...specimen, focused })),
      Match.when({ focused: true }, () => ({
        ...specimen,
        focused: textOf(specimen["focused"]) ?? currentItem(interaction, specimen)
      })),
      Match.orElse(() => ({ ...specimen, focused: undefined }))
    )
  )
