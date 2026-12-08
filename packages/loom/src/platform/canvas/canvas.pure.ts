import { Array, Option } from "effect"
import type { Recording } from "../../feature/timeline/timeline.schema.ts"
import type { ComposeReactRecordingInput, GetArgsAtInput } from "./canvas.schema.ts"

const getText = ({ value }: { readonly value: unknown }) => JSON.stringify(value, null, 2) ?? ""

export const composeReactRecording = ({ updates, args, from }: ComposeReactRecordingInput): Recording => ({
  clips: updates.map((update) => ({
    seq: update.seq,
    at: update.at,
    tag: "update",
    payload: JSON.stringify(update.patch) ?? "",
    model: getText({ value: update.args }),
    args: getText({ value: update.args })
  })),
  args: getText({ value: args }),
  from
})

export const getArgsAt = ({ initial, updates, seq }: GetArgsAtInput) =>
  Option.match(
    Array.findLast(updates, (update) => update.seq <= seq),
    { onNone: () => initial, onSome: (update) => update.args }
  )
