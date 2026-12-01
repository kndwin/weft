import { Match } from "effect"
import type { MockBuilder, MockForward as Forward, MockNode, MockState as State } from "./mock-host.schema.ts"

const isBuilder = (value: unknown): value is MockBuilder =>
  (typeof value === "object" || typeof value === "function") && value !== null && "recorded" in value

const flatten = (children: ReadonlyArray<unknown>): ReadonlyArray<MockNode | string> =>
  children.flatMap((child): ReadonlyArray<MockNode | string> => {
    if (Array.isArray(child)) {
      return flatten(child)
    }
    if (typeof child === "string" || typeof child === "number") {
      return [String(child)]
    }
    if (isBuilder(child)) {
      return [finish(child)]
    }
    return []
  })

const finish = (node: MockBuilder): MockNode => {
  const { forwards } = node.recorded
  const done = forwards.reduce((current, forward) => forward(current), build({ ...node.recorded, forwards: [] }))
  const { tag, style, props, handlers, children } = done.recorded
  return { tag, style, props, handlers, children }
}

const build = (state: State): MockBuilder => {
  const methods = {
    style: (style: Record<string, unknown>) => build({ ...state, style: { ...state.style, ...style } }),
    prop: (name: string, value: unknown) => build({ ...state, props: { ...state.props, [name]: value } }),
    attr: (name: string, value: unknown) => build({ ...state, props: { ...state.props, [name]: value } }),
    on: (name: string, handler: unknown) => build({ ...state, handlers: { ...state.handlers, [name]: handler } }),
    children: (...children: ReadonlyArray<unknown>) => build({ ...state, children: flatten(children) }),
    forward: (forward: Forward) => build({ ...state, forwards: [...state.forwards, forward] })
  }
  const target = Object.assign((...children: ReadonlyArray<unknown>) => methods.children(...children), methods, {
    recorded: state,
    props: state.props,
    handlers: state.handlers
  })
  return new Proxy(target, {
    get: (object, name) =>
      Match.value(Reflect.has(object, name) || typeof name !== "string" || name === "then").pipe(
        Match.when(true, () => Reflect.get(object, name)),
        Match.orElse(
          () =>
            (..._args: ReadonlyArray<unknown>) =>
              build(state)
        )
      )
  }) as unknown as MockBuilder
}

export const make = (tags: ReadonlyArray<string>) =>
  Object.fromEntries(
    tags.map((tag) => [tag, build({ tag, style: {}, props: {}, handlers: {}, children: [], forwards: [] })])
  ) as Readonly<Record<string, MockBuilder>>

export const makeTree = (value: unknown): ReadonlyArray<MockNode | string> => flatten([value])
