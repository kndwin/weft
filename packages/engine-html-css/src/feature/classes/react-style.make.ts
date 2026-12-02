import type { Recipe } from "@weft/design-system/recipe"
import { Record } from "effect"
import { type ComponentProps, createElement, type ElementType, type ReactElement } from "react"
import { getRecipeClasses } from "./classes.pure.ts"

export type Props<C extends ElementType, P, As extends ElementType = C> = Omit<
  ComponentProps<As>,
  "className" | "as" | keyof P
> &
  P & { readonly as?: As | undefined }

export interface Component<C extends ElementType, P> {
  <As extends ElementType = C>(props: Props<C, P, As>): ReactElement
  readonly displayName: string
}

export interface Options<Slot extends string, P> {
  readonly slot?: Slot | undefined
  readonly forward?: ReadonlyArray<keyof P & string> | undefined
}

export const make =
  <Name extends string, Slot extends string, P>(recipe: Recipe<Name, Slot, P, any>, options: Options<Slot, P> = {}) =>
  <C extends ElementType>(component: C): Component<C, P> => {
    const variants = new Set(Record.keys(recipe.variants))
    const forwarded = new Set<string>(options.forward ?? [])
    const slot = options.slot ?? ("root" as Slot)
    const render = <As extends ElementType = C>({ as, ...props }: Props<C, P, As>) => {
      const entries = Object.entries(props)
      const rest = Object.fromEntries(entries.filter(([key]) => !variants.has(key) || forwarded.has(key)))
      const picked = Object.fromEntries(entries.filter(([key]) => variants.has(key)))
      return createElement(as ?? component, {
        ...rest,
        className: getRecipeClasses({ recipe, props: picked as P })[slot]
      } as ComponentProps<C>)
    }
    return Object.assign(render, { displayName: `${recipe.kit}.${slot}` })
  }

export type PropsOf<S> =
  S extends Component<infer C, infer P> ? Omit<Props<C, P>, "as"> & { readonly as?: ElementType | undefined } : never
