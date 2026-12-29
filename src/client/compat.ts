/**
 * Runtime capability probes shared by the client half across DSH 0.2.x,
 * 0.3.x and 0.4.x. Services added after the 0.2.x baseline are read through
 * `ctx.get(name, false)` instead of static `inject`, because a missing inject
 * dependency would prevent the whole plugin entry from activating on older
 * hosts. Cordis 4.3 normalizes `remote.models` to `remote:models`, so the
 * dotted name works on every generation we support.
 */
import type { Context as ClientContext } from '@deepseek-ai/cordis'

/** Optional service lookup that tolerates a missing or throwing `ctx.get`. */
export function optionalService<T>(ctx: ClientContext, ...names: string[]): T | undefined {
  const host = ctx as unknown as { get?: (name: string, strict?: boolean) => unknown }
  if (typeof host.get !== 'function') return undefined
  for (const name of names) {
    try {
      const value = host.get(name, false)
      if (value !== undefined && value !== null) return value as T
    } catch {
      // Not provided on this host generation.
    }
  }
  return undefined
}

/** The 0.3+ `remote.models` namespace (absent on 0.2.x). */
export interface RemoteModelsFace {
  catalog: () => Promise<unknown>
}

/** The 0.3+ `remote.subagents` namespace (absent on 0.2.x). */
export interface RemoteSubagentsFace {
  selectModelByUser: (input: { childSessionId: string } & Record<string, unknown>) => Promise<unknown>
}

/** Resolve the optional model-catalog Remote service. */
export function remoteModels(ctx: ClientContext): RemoteModelsFace | undefined {
  const models = optionalService<RemoteModelsFace>(ctx, 'remote.models', 'remote:models')
  return typeof models?.catalog === 'function' ? models : undefined
}

/** Resolve the optional subagent Remote service. */
export function remoteSubagents(ctx: ClientContext): RemoteSubagentsFace | undefined {
  const subagents = optionalService<RemoteSubagentsFace>(ctx, 'remote.subagents', 'remote:subagents')
  return typeof subagents?.selectModelByUser === 'function' ? subagents : undefined
}
