/**
 * The "model list optimization" preference: when it is on, the composer model
 * menu lists providers first and drills into that provider's models; when it is
 * off, the menu behaves exactly like the stock selector (one flat,
 * provider-grouped list).
 *
 * The preference is local to the browser that shows the menu, which is why it
 * lives in `localStorage` rather than in the Session's Host projection: it
 * changes how this user navigates a list, not what the conversation runs on.
 */

import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'dsh.model-list-layered.enabled'

const listeners = new Set<() => void>()

function read(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw === null ? true : raw !== '0'
  } catch {
    return true
  }
}

let enabled = read()

/** Persisted switch shared by the menu row and the seat. */
export const layeredPreference = {
  getSnapshot: (): boolean => enabled,
  subscribe: (listener: () => void): (() => void) => {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  },
  set: (next: boolean): void => {
    if (next === enabled) return
    enabled = next
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
    } catch {
      // A blocked storage area only costs the preference across reloads.
    }
    for (const listener of [...listeners]) listener()
  },
}

/** Read the switch inside React. */
export function useLayered(): boolean {
  return useSyncExternalStore(layeredPreference.subscribe, layeredPreference.getSnapshot)
}
