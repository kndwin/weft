import { Match } from "effect"
import { getChildSpecimens } from "./platforms.pure.ts"
import type { PlatformEntry, Specimen } from "./platforms.schema.ts"

const modules = import.meta.glob<{ readonly Platform: PlatformEntry }>("./catalog/*.view.ts", { eager: true })

export const WithChildren = (
  h: never,
  look: { readonly theme: { readonly vars: unknown } },
  props: Specimen,
  side: "tui" | "native"
): Specimen => ({
  ...props,
  children: getChildSpecimens({ specimen: props }).flatMap((child) =>
    Match.value(modules[`./catalog/${child.component}.view.ts`]?.Platform[side]).pipe(
      Match.when(undefined, () => []),
      Match.orElse((renderer) => [renderer.render(h, look, child.props)])
    )
  )
})
