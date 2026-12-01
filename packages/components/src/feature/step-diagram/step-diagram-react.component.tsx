import { Button as BaseButton } from "@base-ui/react/button"
import type * as Recipe from "@weft/design-system/Recipe"
import { composeClassName, getRecipeClasses } from "@weft/engine-html-css/Classes"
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
  className,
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
  readonly className?: string | undefined
}) => {
  const classes = getRecipeClasses({ recipe: StepDiagramWebRecipe, props })
  const button = getRecipeClasses({ recipe: ButtonWebRecipe, props: { tone: "ghost", size: "1" } })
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
    <figure className={composeClassName({ parts: [classes.root, className] })} style={{ margin: 0 }}>
      <div className={classes.header}>
        <figcaption className={classes.title}>{title}</figcaption>
        <span className={classes.counter} aria-live="polite">{`${step}/${steps.length}`}</span>
      </div>
      <div className={classes.canvas} style={{ aspectRatio: `${width} / ${height}` }}>
        <svg className={classes.edges} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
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
        </svg>
        {nodes.map((node) => (
          <div
            key={node.id}
            className={classes.node}
            data-active={flag(activeNodes.includes(node.id))}
            data-muted={flag(node.muted === true)}
            style={{ left: percent(node.x, width), top: percent(node.y, height) }}
          >
            <span className={classes.nodeLabel}>{node.label}</span>
            {Match.value(node.caption).pipe(
              Match.when(undefined, () => null),
              Match.orElse((caption) => <span className={classes.nodeCaption}>{caption}</span>)
            )}
          </div>
        ))}
      </div>
      <div className={classes.track} role="group" aria-label="Steps">
        {steps.map((_, index) => (
          <button
            key={index}
            type="button"
            className={classes.segment}
            aria-label={`Step ${index + 1}`}
            aria-current={Match.value(index + 1 === step).pipe(
              Match.when(true, () => "step" as const),
              Match.orElse(() => undefined)
            )}
            data-done={flag(index < step)}
            onClick={() => goTo(index + 1)}
          />
        ))}
      </div>
      <div className={classes.footer}>
        <p className={classes.caption} aria-live="polite">
          {current?.caption ?? idle}
        </p>
        <div className={classes.controls}>
          <BaseButton
            className={button.root}
            disabled={step === 0}
            aria-label="Previous step"
            onClick={() => goTo(step - 1)}
          >
            ←
          </BaseButton>
          <BaseButton
            className={button.root}
            disabled={step === steps.length}
            aria-label="Next step"
            onClick={() => goTo(step + 1)}
          >
            →
          </BaseButton>
        </div>
      </div>
    </figure>
  )
}
