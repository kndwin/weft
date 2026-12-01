import { Component, Mount } from "@effect/ui"
import type * as LoomReact from "@weft/loom/loom-react"
import { Array, Effect, Option, Predicate, Schema } from "effect"

const loomModules = import.meta.glob<Readonly<Record<string, unknown>>>(
  "../../../../../packages/components/src/*/*/*-react.loom.tsx"
)

const isLoomReact = (value: unknown): value is LoomReact.LoomReact =>
  Predicate.hasProperty(value, "~weft") && value["~weft"] === "LoomReact"

const loadLoom = (file: string) =>
  Option.match(Option.fromNullishOr(loomModules[`../../../../../${file}`]), {
    onNone: () => Effect.succeed(Option.none<LoomReact.LoomReact>()),
    onSome: (load) =>
      Effect.promise(load).pipe(Effect.map((module) => Array.findFirst(Object.values(module), isLoomReact)))
  })

export const ReactPreview = Mount.make(
  "weft/docs/ReactPreview",
  { args: { file: Schema.String } },
  (node: HTMLElement, { file }) =>
    Effect.gen(function* () {
      const loom = yield* loadLoom(file)
      if (Option.isNone(loom)) {
        return Component.noop
      }
      const found = loom.value
      const [{ createRoot }, React] = yield* Effect.promise(() =>
        Promise.all([import("react-dom/client"), import("react")])
      )
      const Host = () => {
        const [args, setArgs] = React.useState(found.args)
        return found.render(args, (patch) => setArgs((current) => ({ ...current, ...patch })))
      }
      const root = createRoot(node)
      root.render(React.createElement(Host))
      return yield* Effect.never.pipe(
        Effect.as(Component.noop),
        Effect.onInterrupt(() => Effect.sync(() => root.unmount()))
      )
    })
)
