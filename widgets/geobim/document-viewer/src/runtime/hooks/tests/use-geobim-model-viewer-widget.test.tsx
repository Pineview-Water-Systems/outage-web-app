// NOTE: Need to import jimu-core again for type consistency
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import * as JimuCore from 'jimu-core'
import { renderHook, type RenderHookResult } from '@testing-library/react'
import {
  useGeoBimModelViewerWidget,
  type GeoBimModelViewerWidgetContextType,
} from '../use-geobim-model-viewer-widget'
import type { DocumentSelectionContextType } from '../use-document-selection'
import type { SelectedBimDocument } from 'widgets/shared-code/geobim'

// jimu-core mocks
jest.mock('jimu-core', () => {
  const jimuCore: typeof JimuCore = jest.requireActual('jimu-core')
  return {
    __esModule: true,
    ...jimuCore,
    ReactRedux: {
      ...jimuCore.ReactRedux,
      useSelector: () => jest.fn(),
      useDispatch: () => jest.fn(),
    },
  }
})

jest.mock(
  'widgets/shared-code/geobim',
  () => ({
    useGeoBIM: jest.fn(() => ({
      geoBIMLoading: false,
      geoBIMInitialized: true,
    })),
    useLinks: () => jest.fn(),
    useMultipleSelectionWarning: jest.fn().mockReturnValue({
      multipleFeatureSelectionWarning: false,
      cancelMultipleFeatureSelectionWarning: jest.fn(),
    }),
    modelViewerLinkedDocumentSelector: jest.fn(),
    areModelViewerLinkedDocumentsEqual: jest.fn(),
    areIDocumentsEqual: jest.fn(),
  }),
  {
    virtual: true,
  },
)

let useDocumentSelectionMock: DocumentSelectionContextType

jest.mock('../use-document-selection', () => ({
  useDocumentSelection: () => useDocumentSelectionMock,
}))

describe('useGeoBimModelViewerWidget', () => {
  let selectedBimDocument: SelectedBimDocument = { document: null, selectedIds: [] }

  let renderResult: RenderHookResult<
    GeoBimModelViewerWidgetContextType,
    {
      widgetId: string
    }
  >

  const i18nMessage = jest.fn((id) => id)

  beforeEach(() => {
    selectedBimDocument = {
      document: {
        displayName: 'Test Document',
        url: 'urn:testdocument',
        isDefault: true,
        fileName: 'TestDocument.rvt',
      },
      selectedIds: ['bim1', 'bim2'],
    }

    useDocumentSelectionMock = {
      bimDocument: selectedBimDocument,
      documentLoading: false,
      multipleFeatureSelectionWarning: false,
      cancelMultipleFeatureSelectionWarning: jest.fn(),
    }
  })

  it('returns correct context values', () => {
    renderResult = renderHook(() =>
      useGeoBimModelViewerWidget('widget1', false, jest.fn(), i18nMessage),
    )

    expect(renderResult.result.current.modelViewerTitle).toBe(
      selectedBimDocument.document?.displayName,
    )
    expect(renderResult.result.current.documentLoading).toBe(
      useDocumentSelectionMock.documentLoading,
    )
    expect(renderResult.result.current.widgetLoading).toBe(false)
    expect(renderResult.result.current.multipleFeatureSelectionWarning).toBe(
      useDocumentSelectionMock.multipleFeatureSelectionWarning,
    )
    expect(
      renderResult.result.current.cancelMultipleFeatureSelectionWarning,
    ).toBe(useDocumentSelectionMock.cancelMultipleFeatureSelectionWarning)
  })

  describe('when multiple features are selected', () => {
    beforeEach(() => {
      useDocumentSelectionMock.multipleFeatureSelectionWarning = true
    })

    it('returns correct model viewer title', () => {
      renderResult = renderHook(() =>
        useGeoBimModelViewerWidget('widget1', false, jest.fn(), i18nMessage),
      )

      expect(renderResult.result.current.modelViewerTitle).toBe(
        'widgetTitle', // Default widget title
      )
    })
  })
})
