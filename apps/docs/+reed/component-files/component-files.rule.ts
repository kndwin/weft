import * as Rule from "@kndwin/reed/Rule"
import * as RuleDescription from "@kndwin/reed/RuleDescription"
import * as RuleExample from "@kndwin/reed/RuleExample"
import { ComponentFileKind } from "./component.rule-file-kind.ts"
import { ReactExampleFileKind } from "./-react-component.rule-file-kind.ts"
import { ReactNativeScreenFileKind } from "./-react-native-component.rule-file-kind.ts"
import { ReactTuiScreenFileKind } from "./-react-tui-component.rule-file-kind.ts"
import { AppComponentLint } from "./app-component.rule-lint.ts"
import { ExampleMetadataLint } from "./example-metadata.rule-lint.ts"

export const ComponentFilesRule = Rule.make({
  id: "component-files",
  description: RuleDescription.make({
    title: "App component files",
    category: "Weft components",
    summary:
      "In an app, a `*.component.ts` file exports an `Html.component`: the app's own stateful UI, built from `@weft/components`.",
    points: [
      "Apps don't define styled primitives or view helpers for others to reuse; those belong in `@weft/components` (see its `component-files`).",
      "Docs examples, `src/platform/example/catalog/<page>/<name>.component.ts`, are found by `registry.constant.ts`, so each one also exports `default` (the example's `Html.component`), `title` (the heading shown above it) and `order` (its place on the page).",
      "A template's React screens for the terminal and for iOS and Android are `src/platform/platforms/screens/<template>-react-tui.component.tsx` and `<template>-react-native.component.tsx`. They are typechecked by `tsconfig.react-tui.json` and `tsconfig.react-native.json`, since OpenTUI's JSX and React Native can't share the web project."
    ],
    examples: [
      RuleExample.make({
        title: "app component",
        file: "apps/docs/src/platform/app/docs.component.ts",
        code: `
          import { Html } from "@effect/ui/html"
          export const Docs = Html.component({ name: "Docs" })
        `
      }),
      RuleExample.make({
        title: "docs example",
        file: "apps/docs/src/platform/example/catalog/rule-test/sizes.component.ts",
        code: `
          import { Html } from "@effect/ui/html"

          export const title = "Sizes"
          export const order = 1

          export default Html.component({ name: "Sizes" })
        `
      }),
      RuleExample.make({
        title: "a view function",
        file: "apps/docs/src/platform/app/badge.component.ts",
        code: `export const Badge = (h: { span: unknown }) => h.span`,
        flags: AppComponentLint
      }),
      RuleExample.make({
        title: "an example without its title and order",
        file: "apps/docs/src/platform/example/catalog/rule-test/untitled.component.ts",
        code: `
          import { Html } from "@effect/ui/html"

          export default Html.component({ name: "Untitled" })
        `,
        flags: ExampleMetadataLint
      })
    ]
  }),
  fileKinds: [ComponentFileKind, ReactExampleFileKind, ReactTuiScreenFileKind, ReactNativeScreenFileKind],
  appliesTo: [ComponentFileKind],
  linting: [AppComponentLint, ExampleMetadataLint]
})
