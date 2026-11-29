import type { IsHexColorInput } from "./customize.schema.ts"

export const isHexColor = ({ value }: IsHexColorInput): boolean => /^#[0-9a-f]{6}$/i.test(value ?? "")
