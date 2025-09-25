import {createActions, createReducer} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {Funnel_types} from '../Models/ReduxModels/Funnel_types';
/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  cancelOrderFunnelRequest: ['payload', 'garageId', 'onSuccess'],
  cancelOrderFunnelSuccess: ['data'],
  getPDFRequest: ['payload', 'downloadFile'],
  getPDFSuccess: ['data'],
  getPDFFailure: null,
  cancelOrderFunnelFailure: null,
  orderRequiredDetailRequest: ['payload'],
  orderRequiredDetailSuccess: ['data'],
  orderRequiredDetailFailure: null,
  getAllPhotosRequest: ['payload'],
  getAllPhotosSuccess: ['data'],
  getAllPhotosFailure: null,

  uploadDocumentsRequest: ['payload', 'screen'],
  uploadDocumentsSuccess: ['data'],
  uploadDocumentsFailure: null,

  resetFunnelRedux: null,
  resetVehicleData: null,

  setIGotThisRedux: ['payload'],

  setMyVehicleForTrade: ['data'],
  setVehicleForTrade: ['payload'],
  setTradeStep: ['payload'],
  // setTradePrice: ['payload'],
  saveOrderFunnelRequest: ['payload', 'getGarageData'],
  saveOrderFunnelSuccess: ['data'],
  saveOrderFunnelFailure: null,

  getDocumentByGarageIdRequest: ['payload'],
  getDocumentByGarageIdSuccess: ['data'],
  getDocumentByGarageIdFailure: null,

  getGarageItemByIdRequest: ['payload', 'Status'],
  getGarageItemByIdSuccess: ['data', 'Status'],
  getGarageItemByIdFailure: [null],

  addFunnelRequest: ['payload', 'screen', 'valuationData', 'from'],
  addFunnelSuccess: ['data'],
  addFunnelFailure: null,
  signAgreementRequest: [
    'agreementData',
    'payload',
    'goToScreen',
    'pipeLineStatusUpload',
    'notification',
  ],
  signAgreementSuccess: ['data'],
  signAgreementFailure: null,
  setFunnelMuver: ['payload'],
  reSubmitAgreementRequest: ['payload', 'agreementData'],
  reSubmitAgreementSuccess: ['data'],
  reSubmitAgreementFailure: null,
});

export const FunnelTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getPDF: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    code: null,
  },

  cancelOrderFunnel: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  orderRequiredDetail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveOrderFunnel: {data: null, error: null, payload: null, loading: false},
  garageIdDocuments: {data: null, error: null, payload: null, loading: false},
  documentsUpload: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  myVehicleForTrade: {data: null, loading: false},
  vehicleForTrade: {data: null, loading: false},
  tradeStep: {step: null, price: null},
  garageItem: {data: null, error: null, payload: null, loading: false},

  addFunnel: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  signAgreement: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  funnelMuver: {},
  reSubmitAgreement: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  setIGotThisRedux: {
    data: null,
  },
});

/* ------------- Selectors ------------- */

export const FunnelSelectors = {
  getAllPhotos: (state: Funnel_types) => state.getAllPhotos,
  orderRequiredDetail: (state: Funnel_types) => state.orderRequiredDetail,
  documentsUpload: (state: Funnel_types) => state.documentsUpload,
  cancelOrderFunnel: (state: Funnel_types) => state.cancelOrderFunnel,

  myVehicleForTrade: (state: Funnel_types) => state.myVehicleForTrade,
  vehicleForTrade: (state: Funnel_types) => state.vehicleForTrade,
  tradeStep: (state: Funnel_types) => state.tradeStep,
  addFunnel: (state: Funnel_types) => state.addFunnel,
  funnelMuver: (state: Funnel_types) => state.funnelMuver,
  reSubmitAgreement: (state: Funnel_types) => state.reSubmitAgreement,
  garageIdDocuments: (state: Funnel_types) => state.garageIdDocuments,
};

/* ------------- Reducers ------------- */

export const getPDFRequest = (state: Funnel_types, {payload}) => {
  return state.merge({
    getPDF: {
      ...state.getPDF,
      loading: true,
      payload: payload,
    },
  });
};

export const getPDFSuccess = (state: Funnel_types, {data}) => {
  // const aseCoe = () => {

  // };

  // let baseUri = Buffer.from(data, 'utf-8').toString('base64');

  // export function fromBase64(encoded) {.toString('ascii')
  //   return Buffer.from(encoded, 'base64').toString('utf8')
  // }
  return state.merge({
    getPDF: {
      ...state.getPDF,
      loading: false,
      data: `data:application/pdf;base64,` + data,
      code: data,
      error: null,
    },
  });
};

export const getPDFFailure = (state: Funnel_types) => {
  return state.merge({
    getPDF: {
      ...state.getPDF,
      loading: false,
      payload: null,
      data: null,
      code: null,
      error: true,
    },
  });
};

export const resetFunnelRedux = (state: Funnel_types) => {
  return state.merge({
    vehicle_Data: INITIAL_STATE.vehicle_Data,
    getAllPhotos: INITIAL_STATE.getAllPhotos,
    myVehicleForTrade: INITIAL_STATE.myVehicleForTrade,
    // vehicleForTrade: INITIAL_STATE.vehicleForTrade,
    // tradeStep: INITIAL_STATE.tradeStep,
    addFunnel: INITIAL_STATE.addFunnel,
    garageIdDocuments: INITIAL_STATE.garageIdDocuments,
    funnelMuver: INITIAL_STATE.funnelMuver,
  });
};
export const orderRequiredDetailRequest = (state: Funnel_types, {payload}) => {
  return state.merge({
    orderRequiredDetail: {
      ...state.orderRequiredDetail,
      loading: true,
      payload: payload,
    },
  });
};

export const setIGotThisRedux = (state: Funnel_types, {payload}) => {
  return state.merge({
    setIGotThisRedux: {
      ...state.orderRequiredDetail,
      data: payload,
    },
  });
};

export const orderRequiredDetailSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    orderRequiredDetail: {
      ...state.orderRequiredDetail,
      loading: false,
      data: data?.agreement
        ? {
            ...data?.agreement,
            paymentDetail: {...data?.paymentDetail},
            orderFunnel: {...data, paymentDetail: null},
          }
        : data,
      error: null,
    },
  });
};

export const orderRequiredDetailFailure = (state: Funnel_types) => {
  return state.merge({
    orderRequiredDetail: {
      ...state.orderRequiredDetail,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const setFunnelMuver = (state: Funnel_types, {payload}) => {
  return state.merge({
    funnelMuver: {
      ...payload,
    },
  });
};

export const resetVehicleData = (state: Funnel_types) => {
  return state.merge({
    reviewListing: INITIAL_STATE.reviewListing,
    addVehicleAngelImages: INITIAL_STATE.addVehicleAngelImages,
    addGarageItem: INITIAL_STATE.addGarageItem,
    GetValuation: INITIAL_STATE.GetValuation,
    addVehicle: INITIAL_STATE.addVehicle,
    addVehicleStep: INITIAL_STATE.addVehicleStep,
    getAllPhotos: INITIAL_STATE.getAllPhotos,
    vehicle_Data: INITIAL_STATE.vehicle_Data,
    getVehicleData: INITIAL_STATE.getVehicleData,
    carOverLaysGlobal: INITIAL_STATE.carOverLaysGlobal,
    addGarageImages: INITIAL_STATE.addGarageImages,
    marketPlaceListing: INITIAL_STATE.marketPlaceListing,
    marketPlaceMuvers: INITIAL_STATE.marketPlaceMuvers,
    muverDetails: INITIAL_STATE.muverDetails,
    filtersPayLoad: INITIAL_STATE.filtersPayLoad,
    appliedFilters: INITIAL_STATE.appliedFilters,
    muverFilterPayLoad: INITIAL_STATE.muverFilterPayLoad,
    muverAppliedFilters: INITIAL_STATE.muverAppliedFilters,
    getCalculatorValues: INITIAL_STATE.getCalculatorValues,
    documentsUpload: INITIAL_STATE.documentsUpload,
    vehicleMetaData: INITIAL_STATE.vehicleMetaData,
    myVehicleForTrade: INITIAL_STATE.myVehicleForTrade,
    vehicleForTrade: INITIAL_STATE.vehicleForTrade,
    tradeStep: INITIAL_STATE.tradeStep,
    garageItem: INITIAL_STATE.garageItem,
  });
};

export const cancelOrderFunnelRequest = (
  state: Funnel_types,
  {payload, garageId}
) => {
  return state.merge({
    cancelOrderFunnel: {
      ...state.cancelOrderFunnel,
      loading: true,
      payload: payload,
    },
  });
};

export const cancelOrderFunnelSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    cancelOrderFunnel: {
      ...state.cancelOrderFunnel,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const cancelOrderFunnelFailure = (state: Funnel_types) => {
  return state.merge({
    cancelOrderFunnel: {
      ...state.cancelOrderFunnel,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const setTradeStep = (state: Funnel_types, {payload}) => {
  // return (state.tradeStep: payload);
  return state.merge({
    tradeStep: {
      ...state.tradeStep,

      step: payload,
    },
  });
};
export const setMyVehicleForTrade = (state: Funnel_types, {data}) => {
  return state.merge({
    myVehicleForTrade: {
      data: data,
      loading: false,
    },
  });
};
export const setVehicleForTrade = (state: Funnel_types, {payload}) => {
  return state.merge({
    vehicleForTrade: {
      // ...state.vehicleForTrade,
      data: payload,
      loading: false,
    },
    // myVehicleForTrade: {
    //   myVehicleForTrade: INITIAL_STATE.myVehicleForTrade,
    // },
  });
};

export const addVehicleImage = (state: Funnel_types, {payload}) => {
  return state.merge({
    carOverLaysGlobal: [...payload],
  });
};

export const saveOrderFunnelRequest = (
  state: Funnel_types,
  {payload, getGarageData}
) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: true,
      payload: payload,
    },
  });
};

export const saveOrderFunnelSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveOrderFunnelFailure = (state: Funnel_types) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const signAgreementRequest = (state, {payload}) => {
  return state.merge({
    signAgreement: {
      ...state.signAgreement,
      loading: true,
      payload: payload,
    },
  });
};

export const signAgreementSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    signAgreement: {
      ...state.signAgreement,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const signAgreementFailure = (state: Funnel_types) => {
  return state.merge({
    signAgreement: {
      ...state.signAgreement,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDocumentByGarageIdRequest = (
  state: Funnel_types,
  {payload}
) => {
  return state.merge({
    garageIdDocuments: {
      ...state.garageIdDocuments,
      loading: true,
      payload: payload,
    },
  });
};

export const getDocumentByGarageIdSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    garageIdDocuments: {
      ...state.garageIdDocuments,
      loading: false,
      data: data,

      error: null,
    },
  });
};

export const getDocumentByGarageIdFailure = (state: Funnel_types) => {
  return state.merge({
    garageIdDocuments: {
      ...state.garageIdDocuments,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getConfigurableValuesRequest = (
  state: Funnel_types,
  {payload}
) => {
  return state.merge({
    getCalculatorValues: {
      ...state.getCalculatorValues,
      loading: true,
      payload: payload,
    },
  });
};

export const uploadDocumentsRequest = (
  state: Funnel_types,
  {payload, screen}
) => {
  return state.merge({
    documentsUpload: {
      ...state.documentsUpload,
      loading: true,
      payload: payload,
    },
  });
};

export const uploadDocumentsSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    documentsUpload: {
      ...state.documentsUpload,
      loading: false,
      data: data,
      error: null,
    },
    vehicle_Data: {
      ...state.vehicle_Data,
      garageId: data,
    },
  });
};

export const uploadDocumentsFailure = (state: Funnel_types) => {
  return state.merge({
    documentsUpload: {
      ...state.documentsUpload,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getGarageItemByIdRequest = (
  state: Funnel_types,
  {payload, Status}
) => {
  return payload.Status === 'vehicleForTrade'
    ? state.merge({
        vehicleForTrade: {
          ...state.vehicleForTrade,
          loading: true,
        },
        garageItem: {
          ...state.garageItem,
          loading: true,
          payload: payload,
        },
      })
    : state.merge({
        myVehicleForTrade: {
          // data: payload,
          ...state.myVehicleForTrade,
          loading: true,
        },
        garageItem: {
          ...state.garageItem,
          loading: true,
          payload: payload,
        },
      });
};

export const getGarageItemByIdSuccess = (
  state: Funnel_types,
  {data, Status}
) => {
  return Status === 'vehicleForTrade'
    ? state.merge({
        vehicleForTrade: {
          // ...state.vehicleForTrade,
          data: data,
          loading: false,
        },
        garageItem: {
          ...state.garageItem,
          loading: false,
          data: data,
          error: null,
        },
      })
    : state.merge({
        myVehicleForTrade: {
          data: data,
          loading: false,
        },
        garageItem: {
          ...state.garageItem,
          loading: false,
          data: data,
          error: null,
        },
      });
};

export const getGarageItemByIdFailure = (state: Funnel_types) => {
  return state.merge({
    garageItem: {
      ...state.garageItem,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addFunnelRequest = (
  state,
  {payload, screen, valuationData, from}
) => {
  return state.merge({
    addFunnel: {
      ...state.addFunnel,
      loading: true,
      payload: payload,
    },
  });
};

export const addFunnelSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    addFunnel: {
      ...state.addFunnel,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addFunnelFailure = (state: Funnel_types) => {
  return state.merge({
    addFunnel: {
      ...state.addFunnel,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const reSubmitAgreementRequest = (
  state: Funnel_types,
  {payload, agreementData}
) => {
  return state.merge({
    reSubmitAgreement: {
      ...state.reSubmitAgreement,
      loading: true,
      payload: payload,
    },
  });
};

export const reSubmitAgreementSuccess = (state: Funnel_types, {data}) => {
  return state.merge({
    reSubmitAgreement: {
      ...state.reSubmitAgreement,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const reSubmitAgreementFailure = (state: Funnel_types) => {
  return state.merge({
    reSubmitAgreement: {
      ...state.reSubmitAgreement,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.SET_TRADE_STEP]: setTradeStep,
  [Types.SET_MY_VEHICLE_FOR_TRADE]: setMyVehicleForTrade,
  [Types.SET_VEHICLE_FOR_TRADE]: setVehicleForTrade,

  [Types.SAVE_ORDER_FUNNEL_REQUEST]: saveOrderFunnelRequest,
  [Types.SAVE_ORDER_FUNNEL_SUCCESS]: saveOrderFunnelSuccess,
  [Types.SAVE_ORDER_FUNNEL_FAILURE]: saveOrderFunnelFailure,

  [Types.SIGN_AGREEMENT_REQUEST]: signAgreementRequest,
  [Types.SIGN_AGREEMENT_SUCCESS]: signAgreementSuccess,
  [Types.SIGN_AGREEMENT_FAILURE]: signAgreementFailure,

  [Types.ADD_FUNNEL_REQUEST]: addFunnelRequest,
  [Types.ADD_FUNNEL_SUCCESS]: addFunnelSuccess,
  [Types.ADD_FUNNEL_FAILURE]: addFunnelFailure,

  [Types.GET_DOCUMENT_BY_GARAGE_ID_REQUEST]: getDocumentByGarageIdRequest,
  [Types.GET_DOCUMENT_BY_GARAGE_ID_SUCCESS]: getDocumentByGarageIdSuccess,
  [Types.GET_DOCUMENT_BY_GARAGE_ID_FAILURE]: getDocumentByGarageIdFailure,

  //getGarageItemByIdRequest
  [Types.UPLOAD_DOCUMENTS_REQUEST]: uploadDocumentsRequest,
  [Types.UPLOAD_DOCUMENTS_SUCCESS]: uploadDocumentsSuccess,
  [Types.UPLOAD_DOCUMENTS_FAILURE]: uploadDocumentsFailure,

  [Types.GET_GARAGE_ITEM_BY_ID_REQUEST]: getGarageItemByIdRequest,
  [Types.GET_GARAGE_ITEM_BY_ID_SUCCESS]: getGarageItemByIdSuccess,
  [Types.GET_GARAGE_ITEM_BY_ID_FAILURE]: getGarageItemByIdFailure,

  [Types.RESET_FUNNEL_REDUX]: resetFunnelRedux,
  [Types.RESET_VEHICLE_DATA]: resetVehicleData,
  [Types.SET_FUNNEL_MUVER]: setFunnelMuver,

  [Types.RE_SUBMIT_AGREEMENT_REQUEST]: reSubmitAgreementRequest,
  [Types.RE_SUBMIT_AGREEMENT_SUCCESS]: reSubmitAgreementSuccess,
  [Types.RE_SUBMIT_AGREEMENT_FAILURE]: reSubmitAgreementFailure,

  [Types.ORDER_REQUIRED_DETAIL_REQUEST]: orderRequiredDetailRequest,
  [Types.ORDER_REQUIRED_DETAIL_SUCCESS]: orderRequiredDetailSuccess,
  [Types.ORDER_REQUIRED_DETAIL_FAILURE]: orderRequiredDetailFailure,

  [Types.CANCEL_ORDER_FUNNEL_REQUEST]: cancelOrderFunnelRequest,
  [Types.CANCEL_ORDER_FUNNEL_SUCCESS]: cancelOrderFunnelSuccess,
  [Types.CANCEL_ORDER_FUNNEL_FAILURE]: cancelOrderFunnelFailure,

  [Types.GET_PDF_REQUEST]: getPDFRequest,
  [Types.GET_PDF_SUCCESS]: getPDFSuccess,
  [Types.GET_PDF_FAILURE]: getPDFFailure,

  [Types.SET_I_GOT_THIS_REDUX]: setIGotThisRedux,
});
