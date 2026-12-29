/**
 * Cross-version loader for the host React primitive kit.
 *
 * DSH 0.2.x exports the kit from the package root. Starting with 0.3.0 the
 * root became the empty host entry and the kit moved to `./client`; importing
 * the root on 0.3+/0.4 yields an empty namespace. The client bundle factory
 * provides `require`, so probe `./client` first and fall back to the root.
 */
import type * as PrimitivesModule from '@deepseek-ai/dsh-client-ui-primitives'

type Primitives = typeof PrimitivesModule

declare const require: (id: string) => unknown

function loadPrimitives(): Primitives {
  const req = require
  try {
    const client = req('@deepseek-ai/dsh-client-ui-primitives/client') as Partial<Primitives> | undefined
    if (client !== undefined && client !== null && typeof client === 'object'
      && client.IconDataOutlineRegular !== undefined) {
      return client as Primitives
    }
  } catch {
    // 0.2.x has no ./client export; fall through to the package root.
  }
  return req('@deepseek-ai/dsh-client-ui-primitives') as Primitives
}

export const primitives: Primitives = loadPrimitives()

export const {
  Button,
  IconCheckOutlineRegular,
  IconChevronDownOutlineRegular,
  IconChevronLeftOutlineRegular,
  IconChevronRightOutlineRegular,
  IconCloseFillRegular,
  IconDataOutlineRegular,
  IconInfoOutlineRegular,
  IconWarningOutlineRegular,
  Input,
  MenuSurface,
  StateDot,
  Switch,
  Tag,
  Toast,
  Tooltip,
} = primitives as unknown as Record<string, any>
