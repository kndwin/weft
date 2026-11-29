import type { Props, Recipe } from "@weft/design-system/Recipe"
import { getRecipeClasses } from "./classes.pure.ts"

export interface Classable {
  class(...tokens: ReadonlyArray<string | false | null | undefined>): unknown
}

export type Classed<E extends Classable> = ReturnType<E["class"]>

export type StyledOptions<R> = Props<R> & { readonly class?: string | undefined }

const render = <E extends Classable>(element: E, slots: { readonly root: string }, extra?: string): Classed<E> =>
  element.class(slots.root, extra) as Classed<E>

export const make =
  <Name extends string, P>(recipe: Recipe<Name, "root", P, any>) =>
  <E extends Classable>(
    element: E,
    options: P & { readonly class?: string | undefined } = {} as P & { readonly class?: string | undefined }
  ): Classed<E> =>
    render(element, getRecipeClasses({ recipe, props: options }), options.class)
