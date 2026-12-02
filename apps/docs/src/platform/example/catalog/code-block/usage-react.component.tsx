import { CodeBlockReact } from "@weft/components/code-block-react"

export const title = "Usage"
export const order = 1

const code = `import { Button } from "@/components/ui/button"

export const Save = () => (
  <Button tone="primary">Save</Button>
)`

export const SaveSnippet = () => (
  <CodeBlockReact
    title="save.tsx"
    language="ts"
    code={code}
    lineNumbers
    marks={{ "4": "highlighted" }}
  />
)
