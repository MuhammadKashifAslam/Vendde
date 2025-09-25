import {createActions, createReducer} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {STEPS} from '../Constants';
import {Vehicle_types} from '../Models/ReduxModels/Vehicle_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  getOrderFunnelDetailByIdRequest: ['payload'],
  getOrderFunnelDetailByIdSuccess: ['data'],
  getOrderFunnelDetailByIdFailure: null,

  damageDeclarationToBeFixedRequest: ['payload'],
  damageDeclarationToBeFixedSuccess: ['data'],
  damageDeclarationToBeFixedFailure: null,
  addVehicleFromRequest: ['payload'],
  isReviewVehicle: ['payload'],
  addVehicleRequest: ['payload'],
  addVehicleSuccess: ['data'],
  addVehicleFailure: null,

  getCarFaxReportRequest: ['payload', 'onSuccess'],
  getCarFaxReportSuccess: ['data'],
  getCarFaxReportFailure: null,

  getCarFaxRequest: ['payload'],
  getCarFaxSuccess: ['data'],
  getCarFaxFailure: null,

  uploadGarageImagesRequest: ['payload', 'onSuccess'],
  uploadGarageImagesSuccess: ['data'],
  uploadGarageImagesFailure: null,

  getAllPhotosRequest: ['payload'],
  getAllPhotosSuccess: ['data'],
  getAllPhotosFailure: null,

  getValuationRequest: [
    'payload',
    'FunnelMuverId',
    'onSuccess',
    'vehicle_Data',
  ],
  getValuationSuccess: ['data'],
  getValuationFailure: null,

  getMarketPlaceListingRequest: ['payload', 'isPagination'],
  getMarketPlaceListingSuccess: ['data', 'isPagination'],
  getMarketPlaceListingFailure: null,

  getMarketPlaceListingSearchRequest: ['payload'],
  getMarketPlaceListingSearchSuccess: ['data'],
  getMarketPlaceListingSearchFailure: null,

  getMarketPlaceMuversRequest: ['payload', 'isPagination'],
  getMarketPlaceMuversSuccess: ['data', 'isPagination'],
  getMarketPlaceMuversFailure: null,

  getMuversDetailsByIdRequest: ['payload', 'hideLoading'],
  getMuversDetailsByIdSuccess: ['data'],
  getMuversDetailsByIdFailure: null,

  getMuversDetailByIdRequest: ['payload'],
  getMuversDetailByIdSuccess: ['data'],
  getMuversDetailByIdFailure: null,

  getGarageItemByVinRequest: ['payload', 'navigation'],
  getGarageItemByVinSuccess: ['data'],
  getGarageItemByVinFailure: null,

  getVehicleMetaDataRequest: ['payload'],
  getVehicleMetaDataSuccess: ['data'],
  getVehicleMetaDataFailure: null,

  getConfigurableValuesRequest: ['payload'],
  getConfigurableValuesSuccess: ['data'],
  getConfigurableValuesFailure: null,

  addVehicleStepRequest: ['payload', 'screen', 'flowType', 'step', 'onSuccess'],
  addVehicleStepSuccess: ['data'],
  addVehicleStepFailure: null,

  addGarageItemRequest: ['payload', 'screen', 'fromValuation'],
  addGarageItemSuccess: ['data'],
  addGarageItemFailure: null,

  addGarageDisclousureRequest: ['payload', 'screen'],
  addGarageDisclousureSuccess: ['data'],
  addGarageDisclousureFailure: null,

  addGarageValuationRequest: ['payload', 'screen', 'from', 'garageData'],
  addGarageValuationSuccess: ['data'],
  addGarageValuationFailure: null,

  uploadDocumentsRequest: ['payload', 'screen', 'onSuccess'],
  uploadDocumentsSuccess: ['data'],
  uploadDocumentsFailure: null,

  addVehicleField: ['payload', 'createNew'],

  addVehicleAngelImages: ['payload'],
  isDeliveryCheck: null,
  onToggleFavorite: null,
  onReloadMarketPlace: null,
  reloadGarage: null,
  resetVehicleRedux: null,
  resetVehicleData: null,
  addAngleImages: ['payload'],
  addVehicleImage: ['payload'],
  applyFilters: ['payload'],
  applyMuverFilters: ['payload'],
  setMyVehicleForTrade: ['data'],
  setIsDeliveryCheck: ['payload'],
  setVehicleForTrade: ['payload'],
  setTradeStep: ['payload'],
  getGarageDisclousureRequest: ['payload', 'fromVehicleModal'],
  getGarageDisclousureSuccess: ['data', 'fromVehicleModal'],
  getGarageDisclousureFailure: null,
  // setTradePrice: ['payload'],
  saveOrderFunnelRequest: ['payload'],
  saveOrderFunnelSuccess: ['data'],
  saveOrderFunnelFailure: null,

  LetsRollMuverRequest: ['payload'],
  LetsRollMuverSuccess: ['data'],
  LetsRollMuverFailure: null,

  vehicleHistoryRequest: ['payload'],
  vehicleHistorySuccess: ['data'],
  vehicleHistoryFailure: null,

  addGaragePaymentRequest: ['payload'],
  addGaragePaymentSuccess: ['data'],
  addGaragePaymentFailure: null,

  CarDetailShow: ['payload', 'type'],

  getDamageListRequest: ['payload'],
  getDamageListSuccess: ['data'],
  getDamageListFailure: null,

  saveDamageDeclarationRequest: ['payload', 'onSuccess'],
  saveDamageDeclarationSuccess: ['data'],
  saveDamageDeclarationFailure: null,

  getDamageDeclarationByGarageIdRequest: ['payload', 'removePointsOnRequest'],
  getDamageDeclarationByGarageIdSuccess: ['data'],
  getDamageDeclarationByGarageIdFailure: null,

  removeDamagePointRequest: ['payload'],
  removeDamagePointSuccess: ['data'],
  removeDamagePointFailure: null,

  getCheckListDataRequest: ['payload'],
  getCheckListDataSuccess: ['data'],
  getCheckListDataFailure: null,

  saveCheckListRequest: ['payload', 'onSuccess'],
  saveCheckListSuccess: ['data'],
  saveCheckListFailure: null,

  changeCheckListStatusRequest: [
    'payload',
    'pipeLineDealStatusId',
    'onSuccess',
    'notification',
  ],
  changeCheckListStatusSuccess: ['data'],
  changeCheckListStatusFailure: null,

  GetOrderFunnelByGarageAndFunnelTypeRequest: ['payload'],
  GetOrderFunnelByGarageAndFunnelTypeSuccess: ['data'],
  GetOrderFunnelByGarageAndFunnelTypeFailure: null,

  getMarketPlaceDetailByGarageIdRequest: ['payload'],
  getMarketPlaceDetailByGarageIdSuccess: ['data'],
  getMarketPlaceDetailByGarageIdFailure: null,

  saveFixedDamageRequest: ['payload'],
  saveFixedDamageSuccess: ['data'],
  saveFixedDamageFailure: null,

  marketCheckValueRangeRequest: ['payload'],
  marketCheckValueRangeSuccess: ['data'],
  marketCheckValueRangeFailure: null,

  getMarketPlaceStatisticRequest: ['payload'],
  getMarketPlaceStatisticSuccess: ['data'],
  getMarketPlaceStatisticFailure: null,

  getGarageItemRequest: ['payload', 'onSuccessGarage'],
  getGarageItemSuccess: ['data'],
  getGarageItemFailure: null,

  UploadImagesOneByOneRequest: ['payload'],
  UploadImagesOneByOneSuccess: ['data'],
  UploadImagesOneByOneFailure: null,
  BookTestDriveRequest: ['payload'],
  BookTestDriveSuccess: ['data'],
  BookTestDriveFailure: null,
});

export const VehicleTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getOrderFunnelDetailById: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getGarageItem: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  damageDeclarationToBeFixed: {
    data: null,
    error: null,
    payload: null,
    totalPrice: 0,
    loading: false,
  },

  getCarFaxReport: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getCarFax: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getMarketPlaceStatistic: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  addVehicleFrom: {
    data: null,
  },
  isReviewVehicle: {
    data: null,
  },

  CarDetailShow: {
    FavouriteCarDetailShow: false,
    GarageCarDetailShow: false,
    ListedCarDetailShow: false,
    SoldPurchaseCarDetailShow: false,
  },

  reviewListing: {
    vehicleDetails: {
      completed: false,
      message: 'Not added anything yet',
    },
    declaration: {
      completed: false,
      message: 'Not added anything yet',
    },
    story: {
      completed: false,
      message: 'Not added anything yet',
    },
    vehiclePhotos: {
      completed: false,
      message: 'Not added anything yet',
    },
    documents: {
      completed: true,
      message: 'Not added anything yet',
    },
  },
  saveOrderFunnel: {data: null, error: null, payload: null, loading: false},
  addVehicle: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  GetOrderFunnelByGarageAndFunnelType: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addVehicleStep: {
    data: null,
    error: null,
    payload: null,
    loading1: false,
    loading2: false,
    loading3: false,
    loading4: false,
    loading5: false,
    loading6: false,
    loading7: false,
    addVehicleDataChanged: true,
  },
  addGarageDisclousure: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addGaragePayment: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getGarageDisclousure: {
    data: null,
    vehicleModalData: null,
    error: null,
    payload: null,
    loading: false,
  },
  addVehicleAngelImages: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addGarageItem: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getAllPhotos: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },

  GetValuation: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  vehicle_Data: {
    safety: '',
    isEdit: false,
    garageImages: [],
    // use this when you want dummy vehicle

    // ...(__DEV__ ? Dummy_Vehicle : null),
  },
  toggleFavorite: false,
  reloadMarketPlace: false,
  reloadGarage: false,
  isDeliveryCheck: false,
  getVehicleData: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  carOverLaysGlobal: [],

  addGarageImages: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  vehicleHistory: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  marketPlaceListing: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  getMuversDetailById: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  marketPlaceMuvers: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },

  muverDetails: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  LetsRollMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  marketCheckValueRange: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  //making it for baase value we can can be uses as clear all filters
  filtersPayLoad: {
    filters: {
      searchFilter: '',
      pageNumber: 1,

      pageSize: 10,
      makes: null,
      models: null,
      minPrice: null,
      maxPrice: null,
      minYear: null,
      maxYear: null,
      minMilage: null,
      maxMilage: null,
      bodyTypes: null,
      color: null,
      entertainment: null,
      fuelType: null,
      tech: null,
      safety: null,
      comfort: null,
      utility: null,
      driveType: null,
      cylinders: null,
      transmissionType: null,
      monthlyPayment: null,
    },
  },

  appliedFilters: {
    filters: {
      searchFilter: '',
      pageNumber: 1,

      pageSize: 10,
      makes: null,
      models: null,
      minPrice: null,
      maxPrice: null,
      minYear: null,
      maxYear: null,
      minMilage: null,
      maxMilage: null,
      bodyTypes: null,
      color: null,
      entertainment: null,
      fuelType: null,
      tech: null,
      safety: null,
      comfort: null,
      utility: null,
      driveType: null,
      cylinders: null,
      transmissionType: null,
      monthlyPayment: null,
    },
  },

  muverFilterPayLoad: {
    filters: {
      pageNumber: 1,
      pageSize: 15,
      search: '',
      rating: 0,
      languageId: [],
      quizAttempted: false,
      locationFilter: {
        range: 0,
        location: '',
        limitProvince: false,
        nationWide: true,
      },
      filterType: null,
    },
  },

  muverAppliedFilters: {
    filters: {
      searchFilter: '',
      pageNumber: 1,
      pageSize: 16,
      quiz: null,
      rating: 0,
      language: null,
      locationFilter: {
        range: 0,
        location: '',
        limitProvince: false,
        nationWide: true,
      },
      filterType: null,
    },
  },

  getCalculatorValues: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  documentsUpload: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  garageValuation: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  vehicleMetaData: {},

  getVehicleMetaData: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  myVehicleForTrade: {data: null},
  vehicleForTrade: {},
  tradeStep: {step: null, price: null},

  getDamageList: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveDamageDeclaration: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getDamageDeclarationByGarageId: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  removeDamagePoint: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getCheckListData: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveCheckList: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  changeCheckListStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getMarketPlaceDetailByGarageId: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveFixedDamage: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  UploadImagesOneByOne: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  BookTestDrive: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

// export const VehicleSelectors = {
//   damageDeclarationToBeFixed: (state: Vehicle_types) =>
//     state.damageDeclarationToBeFixed,
//   getCarFax: (state: Vehicle_types) => state.getCarFax,
//   getCarFaxReport: (state:Vehicle_types) => state.getCarFaxReport,

//   getMuversDetailById: (state: Vehicle_types) => state.getMuversDetailById,
//   getMarketPlaceDetailByGarageId: (state: Vehicle_types) =>
//     state.getMarketPlaceDetailByGarageId,
//   addVehicleFrom: (state: Vehicle_types) => state.addVehicleFrom,
//   vehicle_Data: (state: Vehicle_types) => state.vehicle_Data,
//   vehicleHistory: (state: Vehicle_types) => state.vehicleHistory,
//   getGarageDisclousure: (state: Vehicle_types) => state.getGarageDisclousure,
//   LetsRollMuver: (state: Vehicle_types) => state.LetsRollMuver,
//   addGarageDisclousure: (state: Vehicle_types) => state.addGarageDisclousure,
//   addVehicleAngelImages: (state: Vehicle_types) => state.addVehicleAngelImages,
//   toggleFavorite: (state: Vehicle_types) => state.toggleFavorite,
//   reloadMarketPlace: (state: Vehicle_types) => state.reloadMarketPlace,
//   reloadGarage: (state: Vehicle_types) => state.toggleFavorite,
//   GetValuation: (state: Vehicle_types) => state.GetValuation,
//   addGarageItem: (state: Vehicle_types) => state.addGarageItem,
//   addVehicle: (state: Vehicle_types) => state.addVehicle,
//   carOverLaysGlobal: (state: Vehicle_types) => state.carOverLaysGlobal,
//   getAllPhotos: (state: Vehicle_types) => state.getAllPhotos,
//   marketPlaceListing: (state: Vehicle_types) => state.marketPlaceListing,
//   marketPlaceMuvers: (state: Vehicle_types) => state.marketPlaceMuvers,
//   filtersPayLoad: (state: Vehicle_types) => state.filtersPayLoad,
//   appliedFilters: (state: Vehicle_types) => state.appliedFilters,
//   reviewListing: (state: Vehicle_types) => state.reviewListing,
//   muverDetails: (state: Vehicle_types) => state.muverDetails,
//   getVehicleData: (state: Vehicle_types) => state.getVehicleData,
//   documentsUpload: (state: Vehicle_types) => state.documentsUpload,
//   vehicleMetaData: (state: Vehicle_types) => state.vehicleMetaData,
//   muverFilterPayLoad: (state: Vehicle_types) => state.muverFilterPayLoad,
//   muverAppliedFilters: (state: Vehicle_types) => state.muverAppliedFilters,
//   myVehicleForTrade: (state: Vehicle_types) => state.myVehicleForTrade,
//   vehicleForTrade: (state: Vehicle_types) => state.vehicleForTrade,
//   tradeStep: (state: Vehicle_types) => state.tradeStep,
//   garageValuation: (state: Vehicle_types) => state.garageValuation,
//   getVehicleMetaData: (state: Vehicle_types) => state.getVehicleMetaData,
//   addGaragePayment: (state: Vehicle_types) => state.addGaragePayment,
//   CarDetailShow: (state: Vehicle_types) => state.CarDetailShow,
//   getDamageList: (state: Vehicle_types) => state.getDamageList,
//   saveDamageDeclaration: (state: Vehicle_types) => state.saveDamageDeclaration,
//   getDamageDeclarationByGarageId: (state: Vehicle_types) =>
//     state.getDamageDeclarationByGarageId,

//   removeDamagePoint: (state: Vehicle_types) => state.removeDamagePoint,

//   getCheckListData: (state: Vehicle_types) => state.getCheckListData,

//   changeCheckListStatus: (state: Vehicle_types) => state.changeCheckListStatus,

//   saveCheckList: (state: Vehicle_types) => state.saveCheckList,
//   GetOrderFunnelByGarageAndFunnelType: (state: Vehicle_types) =>
//     state.GetOrderFunnelByGarageAndFunnelType,

//   saveFixedDamage: (state: Vehicle_types) => state.saveFixedDamage,
// };

/* ------------- Reducers ------------- */

export const getOrderFunnelDetailByIdRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    getOrderFunnelDetailById: {
      ...state.getOrderFunnelDetailById,
      loading: true,
      payload: payload,
    },
  });
};

export const getOrderFunnelDetailByIdSuccess = (
  state: Vehicle_types,
  {data}
) => {
  return state.merge({
    getOrderFunnelDetailById: {
      ...state.getOrderFunnelDetailById,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getOrderFunnelDetailByIdFailure = (state: Vehicle_types) => {
  return state.merge({
    getOrderFunnelDetailById: {
      ...state.getOrderFunnelDetailById,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const resetVehicleRedux = (state: Vehicle_types) => {
  return state.merge({
    vehicle_Data: INITIAL_STATE.vehicle_Data,
    carOverLaysGlobal: [],

    getDamageDeclarationByGarageId:
      INITIAL_STATE.getDamageDeclarationByGarageId,

    addGarageDisclousure: INITIAL_STATE.addGarageDisclousure,
    getGarageDisclousure: {
      ...state.getGarageDisclousure,
      vehicleModalData: null,
    },
    documentsUpload: INITIAL_STATE.documentsUpload,
    getAllPhotos: INITIAL_STATE.getAllPhotos,
    getCarFaxReport: INITIAL_STATE.getCarFaxReport,
    getCarFax: INITIAL_STATE.getCarFax,
  });
};

export const resetVehicleData = (state: Vehicle_types) => {
  return state.merge({
    reviewListing: INITIAL_STATE.reviewListing,
    vehicleHistory: INITIAL_STATE.vehicleHistory,
    getGarageDisclousure: INITIAL_STATE.getGarageDisclousure,
    addGarageDisclousure: INITIAL_STATE.addGarageDisclousure,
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
  });
};

export const damageDeclarationToBeFixedRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    damageDeclarationToBeFixed: {
      ...state.damageDeclarationToBeFixed,
      loading: true,
      payload: payload,
    },
  });
};

export const damageDeclarationToBeFixedSuccess = (
  state: Vehicle_types,
  {data}
) => {
  const totalCosmeticRepairPrice =
    data && data.reduce((t, item) => t + item?.estimatedAmount, 0);

  return state.merge({
    damageDeclarationToBeFixed: {
      ...state.damageDeclarationToBeFixed,
      loading: false,
      data: data || [],
      totalPrice: totalCosmeticRepairPrice,
      error: null,
    },
  });
};

export const damageDeclarationToBeFixedFailure = (state: Vehicle_types) => {
  return state.merge({
    damageDeclarationToBeFixed: {
      ...state.damageDeclarationToBeFixed,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const addVehicleFromRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    addVehicleFrom: {
      ...state.addVehicleFrom,
      loading: true,
      data: payload,
    },
  });
};

export const isReviewVehicle = (state: Vehicle_types, {payload}) => {
  return state.merge({
    isReviewVehicle: {
      ...state.isReviewVehicle,
      loading: true,
      data: payload,
    },
  });
};

export const CarDetailShow = (state: Vehicle_types, {payload, type}) => {
  return state.merge({
    CarDetailShow: {
      ...state.CarDetailShow,
      GarageCarDetailShow:
        payload?.type === 0
          ? payload?.value
          : state.CarDetailShow.GarageCarDetailShow,
      FavouriteCarDetailShow:
        payload?.type === 1
          ? payload?.value
          : state.CarDetailShow.FavouriteCarDetailShow,
      ListedCarDetailShow:
        payload?.type === 2
          ? payload?.value
          : state.CarDetailShow.ListedCarDetailShow,
      SoldPurchaseCarDetailShow:
        payload?.type === 3
          ? payload?.value
          : state.CarDetailShow.SoldPurchaseCarDetailShow,
    },
  });
};

export const setTradeStep = (state: Vehicle_types, {payload}) => {
  // return (state.tradeStep: payload);
  return state.merge({
    tradeStep: {
      ...state.tradeStep,

      step: payload,
    },
  });
};
export const setMyVehicleForTrade = (state: Vehicle_types, {data}) => {
  return state.merge({
    myVehicleForTrade: {
      ...state.myVehicleForTrade,
      data: data,
    },
  });
};
export const setVehicleForTrade = (state: Vehicle_types, {payload}) => {
  return state.merge({
    vehicleForTrade: {
      ...state.vehicleForTrade,
      ...payload,
    },
    myVehicleForTrade: {
      myVehicleForTrade: INITIAL_STATE.myVehicleForTrade,
    },
  });
};

export const addVehicleField = (state: Vehicle_types, {payload, createNew}) => {
  return state.merge({
    vehicle_Data: {
      ...(!createNew ? state.vehicle_Data : INITIAL_STATE.vehicle_Data),
      ...payload,
    },
  });
};

export const addAngleImages = (state: Vehicle_types, {payload}) => {
  if (payload === null) {
    return state;
  }
  return state.merge({
    carOverLaysGlobal: [...payload],
  });
};

export const onToggleFavorite = (state: Vehicle_types) => {
  return state.merge({
    toggleFavorite: !state.toggleFavorite,
  });
};
export const setIsDeliveryCheck = (state: Vehicle_types) => {
  return state.merge({
    isDeliveryCheck: !state.isDeliveryCheck,
  });
};
export const onReloadMarketPlace = (state: Vehicle_types) => {
  return state.merge({
    reloadMarketPlace: !state.reloadMarketPlace,
  });
};
export const reloadGarage = (state: Vehicle_types) => {
  return state.merge({
    reloadGarage: !state.reloadGarage,
  });
};

export const applyFilters = (state: Vehicle_types, {payload}) => {
  return state.merge({
    appliedFilters: {
      ...state.appliedFilters,
      ...payload,
    },
  });
};

export const applyMuverFilters = (state: Vehicle_types, {payload}) => {
  return state.merge({
    muverAppliedFilters: {
      ...state.muverAppliedFilters,

      ...payload,
    },
  });
};

export const addVehicleImage = (state: Vehicle_types, {payload}) => {
  return state.merge({
    carOverLaysGlobal: [...payload],
  });
};

export const uploadGarageImagesRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: true,
      loading5: false,
      loading6: false,
      loading7: false,

      payload: payload,
    },
  });
};

export const uploadGarageImagesSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
      addVehicleDataChanged: !state?.addVehicleStep?.addVehicleDataChanged,
      data: data,
      error: null,
    },
  });
};

export const uploadGarageImagesFailure = (state: Vehicle_types) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
      payload: null,
      error: true,
    },
  });
};

export const addVehicleRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    addVehicle: {
      ...state.addVehicle,
      loading: true,
      payload: payload,
    },
  });
};

export const addVehicleSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    addVehicle: {
      ...state.addVehicle,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addVehicleFailure = (state: Vehicle_types) => {
  return state.merge({
    addVehicle: {
      ...state.addVehicle,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getAllPhotosRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getAllPhotos: {
      ...state.getAllPhotos,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllPhotosSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getAllPhotos: {
      ...state.getAllPhotos,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllPhotosFailure = (state: Vehicle_types) => {
  return state.merge({
    getAllPhotos: {
      ...state.getAllPhotos,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMarketPlaceListingRequest = (
  state: Vehicle_types,
  {payload, isPagination}
) => {
  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },

    appliedFilters: {
      ...state.appliedFilters,
      ...payload,
    },
  });
};

export const getMarketPlaceListingSuccess = (
  state: Vehicle_types,
  {data, isPagination}
) => {
  //ADDED NEW

  const list = isPagination
    ? [...state.marketPlaceListing.data, ...data?.result]
    : data?.result;
  const noRemainingData = list?.length >= data?.totalRecords;
  //ADDED NEW

  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: false,
      //ADDED NEW
      totalItems: data?.totalRecords,
      noMoreData: noRemainingData,
      data: list,
      //ADDED NEW
      paginationLoading: false,

      error: null,
    },
  });
};

export const getMarketPlaceListingFailure = (state: Vehicle_types) => {
  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: false,
      paginationLoading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMarketPlaceListingSearchRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: true,
      payload: payload,
    },
  });
};

export const getMarketPlaceListingSearchSuccess = (
  state: Vehicle_types,
  {data}
) => {
  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMarketPlaceListingSearchFailure = (state: Vehicle_types) => {
  return state.merge({
    marketPlaceListing: {
      ...state.marketPlaceListing,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMarketPlaceMuversRequest = (
  state: Vehicle_types,
  {payload, isPagination}
) => {
  return state.merge({
    marketPlaceMuvers: {
      ...state.marketPlaceMuvers,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
    muverAppliedFilters: {
      ...state.muverAppliedFilters,
      ...payload,
    },
  });
};

export const getMarketPlaceMuversSuccess = (
  state: Vehicle_types,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.marketPlaceMuvers.data, ...data.result]
    : data.result;

  const noRemainingData = list?.length >= data?.totalRecords;

  return state.merge({
    marketPlaceMuvers: {
      ...state.marketPlaceMuvers,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalRecords,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getMarketPlaceMuversFailure = (state: Vehicle_types) => {
  return state.merge({
    marketPlaceMuvers: {
      ...state.marketPlaceMuvers,
      loading: false,
      paginationLoading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMuversDetailByIdRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getMuversDetailById: {
      ...state.getMuversDetailById,
      loading: true,
      payload: payload,
    },
  });
};

export const getMuversDetailByIdSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getMuversDetailById: {
      ...state.getMuversDetailById,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMuversDetailByIdFailure = (state: Vehicle_types) => {
  return state.merge({
    getMuversDetailById: {
      ...state.getMuversDetailById,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMuversDetailsByIdRequest = (
  state: Vehicle_types,
  {payload, hideLoading}
) => {
  return state.merge({
    muverDetails: {
      ...state.muverDetails,
      loading: hideLoading ? false : true,
      payload: payload,
    },
  });
};

export const getMuversDetailsByIdSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    muverDetails: {
      ...state.muverDetails,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMuversDetailsByIdFailure = (state: Vehicle_types) => {
  return state.merge({
    muverDetails: {
      ...state.muverDetails,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getGarageItemByVinRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getVehicleData: {
      ...state.getVehicleData,
      loading: true,
      payload: payload,
    },
  });
};

export const getGarageItemByVinSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getVehicleData: {
      ...state.getVehicleData,
      loading: false,
      error: null,
    },
    vehicle_Data: data ? data : state.vehicle_Data,
  });
};

export const getGarageItemByVinFailure = (state: Vehicle_types) => {
  return state.merge({
    getVehicleData: {
      ...state.getVehicleData,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const saveOrderFunnelRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: true,
      payload: payload,
    },
  });
};

export const saveOrderFunnelSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveOrderFunnelFailure = (state: Vehicle_types) => {
  return state.merge({
    saveOrderFunnel: {
      ...state.saveOrderFunnel,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getConfigurableValuesRequest = (
  state: Vehicle_types,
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

export const getConfigurableValuesSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getCalculatorValues: {
      ...state.getCalculatorValues,
      loading: false,
      data: data,
      error: null,
    },
  });
};
7;

export const getConfigurableValuesFailure = (state: Vehicle_types) => {
  return state.merge({
    getCalculatorValues: {
      ...state.getCalculatorValues,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addVehicleStepRequest = (
  state: Vehicle_types,

  {payload, screen, flowType, step}
) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,
      ...(step === STEPS.one ? {loading1: true} : null),
      ...(step === STEPS.two ? {loading2: true} : null),
      ...(step === STEPS.three ? {loading3: true} : null),

      ...(step === STEPS.four ? {loading4: true} : null),
      ...(step === STEPS.five ? {loading5: true} : null),
      ...(step === STEPS.six ? {loading6: true} : null),
      ...(step === STEPS.seven ? {loading7: true} : null),

      payload: payload,
    },
  });
};

export const addVehicleStepSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,

      data: data,
      error: null,
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
      addVehicleDataChanged: !state?.addVehicleStep?.addVehicleDataChanged,
    },

    vehicle_Data: {
      ...state.vehicle_Data,
      ...(typeof data === 'object'
        ? data
        : {garageId: data === 'updated' ? state.vehicle_Data.garageId : data}),
    },
  });
};

export const addVehicleStepFailure = (state: Vehicle_types) => {
  return state.merge({
    addVehicleStep: {
      ...state.addVehicleStep,

      payload: null,
      error: true,
      loading1: false,
      loading2: false,
      loading3: false,
      loading4: false,
      loading5: false,
      loading6: false,
      loading7: false,
    },
  });
};
export const addGarageItemRequest = (
  state: Vehicle_types,
  {payload, screen, fromValuation}
) => {
  return state.merge({
    addGarageItem: {
      ...state.addGarageItem,
      loading: true,
      payload: payload,
    },
  });
};
export const addGarageItemSuccess = (
  state: Vehicle_types,
  {payload, screen}
) => {
  return state.merge({
    addGarageItem: {
      ...state.addGarageItem,
      loading: false,
      data: payload,
    },
  });
};
export const addGarageItemFailure = (
  state: Vehicle_types,
  {payload, screen}
) => {
  return state.merge({
    addGarageItem: {
      ...state.addGarageItem,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const uploadDocumentsRequest = (
  state: Vehicle_types,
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

export const uploadDocumentsSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    documentsUpload: {
      ...state.documentsUpload,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const uploadDocumentsFailure = (state: Vehicle_types) => {
  return state.merge({
    documentsUpload: {
      ...state.documentsUpload,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

//

export const getVehicleMetaDataRequest = (state: Vehicle_types) => {
  return state.merge({
    getVehicleMetaData: {
      ...state.getVehicleMetaData,
      loading: true,
    },
  });
};

export const getVehicleMetaDataSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    vehicleMetaData: {
      ...state.vehicleMetaData,
      ...data,
    },
    getVehicleMetaData: {
      ...state.getVehicleMetaData,
      loading: false,
      error: null,
    },
  });
};

export const getVehicleMetaDataFailure = (state: Vehicle_types) => {
  return state.merge({
    vehicleMetaData: {
      ...state.vehicleMetaData,
    },
    getVehicleMetaData: {
      ...state.getVehicleMetaData,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const getValuationRequest = (
  state: Vehicle_types,
  {payload, FunnelMuverId, screen}
) => {
  return state.merge({
    GetValuation: {
      ...state.GetValuation,
      loading: true,
      payload: payload,
    },
  });
};
export const getValuationSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    GetValuation: {
      ...state.GetValuation,
      loading: false,
      data: data,
    },
  });
};
export const getValuationFailure = (state: Vehicle_types, {data}) => {
  return state.merge({
    GetValuation: {
      ...state.GetValuation,
      payload: null,
      loading: false,
      error: true,
      data: data,
    },
  });
};

export const addGarageDisclousureRequest = (
  state: Vehicle_types,
  {payload, screen}
) => {
  return state.merge({
    addGarageDisclousure: {
      ...state.addGarageDisclousure,
      loading: true,
      payload: payload,
    },
  });
};

export const addGarageDisclousureSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    addGarageDisclousure: {
      ...state.addGarageDisclousure,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addGarageDisclousureFailure = (state: Vehicle_types) => {
  return state.merge({
    addGarageDisclousure: {
      ...state.addGarageDisclousure,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addGarageValuationRequest = (
  state: Vehicle_types,
  {payload, screen, from, garageData}
) => {
  return state.merge({
    garageValuation: {
      ...state.garageValuation,
      loading: true,
      payload: payload,
    },

    reloadGarage: !state.reloadGarage,
  });
};

export const addGarageValuationSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    garageValuation: {
      ...state.garageValuation,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addGarageValuationFailure = (state: Vehicle_types) => {
  return state.merge({
    garageValuation: {
      ...state.garageValuation,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getGarageDisclousureRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    getGarageDisclousure: {
      ...state.getGarageDisclousure,
      loading: true,
      payload: payload,
    },
  });
};
export const getGarageDisclousureSuccess = (
  state: Vehicle_types,
  {data, fromVehicleModal}
) => {
  return state.merge({
    getGarageDisclousure: {
      ...state.getGarageDisclousure,
      loading: false,

      ...(fromVehicleModal ? {vehicleModalData: data} : {data: data}),
    },
  });
};
export const getGarageDisclousureFailure = (state: Vehicle_types) => {
  return state.merge({
    getGarageDisclousure: {
      ...state.getGarageDisclousure,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const LetsRollMuverRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    LetsRollMuver: {
      ...state.LetsRollMuver,
      loading: true,
      payload: payload,
    },
  });
};

export const LetsRollMuverSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    LetsRollMuver: {
      ...state.LetsRollMuver,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const LetsRollMuverFailure = (state: Vehicle_types) => {
  return state.merge({
    LetsRollMuver: {
      ...state.LetsRollMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const vehicleHistoryRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    vehicleHistory: {
      ...state.vehicleHistory,
      loading: true,
      payload: payload,
    },
  });
};

export const vehicleHistorySuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    vehicleHistory: {
      ...state.vehicleHistory,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const vehicleHistoryFailure = (state: Vehicle_types) => {
  return state.merge({
    vehicleHistory: {
      ...state.vehicleHistory,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addGaragePaymentRequest = (
  state: Vehicle_types,
  {payload, type}
) => {
  return state.merge({
    addGaragePayment: {
      ...state.addGaragePayment,
      loading: true,
      payload: payload,
    },
  });
};

export const addGaragePaymentSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    addGaragePayment: {
      ...state.addGaragePayment,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addGaragePaymentFailure = (state: Vehicle_types) => {
  return state.merge({
    addGaragePayment: {
      ...state.addGaragePayment,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDamageListRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getDamageList: {
      ...state.getDamageList,
      loading: true,
      payload: payload,
    },
  });
};

export const getDamageListSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getDamageList: {
      ...state.getDamageList,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getDamageListFailure = (state: Vehicle_types) => {
  return state.merge({
    getDamageList: {
      ...state.getDamageList,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const saveDamageDeclarationRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    saveDamageDeclaration: {
      ...state.saveDamageDeclaration,
      loading: true,
      payload: payload,
    },
  });
};

export const saveDamageDeclarationSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    saveDamageDeclaration: {
      ...state.saveDamageDeclaration,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveDamageDeclarationFailure = (state: Vehicle_types) => {
  return state.merge({
    saveDamageDeclaration: {
      ...state.saveDamageDeclaration,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDamageDeclarationByGarageIdRequest = (
  state: Vehicle_types,
  {payload, removePointsOnRequest}
) => {
  return state.merge({
    getDamageDeclarationByGarageId: {
      ...state.getDamageDeclarationByGarageId,
      loading: true,

      data: removePointsOnRequest
        ? []
        : state?.getDamageDeclarationByGarageId?.data,
      payload: payload,
    },
  });
};

export const getDamageDeclarationByGarageIdSuccess = (
  state: Vehicle_types,
  {data}
) => {
  return state.merge({
    getDamageDeclarationByGarageId: {
      ...state.getDamageDeclarationByGarageId,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getDamageDeclarationByGarageIdFailure = (state: Vehicle_types) => {
  return state.merge({
    getDamageDeclarationByGarageId: {
      ...state.getDamageDeclarationByGarageId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const removeDamagePointRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    removeDamagePoint: {
      ...state.removeDamagePoint,
      loading: true,
      payload: payload,
    },
  });
};

export const removeDamagePointSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    removeDamagePoint: {
      ...state.removeDamagePoint,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const removeDamagePointFailure = (state: Vehicle_types) => {
  return state.merge({
    removeDamagePoint: {
      ...state.removeDamagePoint,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getCheckListDataRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getCheckListData: {
      ...state.getCheckListData,
      loading: true,
      payload: payload,
    },
  });
};

export const getCheckListDataSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getCheckListData: {
      ...state.getCheckListData,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getCheckListDataFailure = (state: Vehicle_types) => {
  return state.merge({
    getCheckListData: {
      ...state.getCheckListData,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const saveCheckListRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    saveCheckList: {
      ...state.saveCheckList,
      loading: true,
      payload: payload,
    },
  });
};

export const saveCheckListSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    saveCheckList: {
      ...state.saveCheckList,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveCheckListFailure = (state: Vehicle_types) => {
  return state.merge({
    saveCheckList: {
      ...state.saveCheckList,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const changeCheckListStatusRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    changeCheckListStatus: {
      ...state.changeCheckListStatus,
      loading: true,
      payload: payload,
    },
  });
};

export const changeCheckListStatusSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    changeCheckListStatus: {
      ...state.changeCheckListStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const changeCheckListStatusFailure = (state: Vehicle_types) => {
  return state.merge({
    changeCheckListStatus: {
      ...state.changeCheckListStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const GetOrderFunnelByGarageAndFunnelTypeRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    GetOrderFunnelByGarageAndFunnelType: {
      ...state.GetOrderFunnelByGarageAndFunnelType,
      loading: true,
      payload: payload,
    },
  });
};

export const GetOrderFunnelByGarageAndFunnelTypeSuccess = (
  state: Vehicle_types,
  {data}
) => {
  return state.merge({
    GetOrderFunnelByGarageAndFunnelType: {
      ...state.GetOrderFunnelByGarageAndFunnelType,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const GetOrderFunnelByGarageAndFunnelTypeFailure = (
  state: Vehicle_types
) => {
  return state.merge({
    GetOrderFunnelByGarageAndFunnelType: {
      ...state.GetOrderFunnelByGarageAndFunnelType,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMarketPlaceDetailByGarageIdRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    getMarketPlaceDetailByGarageId: {
      ...state.getMarketPlaceDetailByGarageId,
      loading: true,
      payload: payload,
    },
  });
};

export const getMarketPlaceDetailByGarageIdSuccess = (
  state: Vehicle_types,
  {data}
) => {
  return state.merge({
    getMarketPlaceDetailByGarageId: {
      ...state.getMarketPlaceDetailByGarageId,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMarketPlaceDetailByGarageIdFailure = (state: Vehicle_types) => {
  return state.merge({
    getMarketPlaceDetailByGarageId: {
      ...state.getMarketPlaceDetailByGarageId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const saveFixedDamageRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    saveFixedDamage: {
      ...state.saveFixedDamage,
      loading: true,
      payload: payload,
    },
  });
};

export const saveFixedDamageSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    saveFixedDamage: {
      ...state.saveFixedDamage,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveFixedDamageFailure = (state: Vehicle_types) => {
  return state.merge({
    saveFixedDamage: {
      ...state.saveFixedDamage,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getCarFaxRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getCarFax: {
      ...state.getCarFax,
      loading: true,
      payload: payload,
    },
  });
};

export const getCarFaxSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getCarFax: {
      ...state.getCarFax,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getCarFaxFailure = (state: Vehicle_types) => {
  return state.merge({
    getCarFax: {
      ...state.getCarFax,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getCarFaxReportRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getCarFaxReport: {
      ...state.getCarFaxReport,
      loading: true,
      payload: payload,
    },
  });
};

export const getCarFaxReportSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getCarFaxReport: {
      ...state.getCarFaxReport,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getCarFaxReportFailure = (state: Vehicle_types) => {
  return state.merge({
    getCarFaxReport: {
      ...state.getCarFaxReport,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const marketCheckValueRangeRequest = (
  state: Vehicle_types,
  {payload}
) => {
  return state.merge({
    marketCheckValueRange: {
      ...state.marketCheckValueRange,
      loading: true,
      payload: payload,
    },
  });
};

export const marketCheckValueRangeSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    marketCheckValueRange: {
      ...state.marketCheckValueRange,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const marketCheckValueRangeFailure = (state: Vehicle_types) => {
  return state.merge({
    marketCheckValueRange: {
      ...state.marketCheckValueRange,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getGarageItemRequest = (state: Vehicle_types, {payload}) => {
  return state.merge({
    getGarageItem: {
      ...state.getGarageItem,
      loading: true,
      payload: payload,
    },
  });
};

export const getGarageItemSuccess = (state: Vehicle_types, {data}) => {
  return state.merge({
    getGarageItem: {
      ...state.getGarageItem,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getGarageItemFailure = (state: Vehicle_types) => {
  return state.merge({
    getGarageItem: {
      ...state.getGarageItem,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMarketPlaceStatisticRequest = (state: Interface, {payload}) => {
  return state.merge({
    getMarketPlaceStatistic: {
      ...state.getMarketPlaceStatistic,
      loading: true,
      payload: payload,
    },
  });
};

export const getMarketPlaceStatisticSuccess = (state: Interface, {data}) => {
  return state.merge({
    getMarketPlaceStatistic: {
      ...state.getMarketPlaceStatistic,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMarketPlaceStatisticFailure = (state: Interface) => {
  return state.merge({
    getMarketPlaceStatistic: {
      ...state.getMarketPlaceStatistic,
      loading: false,
      payload: null,
      error: true,
      data: null,
    },
  });
};

export const UploadImagesOneByOneRequest = (state: Interface, {payload}) => {
  return state.merge({
    UploadImagesOneByOne: {
      ...state.UploadImagesOneByOne,
      loading: true,
      payload: payload,
    },
  });
};

export const UploadImagesOneByOneSuccess = (state: Interface, {data}) => {
  return state.merge({
    UploadImagesOneByOne: {
      ...state.UploadImagesOneByOne,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const UploadImagesOneByOneFailure = (state: Interface) => {
  return state.merge({
    UploadImagesOneByOne: {
      ...state.UploadImagesOneByOne,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const BookTestDriveRequest = (state: Interface, {payload}) => {
  return state.merge({
    BookTestDrive: {
      ...state.BookTestDrive,
      loading: true,
      payload: payload,
    },
  });
};

export const BookTestDriveSuccess = (state: Interface, {data}) => {
  return state.merge({
    BookTestDrive: {
      ...state.BookTestDrive,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const BookTestDriveFailure = (state: Interface) => {
  return state.merge({
    BookTestDrive: {
      ...state.BookTestDrive,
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
  [Types.ADD_VEHICLE_REQUEST]: addVehicleRequest,
  [Types.ADD_VEHICLE_SUCCESS]: addVehicleSuccess,
  [Types.ADD_VEHICLE_FAILURE]: addVehicleFailure,
  [Types.UPLOAD_GARAGE_IMAGES_REQUEST]: uploadGarageImagesRequest,
  [Types.UPLOAD_GARAGE_IMAGES_SUCCESS]: uploadGarageImagesSuccess,
  [Types.UPLOAD_GARAGE_IMAGES_FAILURE]: uploadGarageImagesFailure,

  [Types.GET_ALL_PHOTOS_REQUEST]: getAllPhotosRequest,
  [Types.GET_ALL_PHOTOS_SUCCESS]: getAllPhotosSuccess,
  [Types.GET_ALL_PHOTOS_FAILURE]: getAllPhotosFailure,

  [Types.GET_MARKET_PLACE_LISTING_REQUEST]: getMarketPlaceListingRequest,
  [Types.GET_MARKET_PLACE_LISTING_SUCCESS]: getMarketPlaceListingSuccess,
  [Types.GET_MARKET_PLACE_LISTING_FAILURE]: getMarketPlaceListingFailure,

  [Types.GET_MARKET_PLACE_MUVERS_REQUEST]: getMarketPlaceMuversRequest,
  [Types.GET_MARKET_PLACE_MUVERS_SUCCESS]: getMarketPlaceMuversSuccess,
  [Types.GET_MARKET_PLACE_MUVERS_FAILURE]: getMarketPlaceMuversFailure,

  [Types.GET_MUVERS_DETAILS_BY_ID_REQUEST]: getMuversDetailsByIdRequest,
  [Types.GET_MUVERS_DETAILS_BY_ID_SUCCESS]: getMuversDetailsByIdSuccess,
  [Types.GET_MUVERS_DETAILS_BY_ID_FAILURE]: getMuversDetailsByIdFailure,

  [Types.GET_MARKET_PLACE_LISTING_SEARCH_REQUEST]:
    getMarketPlaceListingSearchRequest,
  [Types.GET_MARKET_PLACE_LISTING_SEARCH_SUCCESS]:
    getMarketPlaceListingSearchSuccess,
  [Types.GET_MARKET_PLACE_LISTING_SEARCH_FAILURE]:
    getMarketPlaceListingSearchFailure,

  [Types.GET_GARAGE_ITEM_BY_VIN_REQUEST]: getGarageItemByVinRequest,
  [Types.GET_GARAGE_ITEM_BY_VIN_SUCCESS]: getGarageItemByVinSuccess,
  [Types.GET_GARAGE_ITEM_BY_VIN_FAILURE]: getGarageItemByVinFailure,

  [Types.GET_CONFIGURABLE_VALUES_REQUEST]: getConfigurableValuesRequest,
  [Types.GET_CONFIGURABLE_VALUES_SUCCESS]: getConfigurableValuesSuccess,
  [Types.GET_CONFIGURABLE_VALUES_FAILURE]: getConfigurableValuesFailure,

  [Types.SAVE_ORDER_FUNNEL_REQUEST]: saveOrderFunnelRequest,
  [Types.SAVE_ORDER_FUNNEL_SUCCESS]: saveOrderFunnelSuccess,
  [Types.SAVE_ORDER_FUNNEL_FAILURE]: saveOrderFunnelFailure,

  [Types.ADD_VEHICLE_STEP_REQUEST]: addVehicleStepRequest,
  [Types.ADD_VEHICLE_STEP_SUCCESS]: addVehicleStepSuccess,
  [Types.ADD_VEHICLE_STEP_FAILURE]: addVehicleStepFailure,

  [Types.ADD_GARAGE_ITEM_REQUEST]: addGarageItemRequest,
  [Types.ADD_GARAGE_ITEM_SUCCESS]: addGarageItemSuccess,
  [Types.ADD_GARAGE_ITEM_FAILURE]: addGarageItemFailure,

  [Types.UPLOAD_DOCUMENTS_REQUEST]: uploadDocumentsRequest,
  [Types.UPLOAD_DOCUMENTS_SUCCESS]: uploadDocumentsSuccess,
  [Types.UPLOAD_DOCUMENTS_FAILURE]: uploadDocumentsFailure,

  [Types.GET_VEHICLE_META_DATA_REQUEST]: getVehicleMetaDataRequest,
  [Types.GET_VEHICLE_META_DATA_SUCCESS]: getVehicleMetaDataSuccess,
  [Types.GET_VEHICLE_META_DATA_FAILURE]: getVehicleMetaDataFailure,

  [Types.GET_VALUATION_REQUEST]: getValuationRequest,
  [Types.GET_VALUATION_SUCCESS]: getValuationSuccess,
  [Types.GET_VALUATION_FAILURE]: getValuationFailure,

  [Types.ADD_GARAGE_DISCLOUSURE_REQUEST]: addGarageDisclousureRequest,
  [Types.ADD_GARAGE_DISCLOUSURE_SUCCESS]: addGarageDisclousureSuccess,
  [Types.ADD_GARAGE_DISCLOUSURE_FAILURE]: addGarageDisclousureFailure,

  [Types.GET_GARAGE_DISCLOUSURE_REQUEST]: getGarageDisclousureRequest,
  [Types.GET_GARAGE_DISCLOUSURE_SUCCESS]: getGarageDisclousureSuccess,
  [Types.GET_GARAGE_DISCLOUSURE_FAILURE]: getGarageDisclousureFailure,

  [Types.ADD_GARAGE_VALUATION_REQUEST]: addGarageValuationRequest,
  [Types.ADD_GARAGE_VALUATION_SUCCESS]: addGarageValuationSuccess,
  [Types.ADD_GARAGE_VALUATION_FAILURE]: addGarageValuationFailure,

  [Types.VEHICLE_HISTORY_REQUEST]: vehicleHistoryRequest,
  [Types.VEHICLE_HISTORY_SUCCESS]: vehicleHistorySuccess,
  [Types.VEHICLE_HISTORY_FAILURE]: vehicleHistoryFailure,

  [Types.LETS_ROLL_MUVER_REQUEST]: LetsRollMuverRequest,
  [Types.LETS_ROLL_MUVER_SUCCESS]: LetsRollMuverSuccess,
  [Types.LETS_ROLL_MUVER_FAILURE]: LetsRollMuverFailure,

  [Types.GET_ORDER_FUNNEL_DETAIL_BY_ID_REQUEST]:
    getOrderFunnelDetailByIdRequest,
  [Types.GET_ORDER_FUNNEL_DETAIL_BY_ID_SUCCESS]:
    getOrderFunnelDetailByIdSuccess,
  [Types.GET_ORDER_FUNNEL_DETAIL_BY_ID_FAILURE]:
    getOrderFunnelDetailByIdFailure,

  [Types.ADD_GARAGE_PAYMENT_REQUEST]: addGaragePaymentRequest,
  [Types.ADD_GARAGE_PAYMENT_SUCCESS]: addGaragePaymentSuccess,
  [Types.ADD_GARAGE_PAYMENT_FAILURE]: addGaragePaymentFailure,

  [Types.GET_DAMAGE_LIST_REQUEST]: getDamageListRequest,
  [Types.GET_DAMAGE_LIST_SUCCESS]: getDamageListSuccess,
  [Types.GET_DAMAGE_LIST_FAILURE]: getDamageListFailure,

  [Types.ADD_VEHICLE_FIELD]: addVehicleField,
  [Types.SET_IS_DELIVERY_CHECK]: setIsDeliveryCheck,
  [Types.ADD_ANGLE_IMAGES]: addAngleImages,
  [Types.RESET_VEHICLE_REDUX]: resetVehicleRedux,
  [Types.RESET_VEHICLE_DATA]: resetVehicleData,

  [Types.ON_TOGGLE_FAVORITE]: onToggleFavorite,
  [Types.ON_RELOAD_MARKET_PLACE]: onReloadMarketPlace,

  [Types.RELOAD_GARAGE]: reloadGarage,
  [Types.ADD_VEHICLE_IMAGE]: addVehicleImage,

  [Types.APPLY_FILTERS]: applyFilters,

  [Types.APPLY_MUVER_FILTERS]: applyMuverFilters,

  [Types.CAR_DETAIL_SHOW]: CarDetailShow,

  [Types.ADD_VEHICLE_FROM_REQUEST]: addVehicleFromRequest,

  [Types.IS_REVIEW_VEHICLE]: isReviewVehicle,

  [Types.SAVE_DAMAGE_DECLARATION_REQUEST]: saveDamageDeclarationRequest,
  [Types.SAVE_DAMAGE_DECLARATION_SUCCESS]: saveDamageDeclarationSuccess,
  [Types.SAVE_DAMAGE_DECLARATION_FAILURE]: saveDamageDeclarationFailure,

  [Types.GET_DAMAGE_DECLARATION_BY_GARAGE_ID_REQUEST]:
    getDamageDeclarationByGarageIdRequest,

  [Types.GET_DAMAGE_DECLARATION_BY_GARAGE_ID_SUCCESS]:
    getDamageDeclarationByGarageIdSuccess,
  [Types.GET_DAMAGE_DECLARATION_BY_GARAGE_ID_FAILURE]:
    getDamageDeclarationByGarageIdFailure,

  [Types.REMOVE_DAMAGE_POINT_REQUEST]: removeDamagePointRequest,
  [Types.REMOVE_DAMAGE_POINT_SUCCESS]: removeDamagePointSuccess,
  [Types.REMOVE_DAMAGE_POINT_FAILURE]: removeDamagePointFailure,

  [Types.GET_CHECK_LIST_DATA_REQUEST]: getCheckListDataRequest,
  [Types.GET_CHECK_LIST_DATA_SUCCESS]: getCheckListDataSuccess,
  [Types.GET_CHECK_LIST_DATA_FAILURE]: getCheckListDataFailure,

  [Types.SAVE_CHECK_LIST_REQUEST]: saveCheckListRequest,
  [Types.SAVE_CHECK_LIST_SUCCESS]: saveCheckListSuccess,
  [Types.SAVE_CHECK_LIST_FAILURE]: saveCheckListFailure,

  [Types.CHANGE_CHECK_LIST_STATUS_REQUEST]: changeCheckListStatusRequest,
  [Types.CHANGE_CHECK_LIST_STATUS_SUCCESS]: changeCheckListStatusSuccess,
  [Types.CHANGE_CHECK_LIST_STATUS_FAILURE]: changeCheckListStatusFailure,

  [Types.GET_MUVERS_DETAIL_BY_ID_REQUEST]: getMuversDetailByIdRequest,
  [Types.GET_MUVERS_DETAIL_BY_ID_SUCCESS]: getMuversDetailByIdSuccess,
  [Types.GET_MUVERS_DETAIL_BY_ID_FAILURE]: getMuversDetailByIdFailure,

  [Types.GET_MARKET_PLACE_DETAIL_BY_GARAGE_ID_REQUEST]:
    getMarketPlaceDetailByGarageIdRequest,
  [Types.GET_MARKET_PLACE_DETAIL_BY_GARAGE_ID_SUCCESS]:
    getMarketPlaceDetailByGarageIdSuccess,
  [Types.GET_MARKET_PLACE_DETAIL_BY_GARAGE_ID_FAILURE]:
    getMarketPlaceDetailByGarageIdFailure,

  [Types.GET_ORDER_FUNNEL_BY_GARAGE_AND_FUNNEL_TYPE_REQUEST]:
    GetOrderFunnelByGarageAndFunnelTypeRequest,
  [Types.GET_ORDER_FUNNEL_BY_GARAGE_AND_FUNNEL_TYPE_SUCCESS]:
    GetOrderFunnelByGarageAndFunnelTypeSuccess,
  [Types.GET_ORDER_FUNNEL_BY_GARAGE_AND_FUNNEL_TYPE_FAILURE]:
    GetOrderFunnelByGarageAndFunnelTypeFailure,

  [Types.SAVE_FIXED_DAMAGE_REQUEST]: saveFixedDamageRequest,
  [Types.SAVE_FIXED_DAMAGE_SUCCESS]: saveFixedDamageSuccess,
  [Types.SAVE_FIXED_DAMAGE_FAILURE]: saveFixedDamageFailure,

  [Types.DAMAGE_DECLARATION_TO_BE_FIXED_REQUEST]:
    damageDeclarationToBeFixedRequest,
  [Types.DAMAGE_DECLARATION_TO_BE_FIXED_SUCCESS]:
    damageDeclarationToBeFixedSuccess,
  [Types.DAMAGE_DECLARATION_TO_BE_FIXED_FAILURE]:
    damageDeclarationToBeFixedFailure,

  [Types.GET_CAR_FAX_REQUEST]: getCarFaxRequest,
  [Types.GET_CAR_FAX_SUCCESS]: getCarFaxSuccess,
  [Types.GET_CAR_FAX_FAILURE]: getCarFaxFailure,

  [Types.GET_CAR_FAX_REPORT_REQUEST]: getCarFaxReportRequest,
  [Types.GET_CAR_FAX_REPORT_SUCCESS]: getCarFaxReportSuccess,
  [Types.GET_CAR_FAX_REPORT_FAILURE]: getCarFaxReportFailure,

  [Types.MARKET_CHECK_VALUE_RANGE_REQUEST]: marketCheckValueRangeRequest,
  [Types.MARKET_CHECK_VALUE_RANGE_SUCCESS]: marketCheckValueRangeSuccess,
  [Types.MARKET_CHECK_VALUE_RANGE_FAILURE]: marketCheckValueRangeFailure,

  [Types.GET_GARAGE_ITEM_REQUEST]: getGarageItemRequest,
  [Types.GET_GARAGE_ITEM_SUCCESS]: getGarageItemSuccess,
  [Types.GET_GARAGE_ITEM_FAILURE]: getGarageItemFailure,

  [Types.GET_MARKET_PLACE_STATISTIC_REQUEST]: getMarketPlaceStatisticRequest,
  [Types.GET_MARKET_PLACE_STATISTIC_SUCCESS]: getMarketPlaceStatisticSuccess,
  [Types.GET_MARKET_PLACE_STATISTIC_FAILURE]: getMarketPlaceStatisticFailure,

  [Types.UPLOAD_IMAGES_ONE_BY_ONE_REQUEST]: UploadImagesOneByOneRequest,
  [Types.UPLOAD_IMAGES_ONE_BY_ONE_SUCCESS]: UploadImagesOneByOneSuccess,
  [Types.UPLOAD_IMAGES_ONE_BY_ONE_FAILURE]: UploadImagesOneByOneFailure,

  [Types.BOOK_TEST_DRIVE_REQUEST]: BookTestDriveRequest,
  [Types.BOOK_TEST_DRIVE_SUCCESS]: BookTestDriveSuccess,
  [Types.BOOK_TEST_DRIVE_FAILURE]: BookTestDriveFailure,
});
