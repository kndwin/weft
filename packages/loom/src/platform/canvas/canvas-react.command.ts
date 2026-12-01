import type * as LoomReact from "../loom/loom-react.make.ts"
import type { Args } from "../loom/loom.schema.ts"
import type { Recording } from "../../feature/timeline/timeline.schema.ts"
import { Effect, Match, Scope } from "effect"
import { composeReactRecording, getArgsAt } from "./canvas.pure.ts"
import type { ReactUpdate } from "./canvas.schema.ts"

export interface ReactCanvasControls {
  readonly markFrom: Effect.Effect<void>
  readonly scrub: (seq: number | null) => Effect.Effect<void>
  readonly edit: (patch: string) => Effect.Effect<void>
}

const staleValue = (event: Event) =>
  Match.value(event.target).pipe(
    Match.when(
      (target: EventTarget | null) =>
        (target instanceof HTMLInputElement && !["checkbox", "radio"].includes(target.type)) ||
        target instanceof HTMLTextAreaElement,
      (field) => {
        const tracker = (field as { _valueTracker?: { setValue: (value: string) => void } })._valueTracker
        tracker?.setValue("\u0000")
      }
    ),
    Match.orElse(() => undefined)
  )

export const ReactCanvas = (input: {
  readonly loom: LoomReact.LoomReact
  readonly args: Args
  readonly from: number
  readonly container: HTMLElement
  readonly scope: Scope.Scope
  readonly emit: (recording: Recording) => void
}): Effect.Effect<ReactCanvasControls> =>
  Effect.gen(function* () {
    const [React, ReactDom, ReactDomClient] = yield* Effect.promise(() =>
      Promise.all([import("react"), import("react-dom"), import("react-dom/client")])
    )
    const initial: Args = { ...input.loom.args, ...input.args }
    const state: {
      latest: Args
      shown: Args
      seq: number
      paused: boolean
      from: number
      readonly updates: Array<ReactUpdate>
    } = { latest: initial, shown: initial, seq: 0, paused: false, from: input.from, updates: [] }
    const listeners = new Set<() => void>()
    const notify = () => listeners.forEach((listener) => listener())
    const subscribe = (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    }
    const snapshot = () => state.shown
    const emit = () =>
      input.emit(composeReactRecording({ updates: state.updates, args: state.latest, from: state.from }))
    const commit = (patch: Args) => {
      state.seq += 1
      state.latest = { ...state.latest, ...patch }
      state.shown = state.latest
      state.updates.push({ seq: state.seq, at: performance.now(), patch, args: state.latest })
      notify()
      emit()
    }
    const update = (patch: Partial<Args>) =>
      Match.value(state.paused).pipe(
        Match.when(true, () => undefined),
        Match.orElse(() => commit(patch as Args))
      )
    const Host = () => input.loom.render(React.useSyncExternalStore(subscribe, snapshot), update)
    input.container.addEventListener("input", staleValue, true)
    const root = ReactDomClient.createRoot(input.container)
    ReactDom.flushSync(() => root.render(React.createElement(Host)))
    yield* Scope.addFinalizer(
      input.scope,
      Effect.sync(() => {
        listeners.clear()
        root.unmount()
        input.container.removeEventListener("input", staleValue, true)
      })
    )
    emit()
    return {
      markFrom: Effect.sync(() => {
        state.from = state.seq
        emit()
      }),
      scrub: (seq: number | null) =>
        Effect.sync(() => {
          Match.value(seq).pipe(
            Match.when(null, () => {
              state.paused = false
              state.shown = state.latest
            }),
            Match.orElse((at) => {
              state.paused = true
              state.shown = getArgsAt({ initial, updates: state.updates, seq: at })
            })
          )
          input.container.inert = state.paused
          notify()
        }),
      edit: (patch: string) => Effect.sync(() => commit(JSON.parse(patch) as Args))
    }
  })
