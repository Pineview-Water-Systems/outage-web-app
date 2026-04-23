import type { extensionSpec, IMAppConfig } from 'jimu-core'
import { defaultMessages } from 'jimu-ui'
import type { IMConfig } from '../config'
import { getKeysInSqlExprBuilder } from 'jimu-ui/basic/sql-expression-runtime'

export default class BuilderOperations implements extensionSpec.BuilderOperationsExtension {
  id = 'filter-builder-operation'
  widgetId: string

  getTranslationKey (appConfig: IMAppConfig): Promise<extensionSpec.TranslationKey[]> {
    const keys: extensionSpec.TranslationKey[] = []
    const config = appConfig.widgets[this.widgetId].config as IMConfig
    config.filterItems?.forEach((filterItem, filterIndex) => {
      keys.push({
        keyType: 'group',
        key: `widgets.${this.widgetId}.config.filterItems[${filterIndex}].name`,
        label: filterItem.name
      })
      keys.push({
        keyType: 'value',
        key: `widgets.${this.widgetId}.config.filterItems[${filterIndex}].name`,
        label: {
          key: 'label',
          enLabel: defaultMessages.label
        },
        valueType: 'text'
      })
      // add keys from sql expression builder
      if (filterItem.sqlExprObj) {
        const sqlKeys = getKeysInSqlExprBuilder(filterItem.sqlExprObj, `widgets.${this.widgetId}.config.filterItems[${filterIndex}].sqlExprObj`)
        sqlKeys.length > 0 && keys.push(...sqlKeys)
      }
    })
    return Promise.resolve(keys)
  }
}
