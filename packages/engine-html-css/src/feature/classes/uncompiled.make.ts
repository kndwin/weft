import { Data } from "effect"

export class UncompiledRecipeError extends Data.TaggedError("UncompiledRecipeError")<{ readonly kit: string }> {
  override get message() {
    return `${this.kit}: this recipe wasn't compiled. Add makePlugin({ adapter: "@weft/engine-html-css/adapter" }) from @weft/engine-html-css/vite to the Vite config.`
  }
}

export const make = (kit: string) => new UncompiledRecipeError({ kit })
