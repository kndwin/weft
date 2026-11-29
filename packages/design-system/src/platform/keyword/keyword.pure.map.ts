import type { MapKeywordToPascalCaseInput } from "./keyword.schema.ts"

type Capitalized<S extends string> = S extends `${infer Head}${infer Tail}` ? `${Uppercase<Head>}${Tail}` : S

export type PascalCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Capitalized<Head>}${PascalCase<Tail>}`
  : S extends `${infer Head}_${infer Tail}`
    ? `${Capitalized<Head>}${PascalCase<Tail>}`
    : Capitalized<S>

export const mapKeywordToPascalCase = ({ value }: MapKeywordToPascalCaseInput): string =>
  value
    .split(/[-_]/)
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join("")
