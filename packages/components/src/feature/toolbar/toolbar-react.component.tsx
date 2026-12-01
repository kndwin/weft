import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { ToolbarWebRecipe } from "./toolbar.component.recipe.web.ts"

export const ToolbarReact = ({
  label,
  items,
  className,
  ...root
}: Omit<BaseToolbar.Root.Props, "className" | "render" | "children"> & {
  readonly label: string
  readonly items: ReadonlyArray<
    | {
        readonly value: string
        readonly label: string
        readonly onClick: () => void
        readonly glyph?: string | undefined
        readonly pressed?: boolean | undefined
        readonly disabled?: boolean | undefined
      }
    | "separator"
  >
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: ToolbarWebRecipe, props: {} })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } })
  return (
    <BaseToolbar.Root {...root} aria-label={label} className={composeClassName({ parts: [classes.root, className] })}>
      {items.map((entry, index) =>
        Match.value(entry).pipe(
          Match.when("separator", () => (
            <BaseToolbar.Separator key={`separator-${index}`} className={classes.separator} />
          )),
          Match.orElse((item) => (
            <BaseToolbar.Button
              key={item.value}
              className={button.root}
              disabled={item.disabled}
              aria-pressed={item.pressed}
              aria-label={Match.value(item.glyph).pipe(
                Match.when(undefined, () => undefined),
                Match.orElse(() => item.label)
              )}
              onClick={item.onClick}
            >
              {item.glyph ?? item.label}
            </BaseToolbar.Button>
          ))
        )
      )}
    </BaseToolbar.Root>
  )
}
