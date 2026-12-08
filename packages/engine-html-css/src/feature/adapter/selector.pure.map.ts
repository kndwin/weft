import { Record } from "effect"
import { type Breakpoint, breakpoints, type Decl, pseudoSelectors } from "../../platform/web/web.constant.ts"
import type { MapSlotRuleToSelectorsInput } from "./adapter.schema.ts"
import * as UnknownState from "./unknown-state.make.ts"

const getSelector = ({
  partStates,
  state
}: {
  readonly partStates: Readonly<Record<string, string>>
  readonly state: string
}): string => {
  const selector = partStates[state] ?? (pseudoSelectors as Readonly<Record<string, string>>)[state]
  if (selector === undefined) {
    throw UnknownState.make(state)
  }
  return `&${selector}`
}

export const mapSlotRuleToSelectors = ({
  rule,
  partStates
}: MapSlotRuleToSelectorsInput): {
  readonly decl: Readonly<Record<string, unknown>>
  readonly selectors: Readonly<Record<string, Decl>>
  readonly media: Readonly<Record<string, Decl>>
} => {
  const { states, media, ...decl } = (rule ?? {}) as Readonly<Record<string, unknown>> & {
    readonly states?: Readonly<Record<string, Decl>>
    readonly media?: Readonly<Record<string, Decl>>
  }
  return {
    decl,
    selectors: Record.mapKeys(states ?? {}, (state) => getSelector({ partStates, state })),
    media: Record.mapKeys(media ?? {}, (name) => breakpoints[name as Breakpoint])
  }
}
