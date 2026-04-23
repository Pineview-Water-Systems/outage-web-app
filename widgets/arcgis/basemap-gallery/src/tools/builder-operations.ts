import type { extensionSpec, IMAppConfig } from 'jimu-core'
//import { defaultMessages as jimuUIMessage } from 'jimu-ui'
import defaultMessages from '../setting/translations/default'
import type { IMConfig } from '../config'
import { isBasemapFromUrl } from '../utils'

export default class BuilderOperations implements extensionSpec.BuilderOperationsExtension {
  id = 'basemap-gallery-builder-operation'
  widgetId: string

  getTranslationKey (appConfig: IMAppConfig): Promise<extensionSpec.TranslationKey[]> {
    const customBasemaps = (appConfig.widgets[this.widgetId].config as IMConfig).customBasemaps
    const keys: extensionSpec.TranslationKey[] = []
    const config = appConfig.widgets[this.widgetId].config as IMConfig
    if (customBasemaps?.length > 0) {
      customBasemaps.forEach((basemapInfo, index) => {
        if (isBasemapFromUrl(basemapInfo)) {
          keys.push({
            keyType: 'value',
            key: `widgets.${this.widgetId}.config.customBasemaps[${index}].title`,
            label: {
              key: 'label',
              enLabel: defaultMessages.basemapLabelForML
            },
            nav: config.customBasemaps[index].title,
            valueType: 'text'
          })
        }
      })
    }

    return Promise.resolve(keys)
  }
}
