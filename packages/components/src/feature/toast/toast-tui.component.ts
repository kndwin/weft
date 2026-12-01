import type { OpenTui } from "@effect/ui-opentui"
import { getTuiStyles } from "@weft/engine-tui/styles"
import type { Look } from "@weft/engine-tui/styles-schema"
import { Match } from "effect"
import { ToastTuiRecipe } from "./toast.component.recipe.tui.ts"

export const ToastTui = <Msg>(
  h: OpenTui.H<Msg>,
  look: Look,
  options: {
    readonly toasts: ReadonlyArray<{
      readonly title?: string | undefined
      readonly description?: string | undefined
      readonly type?: "success" | "error" | undefined
    }>
  }
) => {
  const { viewport } = getTuiStyles({ recipe: ToastTuiRecipe, ...look })
  return h.box.style({ ...viewport.box, flexDirection: "column" }).children(
    ...options.toasts.map(({ title, description, type }) => {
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
      return h.box.style({ ...root.box, flexDirection: "column" }).children(
        h.box
          .style({ flexDirection: "row", justifyContent: "space-between" })
          .children(
            h.text.style({ ...root.text, ...heading.text }).children(`${glyph} ${title ?? ""}`),
            h.text.style({ ...root.text, ...body.text }).children("✕")
          ),
        ...Match.value(description).pipe(
          Match.when(undefined, () => []),
          Match.orElse((text) => [h.text.style({ ...root.text, ...body.text }).children(`  ${text}`)])
        )
      )
    })
  )
}
