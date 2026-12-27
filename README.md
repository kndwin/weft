<p align="center">
  <img src="tools/assets/logo.svg" alt="" width="96" height="96" />
</p>

<h1 align="center">Weft</h1>

<p align="center">
  A themeable design system for <a href="https://effect.website"><code>effect/ui</code></a>, styled at build time.
  <br />
  <a href="https://weft.kndwin.dev"><strong>Docs</strong></a> ·
  <a href="https://weft.kndwin.dev/guide/get-started">Get started</a> ·
  <a href="https://weft.kndwin.dev/system">How it works</a>
</p>

Components are styled against a token contract, and a theme fills that contract in. Like shadcn,
you copy the components into your app and own them. A component's look is a recipe of typed,
portable values that knows no engine: the web engine compiles it to static CSS at build time, and a
terminal engine renders the same recipe with OpenTUI.

Weft sits beside [Warp](https://github.com/kndwin/warp), an Effect-native sync engine;
[Will](https://github.com/kndwin/will), commands, events and reactions; [Reed](https://github.com/kndwin/reed),
conventions as code; and [Plan](https://plan.kndwin.dev), a language for specifying an app on them before it is built.

## Install

Weft isn't on npm yet. Each `v*` release is published to [pkg.pr.new](https://pkg.pr.new), addressed by the release's commit. Add the CLI from a release, and it installs the rest at the same release:

```bash
echo "blockExoticSubdeps: false" >> pnpm-workspace.yaml   # pnpm 11 only
pnpm add -D https://pkg.pr.new/kndwin/weft/@weft/cli@<commit>
pnpm weft install
```

[Get started](https://weft.kndwin.dev/guide/get-started) has the command for the latest release. Then copy in components and start a theme:

```bash
pnpm weft add button dialog stack
pnpm weft theme shadcn --name brand
```

`weft.config.ts` sets where components and themes go, and which themes Loom shows. In dev, the Vite plugin serves Loom at `/__weft/loom`: a playground and message scenarios for each component's `*.loom.ts`. For coding agents, the docs serve [`llms.txt`](https://weft.kndwin.dev/llms.txt), and every page is available as Markdown.

## Size

Measured on the Get started app (Button, Text, Stack, Layout and a theme), built with Vite against the `v0.0.17` release:

|                                   |       JS | JS gzip |     CSS | CSS gzip |
| :-------------------------------- | -------: | ------: | ------: | -------: |
| the same app in plain `effect/ui` | 176.8 kB | 61.2 kB |       — |        — |
| with Weft                         | 183.9 kB | 63.9 kB | 10.4 kB |   3.3 kB |

So Weft adds about 7 kB of JS (under 3 kB gzipped): recipes become static CSS at build time, and at runtime the engine only picks class names. Each release's publish job rebuilds this app from the published packages and lists its bundle in the job summary.

## Packages

| package                 | what it is                                                         |
| :---------------------- | :----------------------------------------------------------------- |
| `@weft/design-system`   | token kinds, `Theme`, `Variant`, `Recipe` and typed `Style` values |
| `@weft/vite`            | the Vite plugin: compiles recipes at build time, serves Loom       |
| `@weft/engine-html-css` | the web engine: compiles recipes to CSS                            |
| `@weft/engine-tui`      | the terminal engine: resolves recipes to OpenTUI styles            |
| `@weft/loom`            | Loom: `Loom.make` for `*.loom.ts`, and its viewer                  |
| `@weft/cli`             | `weft install`, `weft add` and `weft theme`                        |
| `@weft/components`      | the components as source, which `weft add` copies from             |
| `@weft/theme-*`         | the shadcn and astryx themes, which `weft theme` starts from       |

## Apps

| app         | what it is                                                                                                              |
| :---------- | :---------------------------------------------------------------------------------------------------------------------- |
| `apps/docs` | the docs at [weft.kndwin.dev](https://weft.kndwin.dev): effect-ui, styled with weft, with Loom at `/__weft/loom` in dev |

## Develop

Effect UI comes from `effect` (`effect/ui`), with `@effect/ui-opentui` and `@effect/ui-native` from npm. Scripts run on Bun, which is installed as a dev dependency.

```bash
git clone https://github.com/kndwin/weft
pnpm install
pnpm docs            # the docs, at http://localhost:5180, with Loom at /__weft/loom
pnpm reed dev        # browse the rules, where they apply and what they find
pnpm run ci          # format, lint, typecheck, tests, rule tests, looms and build
```

- Conventions are [Reed](https://github.com/kndwin/reed) rules: one flat `+reed/<rule>/` folder each. `pnpm lint`
  runs the lints through oxlint (`ReedOxlint`) and `reed check`, and `pnpm test:rules` runs every rule's examples
  (`reed test`). Reed checks each package's `src/`, plus config files and the rule files themselves
  (`workspace.include`). `pnpm reed docs` serves the rules as a handbook.
- The docs are laid out like Warp's and Reed's: the introduction is `/`, and every other page is at
  `/<area>/<page>`. Guide comes first, split into Start, Concepts and Tooling.
- Commits and PR titles follow [Conventional Commits](https://www.conventionalcommits.org/), checked by a pre-push
  hook and in CI.
- To release, set every package's `version`, then push a `v<version>` tag; the release fails if they don't match.
  The tag runs CI and deploys the docs to Cloudflare with Alchemy. That needs the `CLOUDFLARE_API_TOKEN`
  and `CLOUDFLARE_ACCOUNT_ID` secrets, and the `kndwin.dev` zone in that account.
- Pushing a `v*` tag also publishes the packages to pkg.pr.new, installs them into a new app with
  `.github/scripts/smoke-install.sh`, and adds the install command to the GitHub release.
- [Renovate](https://docs.renovatebot.com) opens grouped dependency updates on Mondays (`.github/renovate.json`).
- [AGENTS.md](AGENTS.md) sums up the layout and conventions for coding agents.
- [CHANGELOG.md](CHANGELOG.md) lists every release.

## License

[MIT](LICENSE)
