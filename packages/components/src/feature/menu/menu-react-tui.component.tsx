import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Array, Match } from "effect"
import { ButtonReactTui } from "../../platform/button/button-react-tui.component.tsx"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { MenuTuiRecipe } from "./menu.component.recipe.tui.ts"

export const MenuPopupReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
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
}) => {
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
  return (
    <TuiBox style={{ ...popup.box, flexDirection: "column", width: inner + 2 }}>
      {options.items.map((entry, index) =>
        Match.value(entry).pipe(
          Match.when("separator", () => (
            <TuiBox
              key={index}
              style={{ marginTop: separator.box.marginTop, marginBottom: separator.box.marginBottom }}
            >
              <TuiText style={{ fg: separator.box.backgroundColor }}>{"─".repeat(inner)}</TuiText>
            </TuiBox>
          )),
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
            return (
              <TuiBox
                key={index}
                style={{ ...item.box, flexDirection: "row", justifyContent: "space-between", width: inner }}
              >
                <TuiText style={{ ...item.text, fg }}>{`${marker}${label}`}</TuiText>
                <TuiText style={{ fg, attributes: (item.text.attributes ?? 0) | (muted.text.attributes ?? 0) }}>
                  {shortcut ?? ""}
                </TuiText>
              </TuiBox>
            )
          })
        )
      )}
    </TuiBox>
  )
}

export const MenuReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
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
}) => {
  const { positioner } = getTuiStyles({ recipe: MenuTuiRecipe, ...look })
  const open = options.open !== false
  return (
    <TuiBox style={{ flexDirection: "column", alignItems: "flex-start" }}>
      <ButtonReactTui look={look} tone="neutral" label={`${options.trigger} ▾`} />
      {Match.value(open).pipe(
        Match.when(true, () => (
          <TuiBox style={{ ...positioner.box, flexDirection: "column" }}>
            <MenuPopupReactTui look={look} items={options.items} highlighted={options.highlighted} />
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
