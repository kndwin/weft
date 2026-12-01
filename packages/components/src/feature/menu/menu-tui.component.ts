import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { ButtonTui } from "../../platform/button/button-tui.component.ts"
import { MenuTuiRecipe } from "./menu.component.recipe.tui.ts"

export const MenuPopupTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly shortcut?: string | undefined
          readonly disabled?: boolean | undefined
          readonly danger?: boolean | undefined
        }
      | "separator"
    >
    readonly highlighted?: string | undefined
  }
) => {
  const { popup, separator, dangerItem } = getTuiStyles({ recipe: MenuTuiRecipe, ...look })
  const muted = getTuiStyles({ recipe: MenuTuiRecipe, ...look, states: { disabled: true } }).item
  const getItem = (highlighted: boolean, disabled: boolean) =>
    getTuiStyles({ recipe: MenuTuiRecipe, ...look, states: { highlighted, disabled } }).item
  const rest = getItem(false, false)
  const inset = (rest.box.paddingLeft ?? 0) + (rest.box.paddingRight ?? 0)
  const entries = Array.filter(options.items, (entry) => entry !== "separator")
  const widest = Array.reduce(entries, 0, (width, { label, shortcut }) =>
    Math.max(
      width,
      label.length +
        2 +
        inset +
        Match.value(shortcut).pipe(
          Match.when(undefined, () => 0),
          Match.orElse((keys) => keys.length + 2)
        )
    )
  )
  const inner = Math.max(widest, Number(popup.box.minWidth ?? 0) - 2)
  return h.box.style({ ...popup.box, flexDirection: "column", width: inner + 2 }).children(
    ...options.items.map((entry) =>
      Match.value(entry).pipe(
        Match.when("separator", () =>
          h.box
            .style({ marginTop: separator.box.marginTop, marginBottom: separator.box.marginBottom })
            .children(h.text.style({ fg: separator.box.backgroundColor }).children("─".repeat(inner)))
        ),
        Match.orElse(({ value, label, shortcut, disabled, danger }) => {
          const highlighted = options.highlighted === value
          const item = getItem(highlighted, disabled === true)
          const fg =
            item.text.fg ??
            Match.value(danger).pipe(
              Match.when(true, () => dangerItem.text.fg),
              Match.orElse(() => undefined)
            ) ??
            popup.text.fg
          const marker = Match.value(highlighted).pipe(
            Match.when(true, () => "▸ "),
            Match.orElse(() => "  ")
          )
          return h.box
            .style({ ...item.box, flexDirection: "row", justifyContent: "space-between", width: inner })
            .children(
              h.text.style({ ...item.text, fg }).children(`${marker}${label}`),
              h.text
                .style({ fg, attributes: (item.text.attributes ?? 0) | (muted.text.attributes ?? 0) })
                .children(shortcut ?? "")
            )
        })
      )
    )
  )
}

export const MenuTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly trigger: string
    readonly open?: boolean | undefined
    readonly items: ReadonlyArray<
      | {
          readonly value: string
          readonly label: string
          readonly shortcut?: string | undefined
          readonly disabled?: boolean | undefined
          readonly danger?: boolean | undefined
        }
      | "separator"
    >
    readonly highlighted?: string | undefined
  }
) => {
  const { positioner } = getTuiStyles({ recipe: MenuTuiRecipe, ...look })
  const open = options.open !== false
  return h.box.style({ flexDirection: "column", alignItems: "flex-start" }).children(
    ButtonTui(h, look, { tone: "neutral", label: `${options.trigger} ▾` }),
    ...Match.value(open).pipe(
      Match.when(true, () => [
        h.box
          .style({ ...positioner.box, flexDirection: "column" })
          .children(MenuPopupTui(h, look, { items: options.items, highlighted: options.highlighted }))
      ]),
      Match.orElse(() => [])
    )
  )
}
