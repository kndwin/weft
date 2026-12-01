import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import type { CSSProperties, ReactNode } from "react"
import { ScrollAreaWebRecipe } from "./scroll-area.component.recipe.web.ts"

export const ScrollAreaReact = ({
  children,
  label,
  className,
  maxHeight,
  bare,
  style,
  ...root
}: Omit<BaseScrollArea.Root.Props, "className" | "render" | "children" | "style"> &
  Recipe.Props<typeof ScrollAreaWebRecipe> & {
    readonly children: ReactNode
    readonly label?: string | undefined
    readonly className?: string | undefined
    readonly maxHeight?: string | undefined
    readonly style?: CSSProperties | undefined
  }) => {
  const classes = getRecipeClasses({ recipe: ScrollAreaWebRecipe, props: { bare } })
  return (
    <BaseScrollArea.Root
      {...root}
      className={composeClassName({ parts: [classes.root, className] })}
      style={Match.value(maxHeight).pipe(
        Match.when(undefined, () => style),
        Match.orElse((height) => ({ ...style, "--scroll-area-max-height": height }) as CSSProperties)
      )}
    >
      <BaseScrollArea.Viewport className={classes.viewport} aria-label={label}>
        <BaseScrollArea.Content className={classes.content}>{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <BaseScrollArea.Scrollbar className={classes.scrollbar}>
        <BaseScrollArea.Thumb className={classes.thumb} />
      </BaseScrollArea.Scrollbar>
      <BaseScrollArea.Scrollbar className={classes.scrollbar} orientation="horizontal">
        <BaseScrollArea.Thumb className={classes.thumb} />
      </BaseScrollArea.Scrollbar>
    </BaseScrollArea.Root>
  )
}
