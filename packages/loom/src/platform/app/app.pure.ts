import { Array, Match, Option } from "effect"
import type { Renderer } from "../loom/loom.schema.ts"
import type {
  GetLookInput,
  GetRenderersInput,
  GetSelectedInput,
  GetSidebarLoomsInput,
  Look,
  LoomEntry,
  Selected
} from "./app.schema.ts"

const getNewestSketch = ({ looms }: GetSelectedInput): Option.Option<Selected> =>
  Array.reduce(
    Array.filter(looms, (loom) => loom.sketch),
    Option.none<GetSelectedInput["looms"][number]>(),
    (newest, loom) =>
      Option.match(newest, {
        onNone: () => Option.some(loom),
        onSome: (best) =>
          Match.value(loom.modified >= best.modified).pipe(
            Match.when(true, () => Option.some(loom)),
            Match.orElse(() => newest)
          )
      })
  ).pipe(Option.map((loom) => ({ title: loom.title, scenario: "", renderer: loom.renderer })))

const getRequested = ({ looms, route }: GetSelectedInput): Option.Option<Selected> =>
  Array.findFirst(looms, (loom) => loom.title === route.search.story && loom.renderer === route.search.renderer).pipe(
    Option.orElse(() => Array.findFirst(looms, (loom) => loom.title === route.search.story)),
    Option.map((loom) => ({
      title: loom.title,
      renderer: loom.renderer,
      scenario: Match.value(loom.scenarios.includes(route.search.scenario)).pipe(
        Match.when(true, () => route.search.scenario),
        Match.orElse(() => "")
      )
    }))
  )

const getFirst = ({ looms, route }: GetSelectedInput): Selected =>
  Option.match(Array.head(getSidebarLooms({ looms, renderer: route.search.renderer })), {
    onNone: () => ({ title: "", scenario: "", renderer: "effect-ui" as const }),
    onSome: (loom) => ({ title: loom.title, scenario: "", renderer: loom.renderer })
  })

export const getSelected = ({ looms, route }: GetSelectedInput): Selected =>
  Match.value(route.search.follow)
    .pipe(
      Match.when("sketches", () => getNewestSketch({ looms, route })),
      Match.orElse(() => Option.none<Selected>())
    )
    .pipe(
      Option.orElse(() => getRequested({ looms, route })),
      Option.getOrElse(() => getFirst({ looms, route }))
    )

export const getLook = ({ themes, theme, route }: GetLookInput): Look => {
  const name = Match.value(themes.some((entry) => entry.name === route.search.theme)).pipe(
    Match.when(true, () => route.search.theme),
    Match.orElse(() => theme)
  )
  const dark = themes.some((entry) => entry.name === name && entry.modes.includes("dark"))
  return {
    theme: name,
    mode: Match.value(dark).pipe(
      Match.when(true, () => route.search.mode),
      Match.orElse(() => "light" as const)
    )
  }
}

export const getSidebarLooms = ({ looms, renderer }: GetSidebarLoomsInput): ReadonlyArray<LoomEntry> =>
  Array.dedupeWith(looms, (a, b) => a.title === b.title).map((first) =>
    Option.getOrElse(
      Array.findFirst(looms, (loom) => loom.title === first.title && loom.renderer === renderer),
      () => first
    )
  )

export const getRenderers = ({ looms, title }: GetRenderersInput): ReadonlyArray<Renderer> =>
  Array.dedupe(looms.filter((loom) => loom.title === title).map((loom) => loom.renderer)).toSorted()
