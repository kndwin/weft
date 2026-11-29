import type * as Recipe from "@weft/design-system/Recipe"
import { getRecipeClasses } from "@weft/engine-html-css/Classes"
import type { Html } from "@effect/ui/html"
import type { Input } from "@effect/ui/View"
import { Match } from "effect"
import { DeviceFrameWebRecipe } from "./device-frame.component.recipe.web.ts"

export type DeviceFrameProps = Recipe.Props<typeof DeviceFrameWebRecipe>

export const DeviceFrame = <Msg>(
  h: Html.H<Msg>,
  options: DeviceFrameProps & {
    readonly label: string
    readonly caption?: string | undefined
    readonly address?: string | undefined
    readonly children: ReadonlyArray<Input<Msg, never>>
  }
) => {
  const classes = getRecipeClasses({ recipe: DeviceFrameWebRecipe, props: options })
  const time = Match.value(options.device).pipe(
    Match.when("android", () => "12:30"),
    Match.orElse(() => "9:41")
  )
  return h.figure.class(classes.root).children(
    h.div
      .class(classes.frame)
      .attr("role", "group")
      .attr("aria-label", options.label)
      .children(
        h.div
          .class(classes.chrome)
          .attr("aria-hidden", "true")
          .children(
            h.span.class(classes.dot),
            h.span.class(classes.dot),
            h.span.class(classes.dot),
            Match.value(options.address).pipe(
              Match.when(undefined, () => undefined),
              Match.orElse((address) => h.span.class(classes.address).children(address))
            )
          ),
        h.span.class(classes.notch).attr("aria-hidden", "true"),
        h.div
          .class(classes.status)
          .attr("aria-hidden", "true")
          .children(h.span.children(time), h.span.children("●●● ▮")),
        h.div.class(classes.screen).children(...options.children),
        h.span.class(classes.bar).attr("aria-hidden", "true")
      ),
    ...Match.value(options.caption).pipe(
      Match.when(undefined, () => []),
      Match.orElse((caption) => [h.figcaption.class(classes.caption).children(caption)])
    )
  )
}
