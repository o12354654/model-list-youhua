/**
 * The "模型列表优化" row in the model menu's options list, directly below the
 * Agent Teams switch and built from the same controls so the two rows read as
 * one group.
 */

import { Button, IconInfoOutlineRegular, Switch, Tooltip } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsLocale, PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import { layeredPreference, useLayered } from './layered.ts'
import css from './LayeredToggle.module.css'

/** Full props of the layering switch row. */
export type LayeredToggleProps = PropsRuntime<'conversation.input.model.options'> & PropsLocale<'model'>

/**
 * Render the persisted layering switch.
 * @param props - menu lock state and localized copy.
 * @returns the switch row.
 */
export function LayeredToggle({ locked, t }: LayeredToggleProps) {
  const enabled = useLayered()
  return (
    <div className={css.row}>
      <span className={css.label}>
        <span>{t('options.layered.label')}</span>
        <Tooltip label={t('options.layered.description')} side="top" delayMs={300} maxWidth={300} portal openOnClick>
          <Button variant="ghost" size="sm" className={css.infoButton} aria-label={t('options.layered.info')}>
            <IconInfoOutlineRegular size={11} aria-hidden="true" />
          </Button>
        </Tooltip>
      </span>
      <Switch
        className={css.toggle}
        checked={enabled}
        disabled={locked}
        label={t('options.layered.label')}
        onChange={(next) => { layeredPreference.set(next) }}
      />
    </div>
  )
}
