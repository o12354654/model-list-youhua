/**
 * Cross-version shim for the four `dsh-client-ui-primitives` symbols that are
 * absent from some 0.2.x hosts. Every export prefers the host's own symbol and
 * falls back to a byte-for-byte reproduction of its 0.2.2-rc.5 implementation.
 *
 * The gap (scanned across all 0.2.x .d.ts files):
 *   - isMobileDevice          missing in 0.2.0-rc.1/2 and 0.2.1-alpha.1..rc.5
 *   - MenuGroup               missing in 0.2.0-rc.1
 *   - observeStickyMenuGroups missing in 0.2.0-rc.1
 *   - rankByName              missing in 0.2.3-alpha.1..4
 *
 * Feature detection, not version sniffing: a host that gained the symbol wins
 * unchanged, so 0.2.2-rc.5 and 0.3.x behaviour is identical to the original.
 */
import { createElement, useId, type ReactNode } from 'react'
import * as primitives from '@deepseek-ai/dsh-client-ui-primitives'
import css from './ModelSelect.module.css'

// ---------------------------------------------------------------------------
// isMobileDevice — 0.2.2-rc.5 lib/index.js:2346-2358
// ---------------------------------------------------------------------------
let mobileDevice: boolean | undefined
function fallbackIsMobileDevice(): boolean {
  if (mobileDevice !== undefined) return mobileDevice
  const { userAgent, platform, maxTouchPoints } = navigator
  mobileDevice = /Android|iPhone|iPad|iPod/i.test(userAgent)
    || (platform === 'MacIntel' && maxTouchPoints > 1)
  return mobileDevice
}
export const isMobileDevice: () => boolean = primitives.isMobileDevice ?? fallbackIsMobileDevice

// ---------------------------------------------------------------------------
// MenuGroup — 0.2.2-rc.5 lib/index.js:3498-3520
// The CSS classes are reproduced in ModelSelect.module.css under the same
// data-* hooks, so the fallback looks and behaves like the host primitive.
// ---------------------------------------------------------------------------
function FallbackMenuGroup({ label, children }: { label: string; children?: ReactNode }) {
  const headingId = useId()
  return createElement('section', {
    role: 'group',
    'aria-labelledby': headingId,
    'data-menu-group': '',
    className: css.menuGroup,
  },
    createElement('span', {
      'aria-hidden': 'true',
      'data-menu-group-start': '',
      className: css.menuGroupStart,
    }),
    createElement('div', {
      id: headingId,
      'data-menu-group-heading': '',
      className: css.menuGroupHeading,
    }, label),
    children,
  )
}
export const MenuGroup: (props: { label: string; children?: ReactNode }) => ReturnType<typeof createElement> =
  (primitives.MenuGroup ?? FallbackMenuGroup) as typeof MenuGroup

// ---------------------------------------------------------------------------
// observeStickyMenuGroups — 0.2.2-rc.5 lib/index.js:3530-3608
// ---------------------------------------------------------------------------
function fallbackObserveStickyMenuGroups(viewport: HTMLElement): () => void {
  const groups = Array.from(viewport.querySelectorAll<HTMLElement>(':scope > [data-menu-group]')).flatMap((section) => {
    const heading = section.querySelector<HTMLElement>(':scope > [data-menu-group-heading]')
    const start = section.querySelector<HTMLElement>(':scope > [data-menu-group-start]')
    return heading === null || start === null ? [] : [{
      section, heading, start, atTop: false, above: false,
      topTime: -Infinity, aboveTime: -Infinity,
    }]
  })
  if (groups.length === 0 || typeof IntersectionObserver === 'undefined' || typeof ResizeObserver === 'undefined') {
    return () => {}
  }
  const sections = new Map(groups.map(group => [group.section, group]))
  const starts = new Map(groups.map(group => [group.start, group]))
  let disposed = false
  let stripObserver: IntersectionObserver | undefined
  let viewportHeight: number | undefined
  const render = (group: typeof groups[number]): void => {
    const stuck = group.atTop && group.above
    if (group.heading.hasAttribute('data-stuck') !== stuck) group.heading.toggleAttribute('data-stuck', stuck)
  }
  const startObserver = new IntersectionObserver((entries) => {
    if (disposed) return
    for (const entry of entries) {
      const group = starts.get(entry.target as HTMLElement)
      if (!group || entry.rootBounds === null || entry.time < group.aboveTime) continue
      group.above = entry.boundingClientRect.top < entry.rootBounds.top
      group.aboveTime = entry.time
      render(group)
    }
  }, { root: viewport, threshold: [0, 1] })
  for (const { start } of groups) startObserver.observe(start)
  const sizeObserver = new ResizeObserver((entries) => {
    if (disposed) return
    for (const entry of entries) {
      if (entry.target !== viewport || entry.contentRect.height === viewportHeight) continue
      viewportHeight = entry.contentRect.height
      stripObserver?.disconnect()
      const observer = new IntersectionObserver((intersections) => {
        if (disposed || stripObserver !== observer) return
        for (const intersection of intersections) {
          const group = sections.get(intersection.target as HTMLElement)
          if (!group || intersection.rootBounds === null) continue
          const top = intersection.rootBounds.top
          if (intersection.time >= group.topTime) {
            group.atTop = intersection.isIntersecting && intersection.boundingClientRect.bottom > top
            group.topTime = intersection.time
          }
          if (intersection.time >= group.aboveTime) {
            group.above = intersection.boundingClientRect.top < top
            group.aboveTime = intersection.time
          }
          render(group)
        }
      }, {
        root: viewport,
        rootMargin: `0px 0px ${Math.min(1, viewportHeight) - viewportHeight}px 0px`,
        threshold: 0,
      })
      stripObserver = observer
      for (const { section } of groups) observer.observe(section)
    }
  })
  sizeObserver.observe(viewport)
  return () => {
    if (disposed) return
    disposed = true
    startObserver.disconnect()
    stripObserver?.disconnect()
    sizeObserver.disconnect()
    for (const { heading } of groups) if (heading.hasAttribute('data-stuck')) heading.removeAttribute('data-stuck')
  }
}
export const observeStickyMenuGroups: (viewport: HTMLElement) => () => void =
  primitives.observeStickyMenuGroups ?? fallbackObserveStickyMenuGroups

// ---------------------------------------------------------------------------
// rankByName — 0.2.2-rc.5 lib/index.js:7348-7417
// ---------------------------------------------------------------------------
/** Extra weight for name starts and separator boundaries. */
function boundaryBonus(name: string, index: number): number {
  return index === 0 || name.charAt(index - 1) === '-' || name.charAt(index - 1) === '_' ? 8 : 0
}
/** Score the strongest ordered-subsequence alignment, or undefined on no match. */
function alignmentScore(name: string, query: string): number | undefined {
  if (query.length > name.length) return undefined
  const noMatch = Number.NEGATIVE_INFINITY
  let previous = Array(name.length).fill(noMatch) as number[]
  for (let index = 0; index < name.length; index++) {
    if (name.charAt(index) === query.charAt(0)) previous[index] = 1 + boundaryBonus(name, index) - index
  }
  for (let queryIndex = 1; queryIndex < query.length; queryIndex++) {
    const current = Array(name.length).fill(noMatch) as number[]
    let left = noMatch
    let leftLeft = noMatch
    let bestGapped = noMatch
    for (const [index, prior] of previous.entries()) {
      if (leftLeft !== noMatch) bestGapped = Math.max(bestGapped, leftLeft + index - 2)
      if (name.charAt(index) === query.charAt(queryIndex)) {
        const bonus = 1 + boundaryBonus(name, index)
        let score = noMatch
        if (left !== noMatch) score = left + bonus + 4
        if (bestGapped !== noMatch) score = Math.max(score, bestGapped + bonus + 1 - index)
        current[index] = score
      }
      leftLeft = left
      left = prior
    }
    previous = current
  }
  let best = noMatch
  for (const score of previous) best = Math.max(best, score)
  return best === noMatch ? undefined : best
}
function fallbackRankByName<T extends { readonly name: string; readonly label?: string }>(
  items: readonly T[], rawQuery: string,
): readonly T[] {
  const query = rawQuery.toLowerCase()
  if (query === '') return items
  const ranked: { item: T; index: number; prefix: boolean; score: number }[] = []
  items.forEach((item, index) => {
    const keys = item.label === undefined ? [item.name] : [item.name, item.label]
    let prefix = false
    let score: number | undefined
    for (const key of keys) {
      const lower = key.toLowerCase()
      const keyScore = alignmentScore(lower, query)
      if (keyScore === undefined) continue
      prefix ||= lower.startsWith(query)
      score = score === undefined ? keyScore : Math.max(score, keyScore)
    }
    if (score !== undefined) ranked.push({ item, index, prefix, score })
  })
  ranked.sort((left, right) =>
    Number(right.prefix) - Number(left.prefix) || right.score - left.score || left.index - right.index)
  return ranked.map(match => match.item)
}
export const rankByName: <T extends { readonly name: string; readonly label?: string }>(
  items: readonly T[], rawQuery: string,
) => readonly T[] = primitives.rankByName ?? fallbackRankByName
