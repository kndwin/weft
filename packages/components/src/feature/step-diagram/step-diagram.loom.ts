import * as Loom from "@weft/loom/Loom"
import { StepDiagram } from "./step-diagram.component.ts"
import { StepDiagramMessageSchema } from "./step-diagram.schema.ts"

export const StepDiagramLoom = Loom.make({
  title: "StepDiagram",
  args: {
    title: "A request through a cache",
    idle: "Waiting for a request.",
    width: 100,
    height: 50,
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
  render: (h, args) => StepDiagram(h, args),
  scenarios: {
    "steps forward": [StepDiagramMessageSchema.PressedNext(), StepDiagramMessageSchema.PressedNext()],
    "jumps to the last step": [StepDiagramMessageSchema.PressedStep({ step: 2 })]
  }
})
