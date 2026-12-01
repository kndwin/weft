import { Button as BaseButton } from "@base-ui/react/button"
import type * as Recipe from "@weft/design-system/recipe"
import * as ReactStyle from "@weft/engine-html-css/react-style"
import { Match } from "effect"
import { useState } from "react"
import { ButtonWebRecipe } from "../../platform/button/button.component.recipe.web.ts"
import * as Tokens from "../../platform/token/contract.token.ts"
import { StepDiagramWebRecipe } from "./step-diagram.component.recipe.web.ts"
import { getClampedStep, getEdgeKey, getEdgePath } from "./step-diagram.pure.ts"
import type { StepDiagramEdge, StepDiagramNode, StepDiagramStep } from "./step-diagram.schema.ts"

const flag = (on: boolean) =>
  Match.value(on).pipe(
    Match.when(true, () => ""),
    Match.orElse(() => undefined)
  )

const percent = (value: number, total: number) => `${Math.round((value / total) * 10000) / 100}%`

const Root = ReactStyle.make(StepDiagramWebRecipe)("figure")
const Header = ReactStyle.make(StepDiagramWebRecipe, { slot: "header" })("div")
const Title = ReactStyle.make(StepDiagramWebRecipe, { slot: "title" })("figcaption")
const Counter = ReactStyle.make(StepDiagramWebRecipe, { slot: "counter" })("span")
const Canvas = ReactStyle.make(StepDiagramWebRecipe, { slot: "canvas" })("div")
const Edges = ReactStyle.make(StepDiagramWebRecipe, { slot: "edges" })("svg")
const Node = ReactStyle.make(StepDiagramWebRecipe, { slot: "node" })("div")
const NodeLabel = ReactStyle.make(StepDiagramWebRecipe, { slot: "nodeLabel" })("span")
const NodeCaption = ReactStyle.make(StepDiagramWebRecipe, { slot: "nodeCaption" })("span")
const Track = ReactStyle.make(StepDiagramWebRecipe, { slot: "track" })("div")
const Segment = ReactStyle.make(StepDiagramWebRecipe, { slot: "segment" })("button")
const Footer = ReactStyle.make(StepDiagramWebRecipe, { slot: "footer" })("div")
const Caption = ReactStyle.make(StepDiagramWebRecipe, { slot: "caption" })("p")
const Controls = ReactStyle.make(StepDiagramWebRecipe, { slot: "controls" })("div")
const ControlButton = ReactStyle.make(ButtonWebRecipe)(BaseButton)

export const StepDiagramReact = ({
  title,
  idle,
  width,
  height,
  nodes,
  edges,
  steps,
  step: controlledStep,
  defaultStep = 0,
  onStepChange,
  ...props
}: Recipe.Props<typeof StepDiagramWebRecipe> & {
  readonly title: string
  readonly idle: string
  readonly width: number
  readonly height: number
  readonly nodes: ReadonlyArray<StepDiagramNode>
  readonly edges: ReadonlyArray<StepDiagramEdge>
  readonly steps: ReadonlyArray<StepDiagramStep>
  readonly step?: number | undefined
  readonly defaultStep?: number | undefined
  readonly onStepChange?: ((step: number) => void) | undefined
}) => {
  const [uncontrolledStep, setUncontrolledStep] = useState(defaultStep)
  const step = controlledStep ?? uncontrolledStep
  const goTo = (next: number) => {
    const clamped = getClampedStep({ step: next, count: steps.length })
    setUncontrolledStep(clamped)
    onStepChange?.(clamped)
  }
  const current = steps[step - 1]
  const activeNodes = current?.nodes ?? []
  const activeEdges = current?.edges ?? []
  const byId = new Map(nodes.map((node) => [node.id, node] as const))
  return (
    <Root {...props} style={{ margin: 0 }}>
      <Header>
        <Title>{title}</Title>
        <Counter aria-live="polite">{`${step}/${steps.length}`}</Counter>
      </Header>
      <Canvas style={{ aspectRatio: `${width} / ${height}` }}>
        <Edges viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {edges.flatMap((edge) => {
            const from = byId.get(edge.from)
            const to = byId.get(edge.to)
            if (from === undefined || to === undefined) {
              return []
            }
            const key = getEdgeKey(edge)
            const active = activeEdges.includes(key)
            return [
              <path
                key={key}
                d={getEdgePath({ from, to, shape: edge.shape ?? "straight" })}
                style={{
                  fill: "none",
                  stroke: Match.value(active).pipe(
                    Match.when(true, () => `${Tokens.Accent({ value: 9 })}`),
                    Match.orElse(() => `${Tokens.Gray({ value: 7 })}`)
                  ),
                  strokeWidth: Match.value(active).pipe(
                    Match.when(true, () => "2.5"),
                    Match.orElse(() => "1.5")
                  ),
                  vectorEffect: "non-scaling-stroke",
                  strokeDasharray: Match.value(edge.dashed === true).pipe(
                    Match.when(true, () => "4 4"),
                    Match.orElse(() => undefined)
                  )
                }}
              />
            ]
          })}
        </Edges>
        {nodes.map((node) => (
          <Node
            key={node.id}
            data-active={flag(activeNodes.includes(node.id))}
            data-muted={flag(node.muted === true)}
            style={{ left: percent(node.x, width), top: percent(node.y, height) }}
          >
            <NodeLabel>{node.label}</NodeLabel>
            {Match.value(node.caption).pipe(
              Match.when(undefined, () => null),
              Match.orElse((caption) => <NodeCaption>{caption}</NodeCaption>)
            )}
          </Node>
        ))}
      </Canvas>
      <Track role="group" aria-label="Steps">
        {steps.map((_, index) => (
          <Segment
            key={index}
            type="button"
            aria-label={`Step ${index + 1}`}
            aria-current={Match.value(index + 1 === step).pipe(
              Match.when(true, () => "step" as const),
              Match.orElse(() => undefined)
            )}
            data-done={flag(index < step)}
            onClick={() => goTo(index + 1)}
          />
        ))}
      </Track>
      <Footer>
        <Caption aria-live="polite">{current?.caption ?? idle}</Caption>
        <Controls>
          <ControlButton
            tone="ghost"
            size="1"
            disabled={step === 0}
            aria-label="Previous step"
            onClick={() => goTo(step - 1)}
          >
            ←
          </ControlButton>
          <ControlButton
            tone="ghost"
            size="1"
            disabled={step === steps.length}
            aria-label="Next step"
            onClick={() => goTo(step + 1)}
          >
            →
          </ControlButton>
        </Controls>
      </Footer>
    </Root>
  )
}
