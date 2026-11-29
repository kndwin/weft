import * as Element from "@weft/engine-html-css/Element"
import { StackItemRecipe, StackRecipe } from "./stack.component.recipe.ts"

type Options = Omit<Element.StyledOptions<typeof StackRecipe>, "direction">

export const Stack = Element.make(StackRecipe)
export const StackItem = Element.make(StackItemRecipe)

export const HStack = <E extends Element.Classable>(element: E, options: Options = {}): Element.Classed<E> =>
  Stack(element, { align: "center", ...options, direction: "row" })

export const VStack = <E extends Element.Classable>(element: E, options: Options = {}): Element.Classed<E> =>
  Stack(element, { ...options, direction: "column" })
