/**
 * Model selection plugin, browser half — TWO entries over ONE per-session
 * directory owned by ModelDirectoryResolver (`ctx.modelDirectories`). The /model popupSelect
 * contribution and the composer's named `conversation.input.model` seat share
 * one Host-generation `session/modelCatalog` catalog, combine it with the Session's
 * durable model-selection projection, and submit through `session.selectModel`.
 * A switch made in either entry is what the other shows next. Failures
 * ride each entry's own retry surface (popup shell error/retry; seat menu
 * inline error) without forking the state. Addressed subagent sessions expose
 * neither entry because those Agent-bound RPCs would activate persisted
 * history outside the direct-parent continuation path.
 */
// Type-only: the carrier types, the forwarded Host-event face and the ctx.remote merge.
import type { ModelSelection } from '@deepseek-ai/dsh-api-session-controller/types'
import type {} from '@deepseek-ai/dsh-api-session-controller/client'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
import type { CommandUiContract, SelectOption } from '@deepseek-ai/dsh-client-ui-commands/client'
// Type-only: pulls the ui-conversation SlotMap merge (the input.model seat).
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
// Type-only: pulls the locale plugin's Context merge (ctx.locale).
import type {} from '@deepseek-ai/dsh-client-locale/client'
// Type-only: pulls the settings section SlotMap merge ('settings.section').
import type {} from '@deepseek-ai/dsh-client-ui-settings/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-session/client'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { IconDataOutlineRegular } from './primitives.ts'
import { createElement } from 'react'
import type { ModelDirectoryState } from './directory.ts'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import { modelSelectable } from './directory.ts'
import { ModelDirectoryResolver } from './service.ts'
import type { ModelSelectInjected } from './slots.ts'
import { ModelSelect } from './ModelSelect.tsx'
import { LayeredToggle, type LayeredToggleProps } from './LayeredToggle.tsx'
import { RowBoundary } from './RowBoundary.tsx'
import { VisibilitySection, type VisibilitySectionInjected } from './VisibilitySection.tsx'
import { en, ja, es, fr, de, ru, pt, zh, type ModelKey } from './locales.ts'
import { orderModelProviders } from './provider-order.ts'
import { filterVisibleGroups } from './visibility.ts'

export { ModelDirectory } from './directory.ts'
export type { ModelDirectoryState } from './directory.ts'
export { ModelDirectoryResolver } from './service.ts'
export type { ModelLabelOwner, ModelSelectInjected } from './slots.ts'
export type { ModelKey } from './locales.ts'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** The model selection surfaces' copy (/model popup + composer seat). */
    model: ModelKey
  }
}

/** One selectable row's id: an opaque row key (resolved by lookup, never parsed). */
function rowId(providerId: string, modelId: string): string {
  return `${providerId}/${modelId}`
}

/** Flatten the directory into popup rows; failure rows are listed for visibility but never selectable. */
function optionsOf(directory: ModelDirectoryState, t: TranslateNS<'model'>): SelectOption[] {
  const rows: SelectOption[] = []
  for (const group of filterVisibleGroups(orderModelProviders(directory.groups))) {
    const name = group.id === 'deepseek-account' ? t('provider.account') : group.name
    for (const model of group.models) {
      rows.push({
        id: rowId(group.id, model.id),
        label: model.name,
        group: { name: group.id, label: name },
        ...(directory.current !== null
          && directory.current.provider === group.id
          && directory.current.model === model.id
          ? { active: true } : {}),
      })
    }
  }
  for (const failure of directory.failures) {
    rows.push({
      id: `failure/${failure.id}`,
      label: failure.id === 'deepseek-account' ? t('provider.account') : failure.name,
      detail: t('option.loadError', { message: failure.message }),
    })
  }
  return rows
}

/**
 * Resolve a picked row back to its model selection by matching against the loaded
 * groups (the same data the rows were built from — ids stay opaque).
 * @param state - the session's directory snapshot.
 * @param id - the picked row id.
 * @returns the row's model selection, or undefined for failure rows / stale ids.
 */
function selectionOf(state: ModelDirectoryState, id: string): ModelSelection | undefined {
  for (const group of state.groups) {
    for (const model of group.models) {
      if (rowId(group.id, model.id) !== id) continue
      const sameRoute = state.current?.provider === group.id && state.current.model === model.id
      const reasoningEffort = sameRoute
        ? state.current?.reasoningEffort ?? model.reasoning?.defaultEffort
        : model.reasoning?.defaultEffort
      return {
        provider: group.id,
        model: model.id,
        ...reasoningEffort === undefined ? {} : { reasoningEffort },
      }
    }
  }
  return undefined
}

/** Dictionary namespace owned by this plugin. */
const NS = 'model'

/** Diagnostic wrapper: the row, or the message that stopped it. */
function GuardedLayeredToggle(props: LayeredToggleProps) {
  return createElement(RowBoundary, null, createElement(LayeredToggle, props))
}

/** Required services: the contribution registry, the seat's slot registry, locale, and the service's own faces. */
export const inject = [
  'commandUi', 'locale', 'sessions', 'slots', 'remote', 'remote.session',
]

/**
 * Client plugin body: mount ModelDirectoryResolver, register the `model` dictionaries,
 * then register the /model popup contribution and the composer model seat
 * over the service.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  ctx.effect(() => ctx.locale.register(NS, { zh, en, ja, es, fr, de, ru, pt }), 'model-list-layered: dictionaries')

  // Non-slot faces (the command description, the popup option builder) read
  // through the bound translate; the seat component reads the standard seat.
  const t = ctx.locale.bind(NS)

  ctx.plugin(ModelDirectoryResolver)

  // Entry 1: the /model popupSelect over the shared directory.
  ctx.inject(['commandUi', 'modelDirectories'], (scope: ClientContext) => {
    const command = scope.get('commandUi') as CommandUiContract
    const models = scope.modelDirectories
    scope.effect(() => command.register({
      name: 'model',
      label: () => t('command.label'),
      description: () => t('command.description'),
      icon: IconDataOutlineRegular,
      available: session => models.isSelectable(session.sessionId),
      ui: {
        kind: 'popupSelect',
        searchMode: 'fuzzy-label',
        searchLabels: () => ({
          placeholder: t('search.placeholder'),
          empty: t('empty.models'),
          noResults: t('search.empty'),
        }),
        options: async (session) => {
          if (!models.isSelectable(session.sessionId)) {
            throw new Error('model selection is unavailable for addressed subagent sessions')
          }
          return optionsOf(await models.directoryFor(session.sessionId).load(), t)
        },
        onSelect: async (option, session) => {
          if (!models.isSelectable(session.sessionId)) {
            throw new Error('model selection is unavailable for addressed subagent sessions')
          }
          const directory = models.directoryFor(session.sessionId)
          const selection = selectionOf(directory.store.getSnapshot(), option.id)
          if (selection === undefined) {
            throw new Error('this provider\'s catalog failed to load — pick a model from a loaded group')
          }
          const result = await directory.select(selection)
          if (!result.ok) {
            if (result.error.code === 'session/writer-held') throw new Error(t('error.sessionInUse'))
            throw result.error
          }
        },
      },
    }), 'ui-model-selection: /model contribution')
  })

  // Entry 2: the composer's named model seat over the SAME directory.
  ctx.inject(['slots', 'modelDirectories'], (scope: ClientContext) => {
    const models = scope.modelDirectories
    scope.slots.inject('conversation.input.model', () => {
      const seat = scope.slots.register({
        name: 'conversation.input.model',
        locale: NS,
        children: {
          'conversation.input.model.label': { kind: 'single', scope: 'session', inline: true },
          'conversation.input.model.options': { kind: 'list', scope: 'session' },
          // 0.3.0 added this keyed child for plugin-owned detail panes. We only
          // declare it so third parties can register into it without a
          // SlotOwnershipError; our own menu does not use a detail pane.
          'conversation.input.model.pane': { kind: 'keyed', scope: 'session' },
          // 0.4.0 added this single child for the Team indicator. Declaring it
          // lets contributors register without SlotOwnershipError.
          'conversation.input.model.teamIcon': { kind: 'single', scope: 'session', inline: true },
        },
        inject: (sessionId): ModelSelectInjected => {
          const directory = models.directoryFor(sessionId)
          const available = models.isSelectable(sessionId)
          return {
            available,
            directory: directory.store,
            load: () => {
              if (available) directory.load().catch(() => { /* surfaced on the store */ })
            },
            resolveText: text => ctx.locale.resolveText(text),
            select: (selection: ModelSelection) => available
              ? directory.select(selection)
              : Promise.resolve(undefined),
          }
        },
      }, ModelSelect)
      // The seat declares the options child; the "模型列表优化" switch can join
      // that list only once the declaration exists, which is why it is wired
      // here rather than from a sibling entry.
      scope.slots.inject('conversation.input.model.options', () => scope.slots.register({
        name: 'conversation.input.model.options',
        id: 'model-list-layered',
        locale: NS,
      }, GuardedLayeredToggle))
      return seat
    })
  })

  // Entry 3: the Settings page that decides which providers/models are shown.
  // It shares the same catalog service as the two selectors, so a change here
  // is reflected by both without another copy of the catalog.
  ctx.inject(['slots', 'modelDirectories', 'sessions'], (scope: ClientContext) => {
    const catalog = scope.modelDirectories.catalogDirectory
    const load = (): void => { catalog.load().catch(() => { /* surfaced on the store */ }) }
    // The section itself is global, so "the current model" means the model the
    // main-view session is on — read from the SAME per-session directory the
    // composer seat renders, which keeps the highlight and the menu in step.
    // The store is returned rather than a value so the section can subscribe
    // and light the group up once the catalog finishes loading. Every step is
    // best-effort: no main session, no binding or a scope that fails to resolve
    // all yield `null`, and the section then opens with every group collapsed.
    const activeDirectory = (): SnapshotStore<ModelDirectoryState> | null => {
      try {
        const main = Object.values(scope.sessions.list.getSnapshot().byId)
          .find(summary => (summary.retainedBy?.mainView ?? 0) > 0)
        if (main === undefined) return null
        return scope.modelDirectories.directoryFor(main.id).store
      } catch {
        return null
      }
    }
    scope.slots.inject('settings.section', () => scope.slots.register({
      name: 'settings.section',
      id: 'model-list-visibility',
      order: 40,
      label: () => t('settings.nav'),
      locale: NS,
      inject: (): VisibilitySectionInjected => ({ catalog: catalog.store, load, t, activeDirectory }),
    }, VisibilitySection))
  })
}
