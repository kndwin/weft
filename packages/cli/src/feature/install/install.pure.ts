import { Array, Match, Option } from "effect"
import type { PackageManager } from "../../platform/config/config.schema.ts"
import {
  effectUiBase,
  effectUiCommit,
  effectVersion,
  reactPackages,
  reactTypes,
  weftBase,
  weftConfig
} from "./install.constant.ts"
import type {
  GetInstallCommandsInput,
  GetPackageManagerInput,
  GetReleaseInput,
  GetWeftConfigInput
} from "./install.schema.ts"

const lockfiles: ReadonlyArray<readonly [string, PackageManager]> = [
  ["pnpm-lock.yaml", "pnpm"],
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["yarn.lock", "yarn"],
  ["package-lock.json", "npm"]
]

const agents: ReadonlyArray<PackageManager> = ["pnpm", "bun", "yarn", "npm"]

export const getPackageManager = ({
  configured,
  lockfiles: present,
  userAgent
}: GetPackageManagerInput): PackageManager =>
  Option.getOrElse(
    Option.firstSomeOf([
      Option.fromNullishOr(configured),
      Option.map(
        Array.findFirst(lockfiles, ([file]) => present.includes(file)),
        ([, manager]) => manager
      ),
      Array.findFirst(agents, (agent) => (userAgent ?? "").startsWith(`${agent}/`))
    ]),
    (): PackageManager => "npm"
  )

export const getRelease = ({ componentsSpecifier }: GetReleaseInput): Option.Option<string> =>
  Option.fromNullishOr(/^https:\/\/pkg\.pr\.new\/.*@weft\/components@([\w.-]+)$/.exec(componentsSpecifier)?.[1])

export const getInstallCommands = ({
  packageManager,
  release,
  renderer
}: GetInstallCommandsInput): ReadonlyArray<ReadonlyArray<string>> => {
  const add = Match.value(packageManager).pipe(
    Match.when("npm", () => ["npm", "install"]),
    Match.orElse((manager) => [manager, "add"])
  )
  const weft = [`${weftBase}/design-system@${release}`, `${weftBase}/engine-html-css@${release}`]
  const tools = [
    "vite@^8",
    "typescript",
    `${weftBase}/vite@${release}`,
    `${weftBase}/loom@${release}`,
    `${weftBase}/cli@${release}`
  ]
  return Match.value(renderer).pipe(
    Match.when("react", () => [
      [...add, `effect@${effectVersion}`, ...reactPackages, ...weft],
      [...add, "-D", ...reactTypes, `${effectUiBase}/ui@${effectUiCommit}`, ...tools]
    ]),
    Match.orElse(() => [
      [
        ...add,
        `effect@${effectVersion}`,
        `${effectUiBase}/ui@${effectUiCommit}`,
        `${effectUiBase}/ui-kit@${effectUiCommit}`,
        ...weft
      ],
      [...add, "-D", `${effectUiBase}/ui-devtools@${effectUiCommit}`, ...tools]
    ])
  )
}

export const getWeftConfig = ({ renderer }: GetWeftConfigInput): string =>
  weftConfig.replace('platforms: ["web"]', `platforms: ["web"],\n  renderer: "${renderer}"`)
