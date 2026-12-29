/** Composer model selection injection and inline label extension. */
import type { RemoteResult } from '@deepseek-ai/dsh-typert-protocol'
import type { ModelSelection } from '@deepseek-ai/dsh-api-remotes/client'
import type { ModelCatalogModel, ModelProviderGroup } from '@deepseek-ai/dsh-api-session-controller/types'
import type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
import type { ModelDirectoryState } from './directory.ts'

/** A plugin-owned detail pane registered into `conversation.input.model.pane`. */
export interface ModelMenuPaneRef {
  /** Registration key in the pane slot; marks the root button's `data-model-menu-pane`. */
  key: string
  /** Localized accessible name of the detail pane. */
  title: string
}

/** Owner data for the Team icon contributed to the model seat (DSH 0.4+). */
export interface ModelTeamIconOwner {
  /** Icon edge length in CSS pixels. */
  size: number
}

/** Catalog data for a model name inside the composer's existing controls. */
export interface ModelLabelOwner {
  /** Provider identity and localized display name; contains no connection configuration. */
  provider: Pick<ModelProviderGroup, 'id' | 'name'>
  /** The exact provider's model catalog entry. */
  model: ModelCatalogModel
  /** Trigger caption, root-menu current value, or selectable model row. */
  placement: 'trigger' | 'menu' | 'option'
  /** Whether this provider/model pair is the current selection. */
  selected: boolean
}

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    /** Session options appended after model and reasoning controls in the root menu. */
    'conversation.input.model.options': {
      kind: 'list'
      scope: 'session'
      owner: {
        /** Whether the composer currently refuses selection changes. */
        locked: boolean
        /** Close the menu and focus its trigger synchronously before opening another overlay. */
        dismiss: () => void
        /** Report a failed selection through the menu owner's persistent toast. */
        reportFailure: (message: string) => void
        /** Open a plugin-owned detail pane (0.3.0+; absent on 0.2.2 hosts). */
        openPane?: (pane: ModelMenuPaneRef) => void
      }
    }
    /**
     * Non-interactive inline model label; selection controls remain owner-managed.
     * Without a contribution, the badge precedes the catalog name in the trigger
     * and follows it in menus.
     * @example
     * return {
     *   inject: ['slots'],
     *   apply(ctx) {
     *     ctx.slots.inject('conversation.input.model.label', () => ctx.slots.register(
     *       { name: 'conversation.input.model.label' },
     *       ({ provider, model }) => React.createElement('span', { title: provider.name }, model.name),
     *     ))
     *   },
     * }
     */
    'conversation.input.model.label': {
      kind: 'single'
      scope: 'session'
      inline: true
      owner: ModelLabelOwner
    }
    /** Inline Team indicator (DSH 0.4+); declared so contributors register cleanly. */
    'conversation.input.model.teamIcon': {
      kind: 'single'
      scope: 'session'
      inline: true
      owner: ModelTeamIconOwner
    }
    /** Plugin-owned detail panes added in DSH 0.3.0; declared for coexistence. */
    'conversation.input.model.pane': {
      kind: 'keyed'
      scope: 'session'
      owner: {
        locked: boolean
        dismiss: () => void
        reportFailure: (message: string) => void
      }
    }
  }
}

/** Injected business face of the composer model seat. */
export interface ModelSelectInjected {
  /** Whether this session supports Agent-bound model inspection and selection. */
  available: boolean
  /** The session's shared directory store (same instance the /model popup reads). */
  directory: SnapshotStore<ModelDirectoryState>
  /** Ensure the shared advisory catalog is loaded (errors land on the store). */
  load: () => void
  /**
   * Choose a catalog badge's provider-authored text for the active locale.
   * @param text - the badge's literal text or translations.
   * @returns the text to display.
   */
  resolveText: (text: NonNullable<ModelCatalogModel['badge']>['text']) => string
  /**
   * Select a complete provider/model/reasoning selection.
   * @param selection - model selection and optional adapter-owned effort.
   * @returns the Host outcome, or undefined when this Session cannot select a model.
   */
  select: (selection: ModelSelection) => Promise<RemoteResult<void> | undefined>
}
