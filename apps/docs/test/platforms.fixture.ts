import type { PlatformEntry, Specimen } from "../src/platform/platforms/platforms.schema.ts"

const modules = import.meta.glob<PlatformEntry>("../src/platform/platforms/catalog/*.view.ts", {
  eager: true,
  import: "Platform"
})

export const entries = Object.entries(modules)
  .map(([path, entry]) => ({ id: path.replace(/^.*\/([^/]+)\.view\.ts$/, "$1"), entry }))
  .toSorted((a, b) => a.id.localeCompare(b.id))

const labelKeys = new Set(["label", "title", "trigger", "name"])

const groupKeys = ["items", "links", "menus", "rows"]

const collectLabels = (value: unknown, key: string): ReadonlyArray<string> => {
  if (typeof value === "string") {
    if (labelKeys.has(key) && value.trim().length > 0) {
      return [value]
    }
    return []
  }
  if (Array.isArray(value)) {
    return value.flatMap((item) => collectLabels(item, key))
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value)
      .filter(([k]) => !("glyph" in value && k === "label"))
      .flatMap(([k, v]) => collectLabels(v, k))
  }
  return []
}

export const collectVisibleLabels = (specimen: Specimen): ReadonlyArray<string> => {
  const isGroup = groupKeys.some((key) => key in specimen)
  return Object.entries(specimen)
    .filter(([key]) => key !== "name" && !(isGroup && key === "label"))
    .flatMap(([key, value]) => collectLabels(value, key))
}
