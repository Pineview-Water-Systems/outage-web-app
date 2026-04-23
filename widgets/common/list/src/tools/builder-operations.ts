import type { extensionSpec, IMAppConfig } from 'jimu-core'
import { defaultMessages as jimuUIMessage } from 'jimu-ui'
import type { IMConfig } from '../config'
import defaultMessage from '../setting/translations/default'
import { getKeysInSqlExprBuilder } from 'jimu-ui/basic/sql-expression-runtime'
const messages = Object.assign({}, jimuUIMessage, defaultMessage)
export default class BuilderOperations implements extensionSpec.BuilderOperationsExtension {
  id = 'button-builder-operation'
  widgetId: string

  getTranslationKey (appConfig: IMAppConfig): Promise<extensionSpec.TranslationKey[]> {
    const widgetConfig = appConfig.widgets[this.widgetId].config as IMConfig
    let keys: extensionSpec.TranslationKey[] = []
    if (widgetConfig.noDataMessage) {
      keys.push({
        keyType: 'value',
        key: `widgets.${this.widgetId}.config.noDataMessage`,
        label: {
          key: 'noDataMessage',
          enLabel: messages.noDataMessage
        },
        valueType: 'text'
      })
    }
    if (widgetConfig.searchHint) {
      keys.push({
        keyType: 'value',
        key: `widgets.${this.widgetId}.config.searchHint`,
        label: {
          key: 'hint',
          enLabel: messages.hint
        },
        nav: `${messages.tools}/${messages.SearchLabel}/${messages.hint}`,
        valueType: 'text'
      })
    }
    if (widgetConfig.sorts && widgetConfig.sorts?.length > 0) {
      widgetConfig.sorts.forEach((sort, index) => {
        keys.push({
          keyType: 'value',
          key: `widgets.${this.widgetId}.config.sorts[${index}].ruleOptionName`,
          label: {
            key: 'sortOptionName',
            enLabel: messages.sortOptionName
          },
          nav: `${messages.tools}/${messages.sort}/${sort.ruleOptionName}/${messages.sortOptionName}`,
          valueType: 'text'
        })
      })
    }

    if (widgetConfig?.filter?.parts && widgetConfig?.filter?.parts?.length > 0) {
      const keysOfFilter = getKeysInSqlExprBuilder(widgetConfig?.filter, `widgets.${this.widgetId}.config.filter`)
      keys = keys.concat(keysOfFilter)
    }

    return Promise.resolve(keys)
  }
}
