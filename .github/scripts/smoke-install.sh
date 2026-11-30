#!/usr/bin/env bash
# Installs a Weft release into a new app the way Get started does, then builds it.
# Usage: smoke-install.sh <commit> [dir]
set -euo pipefail
release="$1"
effect_ui="$(sed -n 's/^export const effectUiCommit = "\(.*\)"$/\1/p' "$(dirname "$0")/../../packages/cli/src/feature/install/install.constant.ts")"
dir="${2:-$(mktemp -d)}"
mkdir -p "$dir/src"
cd "$dir"

cat > package.json <<'EOF'
{ "name": "my-app", "private": true, "type": "module", "scripts": { "dev": "vite", "build": "vite build" } }
EOF

echo "blockExoticSubdeps: false" > pnpm-workspace.yaml
pnpm add -D "https://pkg.pr.new/kndwin/weft/@weft/cli@$release"
pnpm weft install
pnpm weft add button text stack layout
pnpm weft theme shadcn --name brand

cat > index.html <<'EOF'
<!doctype html>
<html lang="en">
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
EOF

cat > src/main.ts <<'EOF'
import "./brand.theme.ts"
import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { App } from "./app.component.ts"

const root = document.getElementById("root")!
BrowserHost.mount(App, {}, root).pipe(Layer.launch, Effect.runFork)
EOF

cat > src/app.component.ts <<'EOF'
import { Button } from "@/components/ui/button"
import { Layout, LayoutContent } from "@/components/ui/layout"
import { VStack } from "@/components/ui/stack"
import { Text } from "@/components/ui/text"
import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"

const Msg = UiSchema.TaggedEnum({ Pressed: {} })

export const App = Html.component({ name: "App", model: Schema.Number, message: Msg }).make({
  init: () => 0,
  update: { Pressed: ($) => $.model + 1 },
  view: (h, count) =>
    Layout(h.div).children(
      LayoutContent(h.main).children(
        VStack(h.div, { gap: "3", align: "start" }).children(
          Text(h.h1, { size: "6", weight: "semibold" }).children("Hello, Weft"),
          Button(h, { tone: "primary", onPress: Msg.Pressed(), children: `Pressed ${count} times` })
        )
      )
    )
})
EOF

pnpm add @opentui/core \
  "https://pkg.pr.new/Effect-TS/ui/@effect/ui-opentui@$effect_ui" \
  "https://pkg.pr.new/kndwin/weft/@weft/engine-tui@$release" \
  "https://pkg.pr.new/kndwin/weft/@weft/theme-shadcn@$release"
pnpm weft add switch --platform terminal

pnpm exec tsc -p tsconfig.json
pnpm build

echo "| file | bytes | gzip |"
echo "| :--- | ---: | ---: |"
for file in dist/assets/*; do
  echo "| $(basename "$file") | $(wc -c < "$file") | $(gzip -9c "$file" | wc -c) |"
done
