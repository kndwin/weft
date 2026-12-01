import * as ReactStyle from "@weft/engine-html-css/react-style"
import { StackBaseRecipe, StackItemBaseRecipe } from "./stack.component.recipe.ts"

export const StackReact = ReactStyle.make(StackBaseRecipe)("div")

export const StackItemReact = ReactStyle.make(StackItemBaseRecipe)("div")

type StackProps = Omit<ReactStyle.PropsOf<typeof StackReact>, "direction">

export const HStackReact = (props: StackProps) => <StackReact align="center" {...props} direction="row" />

export const VStackReact = (props: StackProps) => <StackReact {...props} direction="column" />
