import { AutocompleteReact } from "@weft/components/autocomplete-react"
import { VStackReact } from "@weft/components/stack-react"
import { useState } from "react"

export const title = "Usage"
export const order = 1

const tags = [
  { value: "design", label: "design" },
  { value: "design-system", label: "design-system" },
  { value: "docs", label: "docs" },
  { value: "effect", label: "effect" },
  { value: "react", label: "react" }
]

export const TagSearch = () => {
  const [query, setQuery] = useState("")
  return (
    <VStackReact style={{ maxWidth: "16rem" }}>
      <AutocompleteReact
        label="Tag"
        placeholder="Type a tag"
        empty="No matching tags"
        items={tags}
        value={query}
        onValueChange={setQuery}
      />
    </VStackReact>
  )
}
