import type { extensionSpec, IMAppConfig } from 'jimu-core'
import { defaultMessages as jimuUIMessage } from 'jimu-ui'
import defaultMessage from '../setting/translations/default'
const messages = Object.assign({}, jimuUIMessage, defaultMessage)
export default class BuilderOperations implements extensionSpec.BuilderOperationsExtension {
  id = 'text-builder-operation'
  widgetId: string

  getTranslationKey (appConfig: IMAppConfig): Promise<extensionSpec.TranslationKey[]> {
    const keys: extensionSpec.TranslationKey[] = []
    if (appConfig.widgets[this.widgetId].config?.tooltip) {
      keys.push({
        keyType: 'value',
        key: `widgets.${this.widgetId}.config.tooltip`,
        label: {
          key: 'tooltip',
          enLabel: messages.tooltip
        },
        valueType: 'expression'
      })
    }
    if (appConfig.widgets[this.widgetId].config.text) {
      keys.push({
        keyType: 'value',
        key: `widgets.${this.widgetId}.config.text`,
        label: {
          key: 'textContent',
          enLabel: messages.textContent
        },
        valueType: 'rich-text-with-plugins'
      })
    }

    return Promise.resolve(keys)
  }
}