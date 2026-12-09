/**
 * Temporary diagnostic boundary: the model menu's options list silently swallows
 * occupant failures, so the row wraps itself and prints the message instead.
 */

import { Component, createElement, type ErrorInfo, type ReactNode } from 'react'

/** Props of the diagnostic boundary. */
interface RowBoundaryProps {
  /** Row content. */
  children: ReactNode
}

/** State of the diagnostic boundary. */
interface RowBoundaryState {
  /** Message of the caught error, when one was thrown. */
  message: string | undefined
}

/** Render the row, or the message that stopped it. */
export class RowBoundary extends Component<RowBoundaryProps, RowBoundaryState> {
  state: RowBoundaryState = { message: undefined }

  static getDerivedStateFromError(error: unknown): RowBoundaryState {
    return { message: error instanceof Error ? error.message : String(error) }
  }

  componentDidCatch(_error: unknown, _info: ErrorInfo): void {}

  render(): ReactNode {
    if (this.state.message !== undefined) {
      return createElement('div', {
        'data-diag': 'row-error',
        style: { color: '#e5484d', fontSize: 11, padding: '4px 8px', wordBreak: 'break-word' },
      }, `ROW-ERROR: ${this.state.message}`)
    }
    return this.props.children
  }
}
