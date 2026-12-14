# Changelog

Each `v*` tag deploys the docs to [weft.kndwin.dev](https://weft.kndwin.dev) and publishes the packages to pkg.pr.new. Releases, with install commands, are on [GitHub](https://github.com/kndwin/weft/releases).

## Unreleased

- feat: desktop. Three engines resolve recipes for native desktop windows: `@weft/engine-rune` to Rune style props for `@just-be/effect-rune`, `@weft/engine-gpui` to GPUI style props for `effect-gpui`, and `@weft/engine-swiftui` to SwiftUI style props for `effect-swiftui` on macOS and iOS, with each colour as a light and dark pair. Each has a `Target` for `Recipe.makeOverride` (with a `hover` state and the renderer's own props, such as Rune's Kit fonts, GPUI's style flags or SwiftUI's text styles), returns the container to draw, and lists what it drops.
- feat(components): Button, Text and Stack (`HStack…`, `VStack…`, `StackItem…`) for Rune, GPUI and SwiftUI, and `weft add --platform rune|gpui|swiftui`. Rune's Button is Rune's own Kit button, with the tone as its variant; GPUI's and SwiftUI's take the recipe's whole look.
- docs: a Desktop page under Platforms, with the introduction's login screen drawn by Rune in light and dark, how to install each desktop engine, and what each one returns.
- Effect 4.2.1: Weft is built on `effect@4.2.1` and the matching `@effect/*` packages, which `effect-gpui` needs, and `weft install` installs it.
- Checkbox on the web centres its check mark. It sat low and to the left because the indicator grew to the line height instead of the box.
- Brand themes ship Input and Checkbox recipes for web, iOS/Android and the terminal too: Wispr Flow's underline fields, Ramp's tall filled fields, PostHog's 1.5px olive borders with an ink check on amber, Mercury's pill email field, HQ's square fields, and ink checkboxes for the ink-led brands. The phone and terminal engines now accept an `invalid` state in recipes, so a theme can keep the red error border.
- Brand themes now ship Button recipes for web, iOS/Android and the terminal, matched to each company's live site (Anthropic's ink buttons, Linear's pills, HQ's square uppercase buttons, Stripe's 4px corners, Wispr Flow's 2px ink outline, and so on). The phone and terminal engines pick up a theme's recipe for the same component, and the landing demo's previews follow the theme.
- A theme can replace a recipe outright: `Recipe.makeForTheme(base, "posthog", Web.Target)` keeps the base's class names and scopes its CSS to `[data-theme]`, and `Theme.make({ recipes })` ships it with the theme. PostHog's Button has an ink border and a raised edge that presses down; Stripe's is a borderless gradient pill that lifts on hover, and every other brand theme ships its own Button too (Linear's gradient face, Clay's thick-bordered pills, Grok's ink pills, and so on), with ink text for links and accent kept for primary actions and the current page. The landing demo shows the theme's recipe file in place of the default one. Stripe, Granola, Mercury and Wispr Flow no longer set the control radius to a pill, which rounded inputs, menus and code blocks too.
- docs: the introduction's demo has a template selector: picking Login, Dashboard, Settings, Checkout, Inbox, Kanban board, Product gallery, File explorer or Settings dialog updates its file tree (with the recipes that template uses), code and live preview on every platform. Below it, "Any brand, every template" has a row of theme chips with each theme's logo over the theme sheet.
- feat(components): a `display` font token (`Tokens.Font.Display`) for headings, filled in by every theme, and a `display` flag on Text. Brand themes use it for their serif or display faces (Tiempos/Lora, Quadrant/Newsreader, Instrument Serif).
- docs: the Theming page opens with a theme sheet for the current theme: its logo, colour swatches with hex values, type scale, buttons, radii and spacing. The header and Theme picker show each theme's logo or monogram and accent, and the theme tabs show shadcn, astryx, the picked theme and custom.
- feat(themes): 14 brand themes, each light and dark, in the style of Anthropic, Linear, Notion, PostHog, Whop, Clay, HQ, Stripe, Granola, Lovable, Mercury, Ramp, Grok Build and Wispr Flow (`@weft/theme-<name>`, e.g. `weft theme linear --name brand`). Each takes the brand's canvas, accent, radii, weights and fonts, with a free font after the brand's own. The docs' Theme picker lists them all.
- docs: every terminal and iOS/Android template screen (Effect UI and React) lays out with `HStack`, `VStack`, `StackItem` and `Section` instead of raw `style` objects.
- feat(components): Section takes `grow`, StackItem takes `size: "card"`, and themes have a `card` size (400px on web, 40 cells in the terminal).
- feat(components): terminal and native Stacks get `HStack…`, `VStack…` and `StackItem…` (Effect UI and React), Stack takes `justify: "around"`, `padX` and `padY`, and StackItem takes `even` (equal columns) and `size` (`column`, `sidebar`, `panel`).
- docs: the introduction's demo is styled like Reed's: one card with panes split by lines, a `templates/login` label over a file tree whose rows carry their kind (`recipe`, `override`, `template`, `entry`), the open file's name and kind over its code, and a window bar with platform tabs over the live preview.
- docs: the introduction's demo drops its heading and its own theme and mode buttons, following the theme picked in the header instead, and its three panels resize by dragging the grips on the edges between them.
- docs: the introduction's file tree groups the recipes: `recipes/` holds the shared ones, and `web/`, `terminal/` and `native/` hold each platform's overrides, with the picked platform's highlighted. The tree scrolls sideways in a Scroll Area so whole file names show.
- feat(components): File Tree takes `tags: "start"` to put row tags before the name, and `highlighted` paths to mark rows.
- feat(components): File Tree takes `names: "full"` to show whole file names instead of truncating them; the introduction's file tree uses it and scrolls sideways.
- Effect 4.2: Weft is built on `effect@4.2.0`. Effect UI now ships inside `effect`, so imports are `effect/ui`, `effect/ui/html` and `effect/ui/kit/*` (was `@effect/ui` and `@effect/ui-kit`), and `@effect/ui-opentui`, `@effect/ui-native` and `@effect/ui-devtools` come from npm at 4.2.0. The vendored submodule is gone, and `weft install` and the docs install from npm instead of pkg.pr.new snapshots.
- Dialog, Alert Dialog, Drawer and Popover portal into a `<div>` (Effect UI 4.2's top layer), with `role="dialog"` on the popup.
- Native components set their accessibility state themselves when disabled, so a disabled Switch, Checkbox, Toggle, Tabs, Select, Radio Group, Accordion, Collapsible or Menu item still reports whether it is checked, selected or expanded.
- `@weft/components` lists `@opentui/core` and `@effect/ui-opentui` as optional peers.
- Every package is at 0.0.35, so a `v0.0.35` tag passes the release's version check.
- Docs: template screens for the terminal and for iOS and Android are also written in React (OpenTUI React and React Native), typechecked by their own tsconfigs, and shown on the Templates pages with React picked.
- Docs: with React picked, the introduction shows the Login screen written in React for the terminal (OpenTUI React) and for iOS and Android (React Native), with their entry files.
- docs: the introduction's file tree shows the whole app for the picked platform and renderer: the Login template (`login.ts`, `login.tsx`, `login.tui.ts` or `login.native.ts`), the entry that mounts it (`main.ts`, `main.tsx` or `index.ts`) and the recipes it copies
- feat(components): File Tree, folders that open and close and files you can pick, each row with an optional tag (`@weft/components/file-tree`, `file-tree-react`, `file-tree-schema`), with looms and a docs page
- docs: the introduction's showcase is three columns, a narrow collapsible File Tree of recipe files (one fifth), the picked file's code and the Login template live on the picked platform (two fifths each), stacking on phones
- feat(components): File Tree names end in an ellipsis when they don't fit, with the full name on hover
- docs: the introduction shows the recipe files the Login template copies into `src/components/ui/` (each base recipe and its override for the picked platform) as a file tree beside the code, next to the template rendered live on that platform; the platform picker there and in the header stay in sync, and a theme and mode switch restyles it; the introduction uses the full page width
- feat(components): `LayoutContent` takes `wide` to drop its max width
- docs: with React picked, every component page has a React Usage snippet and every template is a React component, all typechecked `.tsx` files with no Effect UI in sight
- fix(engine-html-css): `ReactStyle.PropsOf` keeps `as` open, so wrappers such as `HStack` render as any element
- feat(components): Menu takes `size: "1"` for a compact popup, sized to its items
- docs: the header's platform menu has icons for Web, Terminal, iOS and Android, and the header menus open compact
- docs: the Web / Terminal / iOS / Android switch moves from tabs on the page to a menu in the header, beside the renderer and theme; on phones those buttons show only their icons
- docs: with React picked, pages read as React-only: the tagline, a React Login template, no Effect UI screen code, and the recipe files sit in Installation's code tabs
- docs: component pages drop the Playground heading and the loom address text; Recipe moves into Installation
- feat(engine-html-css): ReactStyle's `as` prop is typed, so `<Text as="a" href="…">` takes the anchor's props
- build: a `v*` tag must match every package's `version`, or the release stops before publishing
- build: Renovate config with grouped updates, and an `AGENTS.md` (read by `CLAUDE.md`) for coding agents
- docs: `pnpm docs` serves at :5180, like Warp's and Reed's, and the icon is `logo.svg`
- build: Effect 4.1.7, Vite 8.4, Vitest 5.1.2 and oxlint 1.96, the same versions as Warp and Reed, and every `if` takes braces
- build: the docs app is `@weft/docs`
- docs: unknown addresses get a real 404 page, old addresses redirect with a 301, and the home page's title is `weft · a themeable design system`
- feat(loom): the docs canvas is the component and the same timeline as the Loom viewer, with examples in a Select
- feat(loom): the timeline lays messages out one after another, scrolls to follow the playhead, and scrubs message by message
- ci: format, lint, typecheck, tests, the loom check and the docs build run on every pull request and push to `main`
- docs: light or dark follows the system until you pick one
- docs: links to Warp and Reed in the sidebar
- docs: the introduction is laid out like Reed's and Warp's, and the docs move to [weft.kndwin.dev](https://weft.kndwin.dev)
- feat(engine-html-css): `ReactStyle.make(recipe)(Component)` from `@weft/engine-html-css/react-style` turns a recipe into a React component whose variants are typed props, with no `className`
- refactor(engine-html-css): `Element` is now `EffectUIStyle` (`@weft/engine-html-css/effect-ui-style`, `EffectUIStyle.make`). `@weft/engine-html-css/Element` still works as an alias
- refactor: every package import path is kebab-case (`@weft/design-system/token-color`, `@weft/loom/loom-react`, `@weft/cli/weft-config`, …). The PascalCase paths still work as aliases
- feat: every React web component is props only, styled part by part with `ReactStyle.make(recipe, { slot })`. None of them takes `className`
- feat(engine-html-css): `ReactStyle.make` takes `{ slot, forward }` and an `as` prop
- docs: EffectUIStyle and ReactStyle side by side on the Recipes page
- feat: the React Button is built with it: `<Button tone="primary" loading>Save</Button>`, and `ButtonLink` for links
- feat(loom): `@weft/loom/Embed`, a compact live loom (canvas, scenarios, messages, controls and state) for any page, and an optional `LoomLoader` that loads looms on demand
- docs: every component page runs its loom live, for Effect UI and React
- docs: a Loom tab: Overview, Writing a loom, React looms, Playground and timeline, Sketches, Setup and CI. `/system/loom` redirects to `/loom`
- docs: React component pages start with prop-only usage

## v0.0.19

- fix: pnpm 11 needs `blockExoticSubdeps: false` to install from pkg.pr.new, now in Get started, the README and the release notes
- fix: `weft add --platform terminal|native` lists its components again (`v0.0.18` stopped publishing them)
- ci: the release smoke test fails the job when the install fails
- docs: a Loom page under System, with screenshots of the playground and a scenario replay
- feat(loom): the story, scenario, theme, mode and view live in the address, with back and forward
- feat(loom): `view=full` shows only the story, at an optional `width`
- feat(loom): `*.sketch.loom.ts` sketches, and `follow=sketches` to show the newest as files change
- feat: a loom file for every component, copied by `weft add` (`--no-loom` skips it), and shown on each component's page
- feat(cli): `weft install` adds `@weft/loom`, which copied loom files import
- ci: `pnpm test:loom` plays every playground and scenario in a browser before the docs deploy
- feat: React as a second renderer. Every component has a React version styled by the same recipes and themes: web components wrap Base UI, terminal ones use OpenTUI's React renderer, and native ones use React Native
- feat(cli): `renderer: "react"` in `weft.config.ts`, and `--renderer react` on `weft add` and `weft install`
- feat(loom): React looms (`*-react.loom.tsx`, `LoomReact.make`) with an Effect UI | React switch
- docs: an Effect UI | React switch on component pages, and "Use React instead" in Get started
- fix: Effect UI moves to `3fa1e84`, which stops a click in a Loom playground from reaching the component twice
- fix(menu): menus sit at their offset instead of 4px off
- fix(lint): a rule file that won't load fails the lint instead of reporting nothing

## v0.0.18

- chore: release prep — MIT licence, a README for each package, a from-scratch install check on every release, and docs that work on phones and in link previews
- fix(cli): `weft install` adds `@weft/engine-html-css`, which copied components import

## v0.0.17 — 2026-11-30

- Republished the release below.

## v0.0.16 — 2026-11-30

- feat: templates as terminal and phone components, same component names on every platform, and a phone nav ([#18](https://github.com/kndwin/weft/pull/18))

## v0.0.15 — 2026-11-30

- feat: templates on terminal and phones, sidebar fix, terminal components fill their pane ([#17](https://github.com/kndwin/weft/pull/17))

## v0.0.14 — 2026-11-30

- feat: every component on four platforms, real-host tests, interactive previews, docs reorganised ([#16](https://github.com/kndwin/weft/pull/16))

## v0.0.13 — 2026-11-30

- feat: terminal and native versions of 38 components, shown on every docs page ([#15](https://github.com/kndwin/weft/pull/15))

## v0.0.12 — 2026-11-29

- feat: Button platform tabs, and a half-block terminal button ([#14](https://github.com/kndwin/weft/pull/14))

## v0.0.11 — 2026-11-29

- feat: Button on every platform, and themed scrolling everywhere ([#13](https://github.com/kndwin/weft/pull/13))

## v0.0.10 — 2026-11-29

- feat!: native engine, StepDiagram, and ScrollArea in the docs ([#12](https://github.com/kndwin/weft/pull/12))

## v0.0.9 — 2026-11-29

- feat!: PascalCase token members, Engines tab, and Radix colours in the theme panel ([#11](https://github.com/kndwin/weft/pull/11))

## v0.0.8 — 2026-11-29

- feat!: portable recipes with engine overrides, and a terminal engine ([#10](https://github.com/kndwin/weft/pull/10))

## v0.0.7 — 2026-11-29

- feat!: split the docs into Components and System, and number the size scales ([#9](https://github.com/kndwin/weft/pull/9))

## v0.0.6 — 2026-11-28

- feat: weft install, components.json, installable custom themes, an LLMs page and Markdown for every page ([#6](https://github.com/kndwin/weft/pull/6))

## v0.0.5 — 2026-11-28

- feat: publish to pkg.pr.new, themes as layers, and a theme popover ([#5](https://github.com/kndwin/weft/pull/5))

## v0.0.4 — 2026-11-28

- feat(cli): weft add, and a Get started guide where you own the components ([#4](https://github.com/kndwin/weft/pull/4))

## v0.0.3 — 2026-11-28

- feat(docs): code previews, a Get started guide and a text-only introduction ([#3](https://github.com/kndwin/weft/pull/3))

## v0.0.2 — 2026-11-28

- refactor!: rename to Weft, add logo, rework the docs theme panel, add page templates ([#2](https://github.com/kndwin/weft/pull/2))

## v0.0.1 — 2026-11-27

- First release ([#1](https://github.com/kndwin/weft/pull/1))
