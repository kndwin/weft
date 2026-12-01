import { Mount } from "@effect/ui"
import { Effect, Schema, Stream } from "effect"

export const FollowPlayhead = Mount.makeStream(
  "weft/loom/FollowPlayhead",
  { args: { left: Schema.Number, right: Schema.Number } },
  (node: HTMLElement, _args, changes) =>
    Stream.unwrap(
      Effect.gen(function* () {
        yield* changes.pipe(
          Stream.runForEach(({ left, right }) =>
            Effect.sync(() => {
              const view = { start: node.scrollLeft, end: node.scrollLeft + node.clientWidth }
              const target = Math.max(0, Math.min(left, right - node.clientWidth))
              if (left < view.start || right > view.end) {
                node.scrollTo({ left: target, behavior: "smooth" })
              }
            })
          ),
          Effect.forkScoped
        )
        return Stream.never
      })
    )
)
