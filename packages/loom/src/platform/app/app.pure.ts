import { Array, Match, Option } from "effect"
import type { GetLookInput, GetSelectedInput, Look, Selected } from "./app.schema.ts"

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
  ).pipe(Option.map((loom) => ({ title: loom.title, scenario: "" })))

const getRequested = ({ looms, route }: GetSelectedInput): Option.Option<Selected> =>
  Array.findFirst(looms, (loom) => loom.title === route.search.story).pipe(
    Option.map((loom) => ({
      title: loom.title,
      scenario: Match.value(loom.scenarios.includes(route.search.scenario)).pipe(
        Match.when(true, () => route.search.scenario),
        Match.orElse(() => "")
      )
    }))
  )

const getFirst = ({ looms }: GetSelectedInput): Selected =>
  Option.match(Array.head(looms), {
    onNone: () => ({ title: "", scenario: "" }),
    onSome: (loom) => ({ title: loom.title, scenario: "" })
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
