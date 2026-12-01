import * as CssEngine from "@weft/engine-html-css/vite"
import { BunServices } from "@effect/platform-bun"
import { Effect, Layer } from "effect"
import { createServer } from "vite"

const program = Effect.gen(function* () {
  const css = yield* CssEngine.loadPlugin({
    include: /\.(component\.recipe(\.[a-z]+)?|theme)\.ts$/,
    adapter: "@weft/engine-html-css/adapter"
  })
  const server = yield* Effect.promise(() =>
    createServer({ root: import.meta.dirname, configFile: false, plugins: [css], server: { port: 5299 } })
  )
  yield* Effect.promise(() => server.listen())
  console.log("ready on 5299")
  yield* Effect.never
})
Effect.runFork(
  Effect.scoped(program).pipe(Effect.provide(Layer.merge(CssEngine.makeLayer(import.meta.dirname), BunServices.layer)))
)
