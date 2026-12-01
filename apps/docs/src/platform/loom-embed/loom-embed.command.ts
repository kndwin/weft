import { LoomLoader } from "@weft/loom/canvas"
import type * as Loom from "@weft/loom/loom"
import type * as LoomReact from "@weft/loom/loom-react"
import { Array, Effect, Layer, Match, Option, Predicate } from "effect"

const effectUiLooms = import.meta.glob<Readonly<Record<string, unknown>>>(
  "../../../../../packages/components/src/*/*/*.loom.ts"
)

const reactLooms = import.meta.glob<Readonly<Record<string, unknown>>>(
  "../../../../../packages/components/src/*/*/*-react.loom.tsx"
)

const effectUiSources = import.meta.glob<string>("../../../../../packages/components/src/*/*/*.loom.ts", {
  eager: true,
  query: "?raw",
  import: "default"
})

const reactSources = import.meta.glob<string>("../../../../../packages/components/src/*/*/*-react.loom.tsx", {
  eager: true,
  query: "?raw",
  import: "default"
})

const hasTitle = (title: string) => (source: string) => source.includes(`title: ${JSON.stringify(title)}`)

const isLoom = (value: unknown): value is Loom.Loom | LoomReact.LoomReact =>
  Predicate.hasProperty(value, "~weft") && (value["~weft"] === "Loom" || value["~weft"] === "LoomReact")

const loadFrom = (
  sources: Readonly<Record<string, string>>,
  modules: Readonly<Record<string, () => Promise<Readonly<Record<string, unknown>>>>>,
  title: string
) =>
  Option.match(
    Option.flatMap(
      Array.findFirst(Object.entries(sources), ([, source]) => hasTitle(title)(source)),
      ([file]) => Option.fromNullishOr(modules[file])
    ),
    {
      onNone: () => Effect.succeed(Option.none<Loom.Loom | LoomReact.LoomReact>()),
      onSome: (load) =>
        Effect.promise(load).pipe(
          Effect.map((module) =>
            Array.findFirst(
              Object.values(module),
              (value): value is Loom.Loom | LoomReact.LoomReact => isLoom(value) && value.title === title
            )
          )
        )
    }
  )

export const LoomEmbedLoader = Layer.succeed(LoomLoader, ({ title, renderer }) =>
  Match.value(renderer).pipe(
    Match.when("react", () => loadFrom(reactSources, reactLooms, title)),
    Match.orElse(() => loadFrom(effectUiSources, effectUiLooms, title))
  )
)
