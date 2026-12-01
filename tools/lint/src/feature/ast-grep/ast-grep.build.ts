import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Array, Console, Data, Effect, FileSystem, Match, Path, Schema, Stream } from "effect"
import { ChildProcess, ChildProcessSpawner } from "effect/process"
import { scanRuleFiles, repoRoot } from "../../platform/discover/discover.build.ts"
import { kinds } from "../../platform/kind/kinds.constant.ts"
import { isInScope } from "../../platform/kind/kinds.pure.predicate.ts"
import { mapRuleFileToRuleKind, mapRuleFileToScope } from "../../platform/kind/kinds.pure.map.ts"
import { AstGrepOutputSchema, type Finding } from "./ast-grep.schema.ts"

const isTsSuffix = (suffix: string) => suffix.endsWith(".ts")

const isTsxSuffix = (suffix: string) => suffix.endsWith(".tsx")

const writeTsxRule = Effect.fn("lint/ast-grep/writeTsxRule")(function* (ruleFile: string) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const source = yield* fs.readFileString(ruleFile)
  const target = path.join(path.dirname(ruleFile), `.${path.basename(ruleFile, ".yml")}.tsx.yml`)
  yield* fs.writeFileString(target, source.replaceAll(/^language: TypeScript$/gm, "language: Tsx"))
  yield* Effect.addFinalizer(() => fs.remove(target).pipe(Effect.ignore))
  return target
})

export class RuleFileError extends Data.TaggedError("RuleFileError")<{
  readonly ruleFile: string
  readonly message: string
}> {}

const scanRule = Effect.fn("lint/ast-grep/scanRule")(function* (
  ruleFile: string,
  suffixes: ReadonlyArray<string>,
  only?: ReadonlyArray<string>
) {
  const path = yield* Path.Path
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner
  const dir = mapRuleFileToScope({ ruleFile })
  const targets = Match.value(only).pipe(
    Match.when(undefined, () => ["."]),
    Match.orElse((files) =>
      Array.map(
        Array.filter(files, (f) => isInScope({ ruleFile: ruleFile, file: f })),
        (f) => path.relative(dir, f)
      )
    )
  )
  if (targets.length === 0 || suffixes.length === 0) return []
  const globs = Array.flatMap(suffixes, (s) => ["--globs", `**/*${s}`])
  const handle = yield* spawner.spawn(
    ChildProcess.make(
      path.join(repoRoot, "node_modules", ".bin", "ast-grep"),
      [
        "scan",
        "--rule",
        ruleFile,
        ...globs,
        "--globs",
        "!**/node_modules/**",
        "--globs",
        "!vendor/**",
        "--json=compact",
        ...targets
      ],
      { cwd: dir }
    )
  )
  const [output, errors, exitCode] = yield* Effect.all(
    [
      Stream.mkString(Stream.decodeText(handle.stdout)),
      Stream.mkString(Stream.decodeText(handle.stderr)),
      handle.exitCode
    ],
    { concurrency: "unbounded" }
  )
  if (exitCode > 1)
    return yield* Effect.fail(
      new RuleFileError({ ruleFile, message: `ast-grep exited with ${exitCode}:\n${errors.trim()}` })
    )
  const found = yield* Schema.decodeUnknownEffect(AstGrepOutputSchema)(output.trim() || "[]")
  return Array.filter(
    Array.map(found, (m): Finding => ({
      ruleId: m.ruleId,
      file: path.join(dir, m.file),
      line: m.range.start.line + 1,
      message: m.message
    })),
    (m) => isInScope({ ruleFile: ruleFile, file: m.file })
  )
})

export const scan = Effect.fn("lint/ast-grep/scan")(function* (only?: ReadonlyArray<string>) {
  const rules = yield* scanRuleFiles("yml")
  const found = yield* Effect.forEach(rules, (ruleFile) =>
    Effect.scoped(
      Effect.gen(function* () {
        const suffixes = kinds[mapRuleFileToRuleKind({ ruleFile })] ?? []
        const tsSuffixes = Array.filter(suffixes, isTsSuffix)
        const tsxSuffixes = Array.filter(suffixes, isTsxSuffix)
        const ts = yield* scanRule(ruleFile, tsSuffixes, only)
        if (tsxSuffixes.length === 0) return ts
        const tsx = yield* scanRule(yield* writeTsxRule(ruleFile), tsxSuffixes, only)
        return [...ts, ...tsx]
      })
    )
  )
  return { rules: rules.length, matches: Array.flatten(found) }
})

const main = Effect.gen(function* () {
  const path = yield* Path.Path
  const { rules, matches } = yield* scan()
  for (const m of matches)
    yield* Console.log(`${path.relative(repoRoot, m.file)}:${m.line}: error ${m.ruleId}: ${m.message}`)
  yield* Console.log(`ast-grep: ${matches.length} problem(s) from ${rules} rule file(s)`)
  if (matches.length > 0) yield* Effect.sync(() => (process.exitCode = 1))
})

const reportRuleFileError = (error: RuleFileError) =>
  Effect.gen(function* () {
    const path = yield* Path.Path
    yield* Console.error(`${path.relative(repoRoot, error.ruleFile)}: the rule file won't load. ${error.message}`)
    yield* Effect.sync(() => (process.exitCode = 1))
  })

if (import.meta.main)
  BunRuntime.runMain(
    main.pipe(Effect.catchTag("RuleFileError", reportRuleFileError), Effect.provide(BunServices.layer))
  )
