import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import * as Tui from "@weft/engine-tui/tui"
import { Array, Match } from "effect"
import { Fragment } from "react"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { FileDropTuiRecipe } from "./file-drop.component.recipe.tui.ts"

export const FileDropReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly label: string
  readonly trigger?: string | undefined
  readonly hint?: string | undefined
  readonly over?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly focused?: boolean | undefined
  readonly files?: ReadonlyArray<{ readonly name: string; readonly size?: string | undefined }> | undefined
}) => {
  const disabled = options.disabled === true
  const { root, label, trigger, hint } = getTuiStyles({
    recipe: FileDropTuiRecipe,
    ...look,
    states: { over: options.over === true, disabled, focusVisible: options.focused === true }
  })
  const dim = root.text.attributes ?? 0
  const tint = (text: { readonly fg?: string; readonly attributes?: number }) => ({
    ...text,
    attributes: (text.attributes ?? 0) | dim
  })
  const action = options.trigger ?? "Choose files"
  const note = options.hint ?? "or drop them here"
  const padX = root.box.paddingLeft ?? 0
  const padY = root.box.paddingTop ?? 0
  const left = trigger.box.paddingLeft ?? 0
  const right = trigger.box.paddingRight ?? 0
  const button = action.length + left + right
  const width = Math.max(options.label.length, note.length, button, 30) + padX * 2
  const fill = root.box.backgroundColor ?? "transparent"
  const frame = { fg: root.box.borderColor ?? "", attributes: dim }
  const edge = { fg: trigger.box.backgroundColor ?? "transparent", attributes: dim }
  const blank = Array.makeBy(padY, () => <TuiText> </TuiText>)
  const body = [
    ...blank,
    <TuiText style={tint(hint.text)}>↑</TuiText>,
    <TuiText style={tint(label.text)}>{options.label}</TuiText>,
    <TuiText style={edge}>{Tui.HalfBlock.top.repeat(button)}</TuiText>,
    <TuiBox
      style={{ backgroundColor: trigger.box.backgroundColor ?? "transparent", paddingLeft: left, paddingRight: right }}
    >
      <TuiText style={tint(trigger.text)}>{action}</TuiText>
    </TuiBox>,
    <TuiText style={edge}>{Tui.HalfBlock.bottom.repeat(button)}</TuiText>,
    <TuiText style={tint(hint.text)}>{note}</TuiText>,
    ...blank
  ]
  const side = (
    <TuiBox style={{ flexDirection: "column", flexShrink: 0 }}>
      {body.map((_, index) => (
        <TuiText key={index} style={frame}>
          ╎
        </TuiText>
      ))}
    </TuiBox>
  )
  const zone = (
    <TuiBox style={{ flexDirection: "column" }}>
      <TuiText style={frame}>{`╭${"╌".repeat(width)}╮`}</TuiText>
      <TuiBox style={{ flexDirection: "row" }}>
        {side}
        <TuiBox style={{ flexDirection: "column", alignItems: "center", width, backgroundColor: fill }}>
          {body.map((node, index) => (
            <Fragment key={index}>{node}</Fragment>
          ))}
        </TuiBox>
        {side}
      </TuiBox>
      <TuiText style={frame}>{`╰${"╌".repeat(width)}╯`}</TuiText>
    </TuiBox>
  )
  const files = options.files ?? []
  return (
    <TuiBox style={{ flexDirection: "column", gap: 1 }}>
      {zone}
      {Match.value(Array.isReadonlyArrayNonEmpty(files)).pipe(
        Match.when(true, () => (
          <TuiBox style={{ flexDirection: "column", width: width + 2 }}>
            {files.map((file, index) => (
              <TuiBox key={index} style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <TuiBox style={{ flexDirection: "row", gap: 1 }}>
                  <TuiText style={tint(hint.text)}>▪</TuiText>
                  <TuiText style={tint(trigger.text)}>{file.name}</TuiText>
                </TuiBox>
                <TuiText style={tint(hint.text)}>{file.size ?? ""}</TuiText>
              </TuiBox>
            ))}
          </TuiBox>
        )),
        Match.orElse(() => null)
      )}
    </TuiBox>
  )
}
