import { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Child } from "@effect/ui/View"
import { Array, Order, Record } from "effect"
import { mapSourceToExampleMeta } from "./example.pure.map.ts"
import type { Specimen } from "../platforms/platforms.schema.ts"

const modules = import.meta.glob<Component.Any>("./catalog/*/*.component.ts", { import: "default" })
const sources = import.meta.glob<string>("./catalog/*/*.component.ts", {
  eager: true,
  query: "?raw",
  import: "default"
})

const specimenModules = import.meta.glob<ReadonlyArray<Specimen>>("./catalog/*/*.constant.ts", {
  eager: true,
  import: "specimens"
})

const makeExample = (id: string, path: string) => {
  const Lazy = Component.lazy(id, () => modules[path]!())
  return <Msg>(h: Html.H<Msg>, options: { readonly key: string }): Child<Msg> =>
    Lazy(h, {
      key: options.key,
      props: {},
      fallback: () => h.span.attr("aria-busy", "true").children("Loading…")
    }) as Child<Msg>
}

export interface Example {
  readonly id: string
  readonly page: string
  readonly title: string
  readonly order: number

  readonly file: string
  readonly component: ReturnType<typeof makeExample>
  readonly source: string
  readonly specimens: ReadonlyArray<Specimen> | undefined
}

const byOrder = Order.mapInput(Order.Number, (e: Example) => e.order)

export const examples: ReadonlyArray<Example> = Array.sort(
  Array.map(Record.toEntries(sources), ([path, source]): Example => {
    const [, page, file] = path.match(/\.\/catalog\/([^/]+)\/([^/]+)\.component\.ts$/)!
    const id = `${page}-${file}`
    return {
      id,
      page: page!,
      ...mapSourceToExampleMeta({ source, file: file! }),
      file: path.slice(2),
      component: makeExample(id, path),
      source,
      specimens: specimenModules[path.replace(/\.component\.ts$/, ".constant.ts")]
    }
  }),
  byOrder
)

const reactModules = import.meta.glob<Readonly<Record<string, unknown>>>("./catalog/*/*-react.component.tsx")
const reactSources = import.meta.glob<string>("./catalog/*/*-react.component.tsx", {
  eager: true,
  query: "?raw",
  import: "default"
})

export interface ReactExample {
  readonly id: string
  readonly page: string
  readonly title: string
  readonly order: number
  readonly file: string
  readonly source: string
  readonly load: () => Promise<Readonly<Record<string, unknown>>>
}

const byReactOrder = Order.mapInput(Order.Number, (e: ReactExample) => e.order)

export const reactExamples: ReadonlyArray<ReactExample> = Array.sort(
  Array.map(Record.toEntries(reactSources), ([path, source]): ReactExample => {
    const [, page, file] = path.match(/\.\/catalog\/([^/]+)\/([^/]+)-react\.component\.tsx$/)!
    return {
      id: `${page}-${file}-react`,
      page: page!,
      ...mapSourceToExampleMeta({ source, file: file! }),
      file: path.slice(2),
      source,
      load: reactModules[path]!
    }
  }),
  byReactOrder
)
