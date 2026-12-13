/**
 * Settings page for model visibility. Lists every provider/model the Host
 * advertises and lets the user uncheck entries that should stay out of the
 * conversation menu and the /model popup. Decisions live in the shared
 * visibility store, so both menus react without a reload.
 */

import { useEffect, useId, useSyncExternalStore } from 'react'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { TranslateNS } from '@deepseek-ai/dsh-client-ui-slots'
import type { ModelCatalogState } from './catalog.ts'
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
}

export type VisibilitySectionProps = Partial<VisibilitySectionInjected>

/**
 * Render the provider → model visibility toggles.
 * @param props - injected catalog store, loader and localized copy.
 * @returns the settings section body.
 */
export function VisibilitySection({ catalog, load, t }: VisibilitySectionProps) {
  const id = useId()
  const state = useSyncExternalStore(
    fn => catalog === undefined ? () => {} : catalog.subscribe(fn),
    () => catalog?.getSnapshot() ?? null,
  )
  // Subscribe to visibility so checkbox state re-renders after any write.
  useVisibility()

  useEffect(() => { load?.() }, [load])

  const groups = orderModelProviders(state?.value?.groups ?? [])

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
        {groups.map(group => {
          const allVisible = visibilityStore.isProviderFullyVisible(group.id, group.models)
          return (
            <div className={css.provider} key={group.id}>
              <label className={css.providerRow}>
                <input
                  type="checkbox"
                  className={css.checkbox}
                  checked={allVisible}
                  onChange={event => visibilityStore.setProvider(group.id, group.models, event.target.checked)}
                />
                <span className={css.providerName}>
                  {group.id === 'deepseek-account' ? t('provider.account') : group.name}
                </span>
              </label>
              <div className={css.models}>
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
