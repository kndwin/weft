import { createElement } from "react"
import * as Web from "react-native-web"

const getAriaProps = (props: Readonly<Record<string, unknown>>) => {
  const { accessibilityState, accessibilityValue, ...rest } = props as {
    readonly accessibilityState?: Readonly<Record<string, unknown>>
    readonly accessibilityValue?: Readonly<Record<string, unknown>>
  }
  const state = Object.entries(accessibilityState ?? {}).map(([key, flag]) => [`aria-${key}`, flag] as const)
  const range = Object.entries(accessibilityValue ?? {}).map(([key, amount]) => [`aria-value${key}`, amount] as const)
  return { ...rest, ...Object.fromEntries([...state, ...range].filter(([, value]) => value !== undefined)) }
}

const withAria = (component: unknown) => (props: Readonly<Record<string, unknown>>) =>
  createElement(component as never, getAriaProps(props))

export const View = withAria(Web.View)
export const Text = withAria(Web.Text)
export const Pressable = withAria(Web.Pressable)
export const Image = withAria(Web.Image)
