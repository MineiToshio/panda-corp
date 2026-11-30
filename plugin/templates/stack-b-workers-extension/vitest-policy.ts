// Managed VERBATIM as .pandacorp/vitest-policy.ts (DR-159, stack-b-workers-extension). The root and
// per-package Vitest configs stay project-owned; they import these helpers instead of hand-rolling
// the workspace policy (one root worker budget, isolation on, Node by default, explicit DOM, and
// Workers-pool storage that is never persisted to disk).
import type { ViteUserConfig as UserConfig } from "vitest/config";

/** A Node-environment package project (shared, extension) with an optional explicit DOM split. */
export interface NodePackageProject {
  /** Project name, also the `--project` filter value. */
  name: string;
  /** Package directory relative to the repository root, e.g. `packages/shared`. */
  root: string;
  /** Test globs (relative to `root`) that need a DOM; everything else runs in Node. */
  dom?: string[];
  /** Setup files that only DOM tests receive (jest-dom and friends). */
  domSetupFiles?: string[];
  /** Extra project-owned config merged into both the node and the dom project (plugins, aliases). */
  config?: UserConfig;
}

/** Workspace layout handed to {@link pandacorpWorkspaceVitest}. */
export interface WorkspaceVitestLayout {
  /** Workers-pool project config files (each uses `cloudflareTest(pandacorpWorkersOptions(...))`). */
  workers: string[];
  /** Node-environment package projects. */
  node: NodePackageProject[];
}

const DEFAULT_INCLUDE = ["src/**/*.{test,spec}.?(c|m)[jt]s?(x)"];
const DEFAULT_EXCLUDE = ["**/node_modules/**", "**/.git/**", "**/.output/**", "**/.wxt/**"];
const PERSIST_KEYS = [
  "persist",
  "persistTo",
  "d1Persist",
  "kvPersist",
  "r2Persist",
  "cachePersist",
  "durableObjectsPersist",
  "workflowsPersist",
  "secretsStorePersist",
  "analyticsEngineDatasetsPersist",
  "defaultPersistRoot",
] as const;

function resolveMaxWorkers(defaultMaxWorkers: number | undefined): number | undefined {
  const configured = process.env.PANDACORP_VITEST_MAX_WORKERS;
  if (configured !== undefined && !/^[1-9]\d*$/.test(configured)) {
    throw new Error("PANDACORP_VITEST_MAX_WORKERS must be a positive integer");
  }
  const maxWorkers = configured === undefined ? defaultMaxWorkers : Number(configured);
  if (maxWorkers !== undefined && (!Number.isSafeInteger(maxWorkers) || maxWorkers < 1)) {
    throw new Error("Vitest maxWorkers must be a positive safe integer");
  }
  return maxWorkers;
}

function nodeProjects(pkg: NodePackageProject): UserConfig[] {
  if (!/^packages\/[^/]+$/.test(pkg.root)) {
    throw new Error(`Vitest project root must be packages/<name>, got '${pkg.root}'`);
  }
  const { test = {}, ...shared } = pkg.config ?? {};
  const dom = pkg.dom ?? [];
  const include = test.include ?? DEFAULT_INCLUDE;
  const exclude = test.exclude ?? DEFAULT_EXCLUDE;
  const setup =
    test.setupFiles === undefined
      ? []
      : typeof test.setupFiles === "string"
        ? [test.setupFiles]
        : test.setupFiles;
  const project = (
    name: string,
    environment: "node" | "jsdom",
    selection: string[],
    ignored: string[],
    setupFiles: string[],
  ): UserConfig => ({
    ...shared,
    root: pkg.root,
    test: {
      ...test,
      name,
      environment,
      isolate: true,
      include: selection,
      exclude: ignored,
      projects: undefined,
      maxWorkers: undefined,
      globalSetup: [],
      setupFiles,
    },
  });
  return [
    project(pkg.name, "node", include, [...exclude, ...dom], setup),
    ...(dom.length
      ? [
          project(`${pkg.name}-dom`, "jsdom", dom, exclude, [
            ...setup,
            ...(pkg.domSetupFiles ?? []),
          ]),
        ]
      : []),
  ];
}

/**
 * Root Vitest config for the pnpm workspace: Workers-pool projects by config file plus Node package
 * projects, one root worker budget (`PANDACORP_VITEST_MAX_WORKERS` or `defaultMaxWorkers`).
 * @param layout the workspace's Vitest projects
 * @param options `defaultMaxWorkers` keeps an existing worker cap
 * @returns the root config (verify.sh adds shuffle/seed/bail on the command line)
 */
export function pandacorpWorkspaceVitest(
  layout: WorkspaceVitestLayout,
  { defaultMaxWorkers }: { defaultMaxWorkers?: number } = {},
): UserConfig {
  if (layout.workers.length === 0 && layout.node.length === 0) {
    throw new Error("pandacorpWorkspaceVitest needs at least one project");
  }
  const maxWorkers = resolveMaxWorkers(defaultMaxWorkers);
  return {
    test: {
      include: [],
      isolate: true,
      ...(maxWorkers === undefined ? {} : { maxWorkers }),
      projects: [...layout.workers, ...layout.node.flatMap(nodeProjects)],
    },
  };
}

function assertNoPersistence(value: unknown, path: string): void {
  if (value === null || typeof value !== "object") return;
  for (const [key, inner] of Object.entries(value as Record<string, unknown>)) {
    if ((PERSIST_KEYS as readonly string[]).includes(key) && inner !== undefined && inner !== false) {
      throw new Error(
        `Workers-pool tests must not persist storage (${path}.${key}); per-test isolated in-memory storage only (DR-140 intent)`,
      );
    }
    assertNoPersistence(inner, `${path}.${key}`);
  }
}

/**
 * Guards the options passed to `cloudflareTest()`: throws when any Miniflare persistence option is
 * set, so Workers/D1/Durable Object tests can never read or write a `.wrangler/state` directory.
 * @param options the `cloudflareTest` options
 * @returns the same options, unchanged
 */
export function pandacorpWorkersOptions<T extends object>(options: T): T {
  assertNoPersistence(options, "cloudflareTest");
  return options;
}
