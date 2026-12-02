import { ScrollAreaReact } from "@weft/components/scroll-area-react"
import { TextReact } from "@weft/components/text-react"

export const title = "Usage"
export const order = 1

const releases = Array.from({ length: 24 }, (_, index) => `v1.${24 - index}.0`)

export const ReleaseNotes = () => (
  <ScrollAreaReact label="Release notes" maxHeight="12rem">
    {releases.map((release) => (
      <TextReact key={release} as="p" size="2">
        <TextReact weight="medium">{release}</TextReact>
        <TextReact tone="muted"> · fixes and small improvements</TextReact>
      </TextReact>
    ))}
  </ScrollAreaReact>
)
