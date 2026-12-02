import { FileDropReact } from "@weft/components/file-drop-react"
import { VStackReact } from "@weft/components/stack-react"
import { TextReact } from "@weft/components/text-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

export const PhotoUpload = () => {
  const [names, setNames] = useState<ReadonlyArray<string>>([])
  const [error, setError] = useState("")
  return (
    <VStackReact gap="2" style={{ width: "20rem" }}>
      <FileDropReact
        label="Photos"
        trigger="Choose photos"
        hint="PNG or JPEG, or drop them here"
        accept={["image/png", "image/jpeg"]}
        multiple
        onPick={(files) => {
          setNames(files.map((file) => file.name))
          setError("")
        }}
        onReject={() => setError("Only PNG and JPEG photos can be added.")}
      />
      <TextReact size="2" tone="muted">
        {error || names.join(", ") || "No photos yet."}
      </TextReact>
    </VStackReact>
  )
}
