import * as LoomReact from "@weft/loom/loom-react"
import { HtmlLocator } from "@effect/ui/html/testing"
import { StepDiagramReact } from "./step-diagram-react.component.tsx"

export const StepDiagramReactLoom = LoomReact.make({
  title: "StepDiagram",
  args: {
    title: "A request through a cache",
    idle: "Waiting for a request.",
    width: 100,
    height: 50,
    step: 0,
    nodes: [
      { id: "app", label: "App", caption: "Asks for data", x: 15, y: 25 },
      { id: "cache", label: "Cache", caption: "Answers if it can", x: 50, y: 25 },
      { id: "api", label: "API", caption: "The source", x: 85, y: 25 }
    ],
    edges: [
      { from: "app", to: "cache" },
      { from: "cache", to: "api", dashed: true }
    ],
    steps: [
      { caption: "The app asks the cache.", nodes: ["app", "cache"], edges: ["app->cache"] },
      { caption: "A miss goes on to the API.", nodes: ["cache", "api"], edges: ["cache->api"] }
    ]
  },
  render: (args, update) => <StepDiagramReact {...args} onStepChange={(step) => update({ step })} />,
  scenarios: {
    "steps forward": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next step" })),
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Next step" }))
    ],
    "jumps to the last step": [
      (root: HTMLElement) => HtmlLocator.click(HtmlLocator.getByRole(root, "button", { name: "Step 2" }))
    ]
  }
})
