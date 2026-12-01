import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import { ToolbarWebRecipe } from "./toolbar.component.recipe.web.ts"

const Root = ReactStyle.make(ToolbarWebRecipe)(BaseToolbar.Root)
const Separator = ReactStyle.make(ToolbarWebRecipe, { slot: "separator" })(BaseToolbar.Separator)
const Button = ReactStyle.make(ButtonWebRecipe)(BaseToolbar.Button)

export const ToolbarReact = ({
  label,
  items,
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
}) => (
  <Root {...root} aria-label={label}>
    {items.map((entry, index) =>
      Match.value(entry).pipe(
        Match.when("separator", () => <Separator key={`separator-${index}`} />),
        Match.orElse((item) => (
          <Button
            key={item.value}
            tone="ghost"
            size="1"
            disabled={item.disabled}
            aria-pressed={item.pressed}
            aria-label={Match.value(item.glyph).pipe(
              Match.when(undefined, () => undefined),
              Match.orElse(() => item.label)
            )}
            onClick={item.onClick}
          >
            {item.glyph ?? item.label}
          </Button>
        ))
      )
    )}
  </Root>
)
