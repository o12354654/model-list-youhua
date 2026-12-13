/**
 * Per-browser model visibility: which providers and models the user wants to
 * see in the conversation menu and the /model popup.
 *
 * Absence means visible. Only an explicit `false` hides an entry, so models
 * that a later Host generation adds are visible by default and a stale saved
 * entry can never hide a model the user has not decided on yet. The shape is
 * deliberately tiny and lives in localStorage, matching the layering switch:
 * it changes how THIS browser navigates a list, not what a conversation runs.
 */

import { useSyncExternalStore } from 'react'
import type { ModelProviderGroup } from '@deepseek-ai/dsh-api-session-controller/types'

const STORAGE_KEY = 'dsh.model-list-layered.visibility'

/** Explicit per-provider / per-model decisions. Missing keys mean visible. */
interface VisibilityValue {
  providers: Record<string, boolean>
  models: Record<string, boolean>
}

const EMPTY: VisibilityValue = { providers: {}, models: {} }

function read(): VisibilityValue {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === null) return EMPTY
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return EMPTY
    const value = parsed as Partial<VisibilityValue>
    return {
      providers: isFlagMap(value.providers) ? value.providers : {},
      models: isFlagMap(value.models) ? value.models : {},
    }
  } catch {
    return EMPTY
  }
}

/** Accept only plain objects whose values are booleans. */
function isFlagMap(value: unknown): value is Record<string, boolean> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false
  return Object.values(value).every(entry => typeof entry === 'boolean')
}

function modelKey(provider: string, model: string): string {
  return `${provider}/${model}`
}

/** Durable, observable visibility decisions shared by the settings page and both menus. */
export const visibilityStore = {
  getSnapshot(): VisibilityValue {
    return snapshot
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  },

  /** Whether a single model is currently visible. */
  isModelVisible(provider: string, model: string): boolean {
    return snapshot.models[modelKey(provider, model)] !== false
  },

  /** Whether at least one model in the provider is visible. */
  isProviderVisible(provider: string, models: readonly { id: string }[]): boolean {
    return models.some(model => snapshot.models[modelKey(provider, model.id)] !== false)
  },

  /** Whether every model in the provider is visible. */
  isProviderFullyVisible(provider: string, models: readonly { id: string }[]): boolean {
    return models.every(model => snapshot.models[modelKey(provider, model.id)] !== false)
  },

  /** Show/hide one model. */
  setModel(provider: string, model: string, visible: boolean): void {
    publish({
      providers: snapshot.providers,
      models: { ...snapshot.models, [modelKey(provider, model)]: visible },
    })
  },

  /** Show/hide every model under one provider. */
  setProvider(provider: string, models: readonly { id: string }[], visible: boolean): void {
    const next = { ...snapshot.models }
    for (const model of models) next[modelKey(provider, model.id)] = visible
    publish({ providers: { ...snapshot.providers, [provider]: visible }, models: next })
  },

  /** Show/hide every model in the catalog. */
  setAll(groups: readonly ModelProviderGroup[], visible: boolean): void {
    const providers: Record<string, boolean> = {}
    const models: Record<string, boolean> = {}
    for (const group of groups) {
      providers[group.id] = visible
      for (const model of group.models) models[modelKey(group.id, model.id)] = visible
    }
    publish({ providers, models })
  },
}

let snapshot: VisibilityValue = read()
const listeners = new Set<() => void>()

function publish(next: VisibilityValue): void {
  snapshot = next
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // A blocked storage area only costs the preference across reloads.
  }
  for (const listener of [...listeners]) listener()
}

/** Read the visibility decisions inside React. */
export function useVisibility(): VisibilityValue {
  return useSyncExternalStore(visibilityStore.subscribe, visibilityStore.getSnapshot)
}

/** Drop hidden providers and models from one catalog view. */
export function filterVisibleGroups<T extends ModelProviderGroup>(groups: readonly T[]): T[] {
  return groups
    .filter(group => visibilityStore.isProviderVisible(group.id, group.models))
    .map(group => ({ ...group, models: group.models.filter(model => visibilityStore.isModelVisible(group.id, model.id)) }))
}
