import { Match } from "effect"
import { isFileAccepted } from "./file-drop.pure.predicate.ts"
import type { FileDropRejectReason, FileInfo } from "./file-drop.schema.ts"

export const getFileDropBatch = <F extends FileInfo>({
  files,
  accept,
  multiple,
  disabled
}: {
  readonly files: ReadonlyArray<F>
  readonly accept?: ReadonlyArray<string> | undefined
  readonly multiple?: boolean | undefined
  readonly disabled?: boolean | undefined
}): {
  readonly picked: ReadonlyArray<F>
  readonly rejected: ReadonlyArray<F>
  readonly reason: FileDropRejectReason | null
} =>
  Match.value({ empty: files.length === 0 || disabled === true, tooMany: multiple !== true && files.length > 1 }).pipe(
    Match.when({ empty: true }, () => ({ picked: [], rejected: [], reason: null })),
    Match.when({ tooMany: true }, () => ({ picked: [], rejected: files, reason: "too-many-files" as const })),
    Match.orElse(() => {
      const picked = files.filter((file) => isFileAccepted({ file, accept }))
      const rejected = files.filter((file) => !isFileAccepted({ file, accept }))
      return {
        picked,
        rejected,
        reason: Match.value(rejected.length > 0).pipe(
          Match.when(true, () => "invalid-type" as const),
          Match.orElse(() => null)
        )
      }
    })
  )
