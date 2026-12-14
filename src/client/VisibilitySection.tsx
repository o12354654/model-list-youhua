/**
 * Settings page for model visibility. Lists every provider/model the Host
 * advertises and lets the user uncheck entries that should stay out of the
 * conversation menu and the /model popup. Decisions live in the shared
 * visibility store, so both menus react without a reload.
 *
 * Provider groups are collapsible and show a visible/total count; a provider
 * whose models are partly visible shows an indeterminate checkbox. Every group
 * starts collapsed (the menu holds too many rows to show at once) and the group
 * holding the session's current model opens first, marked with `.pillActive`.
 */

import { useEffect, useId, useState, useSyncExternalStore } from 'react'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import { IconChevronDownOutlineRegular } from '@deepseek-ai/dsh-client-ui-primitives'
import type { ModelCatalogState } from './catalog.ts'
import type { ModelDirectoryState } from './directory.ts'
import clsx from './clsx.ts'
import { orderModelProviders } from './provider-order.ts'
import { useVisibility, visibilityStore } from './visibility.ts'
import css from './VisibilitySection.module.css'

/** Inject face of the settings section (spread flat by the renderer). */
export interface VisibilitySectionInjected {
  /** Shared Host-generation catalog, loaded on first mount. */
  catalog: SnapshotStore<ModelCatalogState>
  /** Ensure the catalog is loaded. */
  load: () => void
  /** Section copy, bound to the plugin's `model` namespace. */
  t: TranslateNS<'model'>
  /**
   * Store of the per-session model directory for the main-view session, or null
   * when that session cannot be resolved. The section reads the effective
   * current provider from it — the very value the composer menu highlights — and
   * subscribes so the highlight follows a model switch made while the page is
   * open. Null leaves every group collapsed.
   */
  activeDirectory?: () => SnapshotStore<ModelDirectoryState> | null
}

export type VisibilitySectionProps = Partial<VisibilitySectionInjected>

/** Shared empty set: every group collapsed until the active one is known. */
const NOTHING_EXPANDED: ReadonlySet<string> = new Set()

/**
 * Render the provider → model visibility toggles.
 * @param props - injected catalog store, loader and localized copy.
 * @returns the settings section body.
 */
export function VisibilitySection({ catalog, load, t, activeDirectory }: VisibilitySectionProps) {
  const uid = useId()
  const state = useSyncExternalStore(
    fn => catalog === undefined ? () => {} : catalog.subscribe(fn),
    () => catalog?.getSnapshot() ?? null,
  )
  // The directory is the composer's own store: subscribing keeps the seeded
  // group and its highlight in step with the model picked while this page is
  // open (the catalog may answer after the first paint, too).
  const directory = activeDirectory?.() ?? null
  useSyncExternalStore(
    fn => directory === null ? () => {} : directory.subscribe(fn),
    () => directory?.getSnapshot().current?.provider ?? null,
  )
  // Subscribe to visibility so checkbox state re-renders after any write.
  useVisibility()

  useEffect(() => { load?.() }, [load])

  // Purely a browsing preference: expansion resets on remount and is never
  // written to localStorage (only visibility decisions are durable). Empty by
  // default — the list holds every provider's models, so nothing opens until
  // the user asks — except the group holding the current model, which is
  // seeded as soon as the session face answers.
  const [expanded, setExpanded] = useState<ReadonlySet<string> | null>(null)
  const activeId = directory?.getSnapshot().current?.provider ?? null
  const openIds = expanded ?? (activeId === null ? NOTHING_EXPANDED : new Set([activeId]))

  const groups = orderModelProviders(state?.value?.groups ?? [])

  // One pass over the catalog: count visible models per provider and overall.
  let totalModels = 0
  let hiddenModels = 0
  const counts = groups.map((group) => {
    const visible = group.models.filter(model => visibilityStore.isModelVisible(group.id, model.id)).length
    totalModels += group.models.length
    hiddenModels += group.models.length - visible
    return { group, visible, total: group.models.length }
  })

  const toggleExpand = (providerId: string): void => {
    setExpanded((current) => {
      const base = current ?? openIds
      const next = new Set(base)
      if (next.has(providerId)) next.delete(providerId)
      else next.add(providerId)
      return next
    })
  }

  return (
    <div className={css.section}>
      <div className={css.intro}>{t('settings.description')}</div>
      <div className={css.actions}>
        <button type="button" className={css.action} onClick={() => visibilityStore.setAll(groups, true)}>
          {t('settings.all')}
        </button>
        <button type="button" className={css.action} onClick={() => visibilityStore.setAll(groups, false)}>
          {t('settings.none')}
        </button>
        {groups.length > 0 && (
          <span className={css.hiddenSummary}>
            {t('settings.hiddenSummary', { hidden: hiddenModels, total: totalModels })}
          </span>
        )}
      </div>

      {state?.status === 'loading' && <div className={css.status}>{t('settings.loading')}</div>}
      {state?.error != null && (
        <div className={css.status}>
          <span>{t('settings.error', { message: state.error })}</span>
          <button type="button" className={css.action} onClick={() => load?.()}>{t('settings.retry')}</button>
        </div>
      )}
      {state?.status === 'ready' && groups.length === 0 && (
        <div className={css.status}>{t('settings.empty')}</div>
      )}

      <div className={css.list}>
        {counts.map(({ group, visible, total }) => {
          const allVisible = visibilityStore.isProviderFullyVisible(group.id, group.models)
          const partial = visible > 0 && visible < total
          const isExpanded = openIds.has(group.id)
          const isActive = group.id === activeId
          const name = group.id === 'deepseek-account' ? t('provider.account') : group.name
          const modelsId = `${uid}${group.id}-models`
          return (
            <div className={css.provider} key={group.id}>
              {/* Capsule row: the checkbox (visibility) sits beside the pill
                  button as a sibling, so toggling it never expands the list. */}
              <div className={clsx(css.pill, isActive && css.pillActive)}>
                <input
                  type="checkbox"
                  className={css.checkbox}
                  ref={(el) => { if (el !== null) el.indeterminate = partial }}
                  checked={allVisible}
                  onChange={event => visibilityStore.setProvider(group.id, group.models, event.target.checked)}
                />
                <button
                  type="button"
                  className={css.pillButton}
                  aria-expanded={isExpanded}
                  aria-controls={modelsId}
                  disabled={group.models.length === 0}
                  onClick={() => toggleExpand(group.id)}
                >
                  <span className={css.providerName}>{name}</span>
                  <span className={css.providerCount}>
                    {t('settings.providerCount', { visible, total })}
                  </span>
                  {group.models.length > 0 && (
                    <IconChevronDownOutlineRegular
                      className={clsx(css.chevron, !isExpanded && css.chevronCollapsed)}
                      size={14}
                    />
                  )}
                </button>
              </div>
              <div className={css.models} id={modelsId} hidden={!isExpanded}>
                {group.models.map(model => (
                  <label className={css.modelRow} key={model.id}>
                    <input
                      type="checkbox"
                      className={css.checkbox}
                      checked={visibilityStore.isModelVisible(group.id, model.id)}
                      onChange={event => visibilityStore.setModel(group.id, model.id, event.target.checked)}
                    />
                    <span className={css.modelName}>{model.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
