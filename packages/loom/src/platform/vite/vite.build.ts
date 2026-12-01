import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { createRequire } from "node:module"
import { Match } from "effect"
import { join, relative, resolve } from "node:path"
import { type Plugin, runnerImport, type ViteDevServer } from "vite"
import { mapGlobToRegExp } from "./vite.pure.map.ts"
import { getEntrySource, getExportOrder, getGlobBase, getIsLoomFile, getIsSketch, getPageHtml } from "./vite.pure.ts"

const virtualId = "virtual:weft/loom"
const resolvedId = `\u0000${virtualId}`
const defaultInclude = ["src/**/*.loom.ts", "src/**/*.loom.tsx"]
const reactDeps = ["react", "react/jsx-runtime", "react/jsx-dev-runtime", "react-dom", "react-dom/client"]

const isResolvable = (root: string, id: string) => {
  try {
    createRequire(join(root, "package.json")).resolve(id)
    return true
  } catch {
    return false
  }
}

const scanFiles = (root: string, include: ReadonlyArray<string>) =>
  [
    ...new Set(
      include.flatMap((glob) => {
        const base = resolve(root, getGlobBase({ glob }))
        const pattern = mapGlobToRegExp({ glob: relative(root, resolve(root, glob)) })
        if (!existsSync(base)) {
          return []
        }
        return readdirSync(base, { recursive: true, encoding: "utf8" })
          .map((file) => join(base, file))
          .filter((file) => pattern.test(relative(root, file)))
      })
    )
  ].toSorted()

const loadInclude = async (server: ViteDevServer, config: string | null): Promise<ReadonlyArray<string>> => {
  if (config === null) {
    return defaultInclude
  }
  const module = (await server.ssrLoadModule(config)) as {
    readonly default?: { readonly loom?: { readonly include?: ReadonlyArray<string> } }
  }
  return module.default?.loom?.include ?? defaultInclude
}

const loadIncludeAt = async (path: string | null): Promise<ReadonlyArray<string>> => {
  if (path === null) {
    return defaultInclude
  }
  try {
    const { module } = await runnerImport<{
      readonly default?: { readonly loom?: { readonly include?: ReadonlyArray<string> } }
    }>(path)
    return module.default?.loom?.include ?? defaultInclude
  } catch {
    return defaultInclude
  }
}

const findConfig = (root: string, config: string | undefined) => {
  const path = resolve(root, config ?? "weft.config.ts")
  if (!existsSync(path)) {
    return null
  }
  return path
}

export const makePlugin = (options: { readonly config?: string; readonly route?: string } = {}): Plugin => {
  const route = options.route ?? "/__weft/loom"
  const state: { root: string; server: ViteDevServer | undefined } = { root: process.cwd(), server: undefined }
  const configPath = () => findConfig(state.root, options.config)
  return {
    name: "weft-loom",
    apply: "serve",
    config: async (config) => {
      const root = resolve(config.root ?? process.cwd())
      const include = await loadIncludeAt(findConfig(root, options.config))
      const html = Match.value(config.optimizeDeps?.entries).pipe(
        Match.when(undefined, () => ["**/*.html"]),
        Match.orElse(() => [])
      )
      return {
        optimizeDeps: {
          include: reactDeps.filter((id) => isResolvable(root, id)),
          entries: [...html, ...include]
        }
      }
    },
    configResolved: (config) => {
      state.root = config.root
    },
    configureServer: (server) => {
      state.server = server
      server.middlewares.use((req, res, next) => {
        const url = req.url ?? ""
        if (url.split("?")[0]?.replace(/\/$/, "") !== route) {
          return next()
        }
        server.transformIndexHtml(url, getPageHtml({ entry: `/@id/__x00__${virtualId}` })).then((html) => {
          res.setHeader("content-type", "text/html; charset=utf-8")
          res.end(html)
        }, next)
      })
      const refresh = (file: string) => {
        if (!getIsLoomFile({ path: file })) {
          return
        }
        const module = server.moduleGraph.getModuleById(resolvedId)
        if (module !== undefined) {
          server.moduleGraph.invalidateModule(module)
        }
        server.ws.send({ type: "full-reload" })
      }
      server.httpServer?.once("listening", () =>
        setTimeout(() => {
          for (const url of server.resolvedUrls?.local ?? []) {
            server.config.logger.info(`  ➜  Loom:    ${url.replace(/\/$/, "")}${route}`)
          }
        }, 0)
      )
      server.watcher.on("add", refresh)
      server.watcher.on("unlink", refresh)
      server.watcher.on("change", refresh)
    },
    resolveId: (id) => {
      if (id === virtualId) {
        return resolvedId
      }
      return undefined
    },
    load: async (id) => {
      if (id !== resolvedId || state.server === undefined) {
        return undefined
      }
      const config = configPath()
      const include = await loadInclude(state.server, config)
      state.server.watcher.add(include.map((glob) => resolve(state.root, getGlobBase({ glob }))))
      const files = scanFiles(state.root, include).map((path) => ({
        path,
        name: relative(state.root, path),
        sketch: getIsSketch({ path }),
        modified: statSync(path).mtimeMs,
        exports: getExportOrder({ source: readFileSync(path, "utf8") })
      }))
      return getEntrySource({ config, files })
    }
  }
}
