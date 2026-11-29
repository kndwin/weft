import { Match } from "effect"
import { platformEntries } from "../platforms/platforms.constant.ts"
import { ReleasePress } from "./live-preview.command.ts"
import { LivePreviewDef } from "./live-preview.define.ts"
import {
  getCurrentPreviewState,
  getKeyedPreviewState,
  getPressedPreviewState,
  getReleasedPreviewState
} from "./live-preview.pure.ts"

export const update = LivePreviewDef.update({
  Pressed: ($, { index, texts }) => {
    const interaction = platformEntries[$.props.page]?.interact
    const state = getCurrentPreviewState({ state: $.model.state, specimens: $.props.specimens })
    return Match.value(interaction).pipe(
      Match.when(undefined, () => $.model),
      Match.orElse((found) => {
        const next = $.evolve({ state: getPressedPreviewState({ state, interaction: found, index, texts }) })
        return Match.value(found.kind).pipe(
          Match.when("press", () => next.run(ReleasePress.make({ index }))),
          Match.orElse(() => next)
        )
      })
    )
  },
  PressedKey: ($, { key, shift }) => {
    const interaction = platformEntries[$.props.page]?.interact
    const state = getCurrentPreviewState({ state: $.model.state, specimens: $.props.specimens })
    const next = Match.value(interaction).pipe(
      Match.when(undefined, () => undefined),
      Match.orElse((found) => getKeyedPreviewState({ state, interaction: found, key, shift }))
    )
    return Match.value({ next, press: interaction?.kind === "press" && key !== "Tab" }).pipe(
      Match.when(
        ({ next: v }) => v === undefined,
        () => $.model
      ),
      Match.when({ press: true }, ({ next: found }) =>
        $.evolve({ state: found! }).run(ReleasePress.make({ index: found!.focus ?? 0 }))
      ),
      Match.orElse(({ next: found }) => $.evolve({ state: found! }))
    )
  },
  Released: ($, { index }) =>
    $.evolve({
      state: getReleasedPreviewState({
        state: getCurrentPreviewState({ state: $.model.state, specimens: $.props.specimens }),
        index
      })
    })
})
