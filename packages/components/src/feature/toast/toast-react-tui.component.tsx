import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { TuiBox, TuiText } from "../../platform/opentui-react/opentui-react.component.tsx"
import { ToastTuiRecipe } from "./toast.component.recipe.tui.ts"

export const ToastReactTui = ({
  look,
  ...options
}: {
  readonly look: Look
  readonly toasts: ReadonlyArray<{
    readonly title?: string | undefined
    readonly description?: string | undefined
    readonly type?: "success" | "error" | undefined
  }>
}) => {
  const { viewport } = getTuiStyles({ recipe: ToastTuiRecipe, ...look })
  return (
    <TuiBox style={{ ...viewport.box, flexDirection: "column" }}>
      {options.toasts.map(({ title, description, type }, index) => {
        const {
          root,
          title: heading,
          description: body
        } = getTuiStyles({
          recipe: ToastTuiRecipe,
          ...look,
          states: { success: type === "success", error: type === "error" }
        })
        const glyph = Match.value(type).pipe(
          Match.when("success", () => "✓"),
          Match.when("error", () => "✗"),
          Match.orElse(() => "•")
        )
        return (
          <TuiBox key={index} style={{ ...root.box, flexDirection: "column" }}>
            <TuiBox style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TuiText style={{ ...root.text, ...heading.text }}>{`${glyph} ${title ?? ""}`}</TuiText>
              <TuiText style={{ ...root.text, ...body.text }}>✕</TuiText>
            </TuiBox>
            {Match.value(description).pipe(
              Match.when(undefined, () => null),
              Match.orElse((text) => <TuiText style={{ ...root.text, ...body.text }}>{`  ${text}`}</TuiText>)
            )}
          </TuiBox>
        )
      })}
    </TuiBox>
  )
}
