import type { GetTerminalVarsInput } from "./platforms.schema.ts"

export const getTerminalVars = ({ vars, cells }: GetTerminalVarsInput) => ({ ...vars, ...cells })
