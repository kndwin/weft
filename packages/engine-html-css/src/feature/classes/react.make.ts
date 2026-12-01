import type { Recipe } from "@weft/design-system/Recipe"
import { Record } from "effect"
import { type ComponentProps, createElement, type ElementType, type ReactElement } from "react"
import { getRecipeClasses } from "./classes.pure.ts"

export type StyledProps<C extends ElementType, P> = Omit<ComponentProps<C>, "className" | keyof P> & P

export interface Styled<C extends ElementType, P> {
  (props: StyledProps<C, P>): ReactElement
  readonly displayName: string
}

export const make =
  <Name extends string, P>(recipe: Recipe<Name, "root", P, any>) =>
  <C extends ElementType>(component: C): Styled<C, P> => {
    const variants = new Set(Record.keys(recipe.variants))
    const render = (props: StyledProps<C, P>) => {
      const entries = Object.entries(props as Readonly<Record<string, unknown>>)
      const rest = Object.fromEntries(entries.filter(([key]) => !variants.has(key)))
      const picked = Object.fromEntries(entries.filter(([key]) => variants.has(key)))
      return createElement(component, {
        ...rest,
        className: getRecipeClasses({ recipe, props: picked as P }).root
      } as ComponentProps<C>)
    }
    return Object.assign(render, { displayName: recipe.kit })
  }

export type PropsOf<S> = S extends Styled<any, any> ? Parameters<S>[0] : never
