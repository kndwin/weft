import type { PlatformRenderer } from "../platforms.schema.ts"

export const make =
  <Model>(screen: {
    readonly initial: Model
    readonly view: (h: never, model: Model) => unknown
  }): PlatformRenderer["render"] =>
  (h, look) =>
    screen.view(
      Object.assign(Object.create(h), { props: { look } }) as never,
      screen.initial
    )
