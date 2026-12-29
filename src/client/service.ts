/**
 * ModelDirectoryResolver (`ctx.modelDirectories`): the root owner of per-session
 * {@link ModelDirectory} instances. Both selection entries (the /model popup
 * and the composer model seat) resolve their session's directory through
 * this service, which is what makes the dual entry one shared state.
 *
 * Per-session storage follows the client service pattern (InputTriggerService /
 * CommandUiRuntime): a lazy service-internal map whose entry is deleted by the
 * owning scope's disposer. The host `dsh-scope` ScopedLayers registry does
 * does not belong here: it derives scope from the host carrier mechanism
 * (object-keyed), while client scopes tag contexts with branded SessionId
 * strings, and it models global+shadow named registries — this is a
 * per-session singleton with no global layer to merge.
 */
import type {} from '@deepseek-ai/dsh-client-product-analytics/client'
import { Service } from '@deepseek-ai/cordis'
import type { Context } from '@deepseek-ai/cordis'
import type { SessionBinding } from '@deepseek-ai/dsh-api-session-controller/client'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import type { ModelSelection } from '@deepseek-ai/dsh-api-remotes/client'
import type { ModelProviderGroup } from '@deepseek-ai/dsh-api-session-controller/types'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol'
import { WeakMapWithValues } from './weak-map-with-values.ts'
import { ModelCatalogDirectory, type ModelCatalogState } from './catalog.ts'
import { pickerGroups } from './provider-order.ts'
import { ModelDirectory, modelSelectable } from './directory.ts'

declare module '@deepseek-ai/cordis' {
  interface Context {
    modelDirectories: ModelDirectoryResolver
  }
}

/** Live mutable state in one holder (service methods run behind the caller-ctx tracker). */
interface LiveState {
  /** Directories keyed by Client binding, removed by their scope disposer. */
  readonly directories: WeakMapWithValues<SessionBinding, ModelDirectory>
}

/** The `ctx.modelDirectories` session model-selection service. */
export class ModelDirectoryResolver extends Service {
  static inject = ['locale', 'sessions', 'remote', 'remote.session']

  private readonly live: LiveState = { directories: new WeakMapWithValues() }
  private readonly catalog: ModelCatalogDirectory

  /**
   * The shared Host-generation catalog. Exposed read-only so the settings page
   * can enumerate every provider/model for the visibility switches without
   * owning a second catalog or depending on a session being open.
   */
  get catalogDirectory(): ModelCatalogDirectory {
    return this.catalog
  }

  /**
   * @param ctx - owning root context (the service registers itself as `models`).
   */
  constructor(ctx: Context) {
    super(ctx, 'modelDirectories')
    this.catalog = new ModelCatalogDirectory(ctx)
    void this.catalog.load().catch(() => { /* selectors expose the shared error */ })
    ctx.on('connection/reset', () => {
      this.catalog.resetGeneration()
      for (const directory of this.live.directories.values) directory.resetConnected()
    })
    ctx.remote.$on('auxiliary-model/changed', () => { this.catalog.refresh() })
    ctx.remote.$on('llm/adapters-updated', () => { this.catalog.refresh() })
    ctx.remote.$on('llm/models-updated', () => { this.catalog.refresh() })
    ctx.remote.$on('settings/document-updated', () => { this.catalog.refresh() })
    ctx.remote.$on('credentials/record-updated', () => { this.catalog.refresh() })
    ctx.remote.$on('credentials/reference-updated', () => { this.catalog.refresh() })
  }

  /**
   * Present the same provider ordering and account label in the settings page
   * and conversation controls (DSH 0.4's shared picker contract).
   * @param groups - the catalog snapshot being rendered.
   * @returns localized provider groups in display order.
   */
  pickerGroups(groups: readonly ModelProviderGroup[]): readonly ModelProviderGroup[] {
    return pickerGroups(groups, this.ctx.locale.bind('model')('provider.account'))
  }

  /** Shared provider catalog snapshot, independent of the current Session. */
  get catalogState() { return this.catalog.store }

  /**
   * Read the shared catalog without starting another discovery request.
   * @returns the current result or error after any in-flight refresh settles.
   */
  readCatalog(): Promise<ModelCatalogState> { return this.catalog.read() }

  /**
   * Retry discovery for model selectors and settings pages.
   * @returns settlement once the catalog holds the latest result or failure.
   */
  refreshCatalog(): Promise<void> { return this.catalog.refresh() }

  /**
   * Version-aware model-selection gate. 0.3.0 (detected by `remote.models`)
   * additionally allows continuable subagents; 0.2.2 keeps only ordinary
   * sessions, so an addressed child is still excluded on the old host.
   * @param sessionId - the session to check.
   * @returns whether the /model popup and composer seat may be shown.
   */
  isSelectable(sessionId: SessionId): boolean {
    const remote = this.ctx.remote as typeof this.ctx.remote & { models?: unknown }
    const address = remote.models === undefined
      ? undefined
      : this.ctx.sessions.subagentAddress(sessionId)
    return modelSelectable(address)
  }

  /**
   * Resolve the per-session shared directory (lazy; the scope disposer
   * removes and disposes it). Unknown sessions fail loud.
   * @param sessionId - the owning session.
   * @returns the resident directory both entries share.
   */
  directoryFor(sessionId: SessionId): ModelDirectory {
    const { live } = this
    const sessions = this.ctx.sessions
    const actx = sessions.scope(sessionId)
    if (actx === undefined) throw new Error(`ui-model-selection: session "${String(sessionId)}" resolved no scope`)
    const binding = sessions.binding(sessionId)
    if (binding === undefined) throw new Error(`ui-model-selection: session "${String(sessionId)}" resolved no binding`)
    const existing = live.directories.get(binding)
    if (existing !== undefined) return existing
    // The Directory takes a submit callback instead of a service object: 0.3.0
    // routes ordinary sessions through `remote.session.selectModel` and
    // continuable subagents through `remote.subagents.selectModelByUser` (see
    // the official 0.3.0 resolver). 0.2.2 has neither `remote.models` nor
    // `remote.subagents`, so it falls back to the `sessions` face it always had.
    const remote = this.ctx.remote as typeof this.ctx.remote & {
      models?: unknown
      subagents?: {
        selectModelByUser: (input: { childSessionId: SessionId } & ModelSelection) => Promise<RemoteResult<unknown>>
      }
    }
    const selectModel = (selection: ModelSelection): Promise<RemoteResult<unknown>> => {
      const address = sessions.subagentAddress(sessionId)
      if (address !== undefined && remote.subagents?.selectModelByUser !== undefined) {
        return remote.subagents.selectModelByUser({ childSessionId: sessionId, ...selection })
      }
      // Ordinary sessions on both generations use the session RPC. 0.3.0
      // keeps `remote.session.selectModel`; 0.2.2 lacks it, so fall back to
      // the `sessions` face when needed.
      const sessionRemote = this.ctx.remote.session as typeof this.ctx.remote.session & {
        selectModel?: (input: { sessionId: SessionId } & ModelSelection) => Promise<RemoteResult<unknown>>
      }
      if (sessionRemote.selectModel !== undefined) {
        return sessionRemote.selectModel({ sessionId, ...selection })
      }
      return this.ctx.sessions.selectModel({ sessionId, ...selection })
    }
    const directory = new ModelDirectory(
      selectModel,
      sessionId,
      () => this.isSelectable(sessionId),
      this.catalog,
      binding.session.projections.faceOf('modelSelection'),
      () => binding.session.getSnapshot().blank,
      (name, attributes) => this.ctx.get('productAnalytics')?.track(name, attributes),
    )
    live.directories.set(binding, directory)
    actx.effect(() => () => {
      directory.dispose()
      live.directories.delete(binding)
    }, 'ui-model-selection: session directory')
    return directory
  }
}
