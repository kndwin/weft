import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
import { Match } from "effect"
import { useState, type ReactNode } from "react"
import { FileDropWebRecipe } from "./file-drop.component.recipe.web.ts"
import { getFileDropBatch } from "./file-drop.pure.ts"
import type { FileDropRejectReason } from "./file-drop.schema.ts"

const flagOf = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

export const FileDropReact = ({
  label,
  trigger = "Choose files",
  hint = "or drop them here",
  accept,
  multiple = false,
  disabled = false,
  onPick,
  onReject,
  onDragOverChange,
  className
}: {
  readonly label: ReactNode
  readonly trigger?: ReactNode
  readonly hint?: ReactNode
  readonly accept?: ReadonlyArray<string> | undefined
  readonly multiple?: boolean | undefined
  readonly disabled?: boolean | undefined
  readonly onPick?: ((files: ReadonlyArray<File>) => void) | undefined
  readonly onReject?: ((reason: FileDropRejectReason, files: ReadonlyArray<File>) => void) | undefined
  readonly onDragOverChange?: ((over: boolean) => void) | undefined
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: FileDropWebRecipe, props: {} })
  const [over, setOver] = useState(false)
  const changeOver = (next: boolean) =>
    Match.value(next === over).pipe(
      Match.when(true, () => undefined),
      Match.orElse(() => {
        setOver(next)
        onDragOverChange?.(next)
      })
    )
  const receive = (files: ReadonlyArray<File>) => {
    const batch = getFileDropBatch({ files, accept, multiple, disabled })
    Match.value(batch.picked.length > 0).pipe(
      Match.when(true, () => onPick?.(batch.picked)),
      Match.orElse(() => undefined)
    )
    Match.value(batch.reason).pipe(
      Match.when(null, () => undefined),
      Match.orElse((reason) => onReject?.(reason, batch.rejected))
    )
  }
  const pick = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = (accept ?? []).join(",")
    input.multiple = multiple
    input.addEventListener("change", () => receive(Array.from(input.files ?? [])), { once: true })
    input.click()
  }
  return (
    <div
      className={composeClassName({ parts: [classes.root, className] })}
      data-drag-over={flagOf(over && !disabled)}
      data-disabled={flagOf(disabled)}
      onDragEnter={() =>
        Match.value(disabled).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() => changeOver(true))
        )
      }
      onDragLeave={(event) =>
        Match.value(event.currentTarget.contains(event.relatedTarget as Node | null)).pipe(
          Match.when(true, () => undefined),
          Match.orElse(() => changeOver(false))
        )
      }
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = "copy"
      }}
      onDrop={(event) => {
        event.preventDefault()
        changeOver(false)
        receive(Array.from(event.dataTransfer.files))
      }}
    >
      <span className={classes.label}>{label}</span>
      <button
        type="button"
        className={classes.trigger}
        disabled={disabled}
        data-disabled={flagOf(disabled)}
        onClick={() =>
          Match.value(disabled).pipe(
            Match.when(true, () => undefined),
            Match.orElse(pick)
          )
        }
      >
        {trigger}
      </button>
      <p className={classes.hint}>{hint}</p>
    </div>
  )
}
