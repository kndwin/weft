import { Switch as BaseSwitch } from "@base-ui/react/switch"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import type { ReactNode } from "react"
import { SwitchWebRecipe } from "./switch.component.recipe.web.ts"

const Root = ReactStyle.make(SwitchWebRecipe)("label")
const Track = ReactStyle.make(SwitchWebRecipe, { slot: "track" })(BaseSwitch.Root)
const Thumb = ReactStyle.make(SwitchWebRecipe, { slot: "thumb" })(BaseSwitch.Thumb)

export const SwitchReact = ({
  label,
  ...track
}: Omit<ReactStyle.PropsOf<typeof Track>, "render" | "children" | "as"> & {
  readonly label?: ReactNode
}) => (
  <Root>
    <Track {...track}>
      <Thumb />
    </Track>
    {label}
  </Root>
)
