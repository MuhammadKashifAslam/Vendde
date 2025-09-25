import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {Category_types} from '../Models/ReduxModels/Category_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  resetCategoryRedux: null,
  detailReset: null,

  approveTransactionRequest: ['payload'],
  approveTransactionSuccess: ['data'],
  approveTransactionFailure: null,

  returnTransactionRequest: ['payload', 'onSuccess'],
  returnTransactionSuccess: ['data'],
  returnTransactionFailure: null,

  removeGarageVehicleRequest: ['payload'],
  fetchCategoryListRequest: ['payload'],
  fetchCategoryListSuccess: ['data'],
  fetchCategoryListFailure: null,

  soldPurchaseListRequest: ['payload'],
  soldPurchaseListSuccess: ['data'],
  soldPurchaseListFailure: null,

  garageVehiclesListRequest: ['payload', 'isPagination'],
  garageVehiclesListSuccess: ['data', 'isPagination', 'totalItems'],
  garageVehiclesListFailure: null,

  garageVehicleListForFunnelRequest: ['payload', 'isPagination'],
  garageVehicleListForFunnelSuccess: ['data', 'isPagination', 'totalItems'],
  garageVehicleListForFunnelFailure: null,

  favouriteVehiclesListRequest: ['payload', 'isPagination'],
  favouriteVehiclesListSuccess: ['data', 'isPagination', 'totalItems'],
  favouriteVehiclesListFailure: null,

  listedVehiclesListRequest: ['payload', 'isPagination'],
  listedVehiclesListSuccess: ['data', 'isPagination', 'totalItems'],
  listedVehiclesListFailure: null,

  fetchCarDetailRequest: ['garage_id'],
  fetchCarDetailSuccess: ['data'],
  fetchCarDetailFailure: null,

  fetchGarageCarDetailRequest: ['garage_id'],
  fetchGarageCarDetailSuccess: ['data'],
  fetchGarageCarDetailFailure: null,

  fetchFavouriteCarDetailRequest: ['garage_id'],
  fetchFavouriteCarDetailSuccess: ['data'],
  fetchFavouriteCarDetailFailure: null,

  fetchListingCarDetailRequest: ['garage_id'],
  fetchListingCarDetailSuccess: ['data'],
  fetchListingCarDetailFailure: null,

  getItemByGarageIdRequest: ['payload', 'type'],
  getItemByGarageIdSuccess: ['data', 'type'],
  getItemByGarageIdFailure: null,
});

export const CategoryTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  returnTransaction: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  approveTransaction: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  soldPurchaseList: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  removeGarageVehicle: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  list: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  garageVehiclesList: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  garageVehicleListForFunnel: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  garageVehiclesListForFunnelPayload: {
    pageSize: 10,
    pageNumber: 1,
    vehicleCategory: 1,
  },
  garageVehiclesListPayload: {
    pageSize: 10,
    pageNumber: 1,
    vehicleCategory: 1,
    searchText: '',
  },
  favouriteVehiclesList: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  favouriteVehiclesListPayload: {
    pageSize: 10,
    pageNumber: 1,
    vehicleCategory: 2,
    searchText: '',
  },
  listedVehiclesList: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  listedVehiclesListPayload: {
    pageSize: 10,
    pageNumber: 1,
    vehicleCategory: 3,
    searchText: '',
  },
  detail: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  garageVehicleImages: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  favouriteVehicleImages: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  listingVehicleImages: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },

  getItemByGarageId: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const CategorySelectors = {
  list: (state: Category_types) => state.list,
  removeGarageVehicle: (state: Category_types) => state.removeGarageVehicle,
  garageVehiclesList: (state: Category_types) => state.garageVehiclesList,
  garageVehicleListForFunnel: (state: Category_types) =>
    state.garageVehicleListForFunnel,
  favouriteVehiclesList: (state: Category_types) => state.favouriteVehiclesList,
  listedVehiclesList: (state: Category_types) => state.listedVehiclesList,
  getItemByGarageId: (state: Category_types) => state.getItemByGarageId,
};

/* ------------- Reducers ------------- */

export const returnTransactionRequest = (state: Interface, {payload}) => {
  return state.merge({
    returnTransaction: {
      ...state.returnTransaction,
      loading: true,
      payload: payload,
    },
  });
};

export const returnTransactionSuccess = (state: Interface, {data}) => {
  return state.merge({
    returnTransaction: {
      ...state.returnTransaction,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const returnTransactionFailure = (state: Interface) => {
  return state.merge({
    returnTransaction: {
      ...state.returnTransaction,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const approveTransactionRequest = (state: Interface, {payload}) => {
  return state.merge({
    approveTransaction: {
      ...state.approveTransaction,
      loading: true,
      payload: payload,
    },
  });
};

export const approveTransactionSuccess = (state: Interface, {data}) => {
  return state.merge({
    approveTransaction: {
      ...state.approveTransaction,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const approveTransactionFailure = (state: Interface) => {
  return state.merge({
    approveTransaction: {
      ...state.approveTransaction,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const detailReset = (state: Category_types) => {
  return state.merge({
    detail: {
      data: null,
      error: null,
      payload: null,
      loading: false,
    },
  });
};

export const removeGarageVehicleRequest = (
  state: Category_types,
  {payload}
) => {
  //find()

  // let obj = garageVehiclesList.filter(
  //   (x) => x.garageId === payload.garageVehicleId
  // );
  let list = [...state.garageVehiclesList?.data];
  let results = state.garageVehiclesList?.data.filter(function (x) {
    return x.garageId === payload.garageVehicleId;
  });

  let indexOfObj = list.indexOf(results[0]);
  let newList = list.splice(indexOfObj, 1);

  return state.merge({
    removeGarageVehicle: {
      ...state.removeGarageVehicle,
      loading: true,
      payload: payload,
    },
    garageVehiclesList: {
      ...state.garageVehiclesList,
      data: list,
    },
  });
};
export const resetCategoryRedux = (state: Category_types) => {
  return state.merge({
    list: INITIAL_STATE.list,
    garageVehiclesList: INITIAL_STATE.garageVehiclesList,
    favouriteVehiclesList: INITIAL_STATE.favouriteVehiclesList,
    listedVehiclesList: INITIAL_STATE.listedVehiclesList,
    // profileUpload: INITIAL_STATE.profileUpload,
    // addAlertsRequest: INITIAL_STATE.addAlertsRequest,
  });
};

export const fetchCategoryListRequest = (state: Category_types, {payload}) => {
  return state.merge({
    list: {
      ...state.list,
      loading: true,
      payload: payload,
    },
  });
};

export const fetchCategoryListSuccess = (state: Category_types, {data}) => {
  return state.merge({
    list: {
      ...state.list,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const fetchCategoryListFailure = (state: Category_types) => {
  return state.merge({
    list: {
      ...state.list,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const garageVehiclesListRequest = (
  state: Category_types,
  {payload, isPagination}
) => {
  return state.merge({
    garageVehiclesList: {
      ...state.garageVehiclesList,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const garageVehiclesListSuccess = (
  state,
  {data, isPagination, totalItems}
) => {
  const list = isPagination
    ? [...state.garageVehiclesList?.data, ...data]
    : data;

  const noRemainingData = list?.length >= totalItems;

  return state.merge({
    garageVehiclesList: {
      ...state.garageVehiclesList,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
      totalItems: totalItems,
    },
    garageVehiclesListPayload: {
      ...state.garageVehiclesListPayload,
      pageNumber: isPagination
        ? state.garageVehiclesListPayload.pageNumber + 1
        : 1,
    },
  });
};

export const garageVehiclesListFailure = (state: Category_types) => {
  return state.merge({
    garageVehiclesList: {
      ...state.garageVehiclesList,
      paginationLoading: false,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const garageVehicleListForFunnelRequest = (
  state,
  {payload, isPagination}
) => {
  return state.merge({
    garageVehicleListForFunnel: {
      ...state.garageVehicleListForFunnel,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};
export const garageVehicleListForFunnelSuccess = (
  state,
  {data, isPagination, totalItems}
) => {
  // const list = isPagination
  //   ? [...state.garageVehicleListForFunnel?.data, ...data]
  //   : data;

  // const noRemainingData = list?.length >= totalItems;

  return state.merge({
    garageVehicleListForFunnel: {
      ...state.garageVehicleListForFunnel,
      loading: false,
      // paginationLoading: false,
      // totalItems: data?.totalItems,
      // noMoreData: noRemainingData,
      data: data,
      error: null,
      // totalItems: totalItems,
    },
    // garageVehiclesListForFunnelPayload: {
    //   ...state.garageVehiclesListForFunnelPayload,
    //   pageNumber: isPagination
    //     ? state.garageVehiclesListForFunnelPayload.pageNumber + 1
    //     : 1,
    // },
  });
};
export const garageVehicleListForFunnelFailure = (state: Category_types) => {
  return state.merge({
    garageVehicleListForFunnel: {
      ...state.garageVehicleListForFunnel,
      paginationLoading: false,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const favouriteVehiclesListRequest = (
  state,
  {payload, isPagination}
) => {
  return state.merge({
    favouriteVehiclesList: {
      ...state.favouriteVehiclesList,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const favouriteVehiclesListSuccess = (
  state,
  {data, isPagination, totalItems}
) => {
  const check = isPagination ? 'true' : 'false';
  const list = isPagination
    ? [...state.favouriteVehiclesList?.data, ...data]
    : data;
  const noRemainingData = list?.length >= totalItems;

  return state.merge({
    favouriteVehiclesList: {
      ...state.favouriteVehiclesList,
      loading: false,
      paginationLoading: false,
      data: list,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      error: null,
      totalItems: totalItems,
    },
    favouriteVehiclesListPayload: {
      ...state.favouriteVehiclesListPayload,
      pageNumber: isPagination
        ? state.favouriteVehiclesListPayload.pageNumber + 1
        : 1,
    },
  });
};

export const favouriteVehiclesListFailure = (state: Category_types) => {
  return state.merge({
    favouriteVehiclesList: {
      ...state.favouriteVehiclesList,
      paginationLoading: false,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const listedVehiclesListRequest = (
  state: Category_types,
  {payload, isPagination}
) => {
  return state.merge({
    listedVehiclesList: {
      ...state.listedVehiclesList,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const listedVehiclesListSuccess = (
  state,
  {data, isPagination, totalItems}
) => {
  const list = isPagination
    ? [...state.listedVehiclesList?.data, ...data]
    : data;
  const noRemainingData = list?.length >= totalItems;
  return state.merge({
    listedVehiclesList: {
      ...state.listedVehiclesList,
      loading: false,
      paginationLoading: false,
      data: list,
      error: null,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      totalItems: totalItems,
    },
    listedVehiclesListPayload: {
      ...state.listedVehiclesListPayload,
      pageNumber: isPagination
        ? state.listedVehiclesListPayload.pageNumber + 1
        : 1,
    },
  });
};

export const listedVehiclesListFailure = (state: Category_types) => {
  return state.merge({
    listedVehiclesList: {
      ...state.listedVehiclesList,
      paginationLoading: false,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const fetchCarDetailRequest = (state: Category_types) => {
  return state.merge({
    detail: {
      ...state.detail,
      loading: true,
    },
  });
};

export const fetchCarDetailSuccess = (state: Category_types, {data}) => {
  return state.merge({
    detail: {
      ...state.detail,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const fetchCarDetailFailure = (state: Category_types) => {
  return state.merge({
    detail: {
      ...state.detail,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const fetchGarageCarDetailRequest = (state: Category_types) => {
 
  return state.merge({
    garageVehicleImages: {
      ...state.garageVehicleImages,
      loading: true,
    },
  });
};

export const fetchGarageCarDetailSuccess = (state: Category_types, {data}) => {
  return state.merge({
    garageVehicleImages: {
      ...state.garageVehicleImages,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const fetchGarageCarDetailFailure = (state: Category_types) => {
  return state.merge({
    garageVehicleImages: {
      ...state.garageVehicleImages,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const fetchFavouriteCarDetailRequest = (state: Category_types) => {
  return state.merge({
    favouriteVehicleImages: {
      ...state.favouriteVehicleImages,
      loading: true,
    },
  });
};

export const fetchFavouriteCarDetailSuccess = (
  state: Category_types,
  {data}
) => {
  return state.merge({
    favouriteVehicleImages: {
      ...state.favouriteVehicleImages,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const fetchFavouriteCarDetailFailure = (state: Category_types) => {
  return state.merge({
    favouriteVehicleImages: {
      ...state.favouriteVehicleImages,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const fetchListingCarDetailRequest = (state: Category_types) => {
  return state.merge({
    listingVehicleImages: {
      ...state.listingVehicleImages,
      loading: true,
    },
  });
};

export const fetchListingCarDetailSuccess = (state: Category_types, {data}) => {
  return state.merge({
    listingVehicleImages: {
      ...state.listingVehicleImages,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const fetchListingCarDetailFailure = (state: Category_types) => {
  return state.merge({
    listingVehicleImages: {
      ...state.listingVehicleImages,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getItemByGarageIdRequest = (state: Category_types, {payload}) => {
  return state.merge({
    getItemByGarageId: {
      ...state.getItemByGarageId,
      loading: true,
      payload: payload,
    },
  });
};

export const getItemByGarageIdSuccess = (state: Category_types, {data}) => {
  let checkIndex;
  [...state.garageVehiclesList?.data].filter((item, index) => {
    if (item?.garageId === data?.garageId) {
      checkIndex = index;
      return;
    }
    return item;
  });
  let newArr = [...state.garageVehiclesList?.data];
  newArr.splice(checkIndex, 1, data);
  return state.merge({
    garageVehiclesList: {
      ...state.garageVehiclesList,
      loading: false,
      data: newArr,
      error: null,
    },
  });
};

export const getItemByGarageIdFailure = (state: Category_types) => {
  return state.merge({
    getItemByGarageId: {
      ...state.getItemByGarageId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const soldPurchaseListRequest = (state: Interface, {payload}) => {
  return state.merge({
    soldPurchaseList: {
      ...state.soldPurchaseList,
      loading: true,
      payload: payload,
    },
  });
};

export const soldPurchaseListSuccess = (state: Interface, {data}) => {
  return state.merge({
    soldPurchaseList: {
      ...state.soldPurchaseList,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const soldPurchaseListFailure = (state: Interface) => {
  return state.merge({
    soldPurchaseList: {
      ...state.soldPurchaseList,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.RESET_CATEGORY_REDUX]: resetCategoryRedux,
  [Types.DETAIL_RESET]: detailReset,
  [Types.REMOVE_GARAGE_VEHICLE_REQUEST]: removeGarageVehicleRequest,

  [Types.FETCH_CATEGORY_LIST_REQUEST]: fetchCategoryListRequest,
  [Types.FETCH_CATEGORY_LIST_SUCCESS]: fetchCategoryListSuccess,
  [Types.FETCH_CATEGORY_LIST_FAILURE]: fetchCategoryListFailure,

  [Types.GARAGE_VEHICLES_LIST_REQUEST]: garageVehiclesListRequest,
  [Types.GARAGE_VEHICLES_LIST_SUCCESS]: garageVehiclesListSuccess,
  [Types.GARAGE_VEHICLES_LIST_FAILURE]: garageVehiclesListFailure,

  [Types.GARAGE_VEHICLE_LIST_FOR_FUNNEL_REQUEST]:
    garageVehicleListForFunnelRequest,
  [Types.GARAGE_VEHICLE_LIST_FOR_FUNNEL_SUCCESS]:
    garageVehicleListForFunnelSuccess,
  [Types.GARAGE_VEHICLE_LIST_FOR_FUNNEL_FAILURE]:
    garageVehicleListForFunnelFailure,

  [Types.FAVOURITE_VEHICLES_LIST_REQUEST]: favouriteVehiclesListRequest,
  [Types.FAVOURITE_VEHICLES_LIST_SUCCESS]: favouriteVehiclesListSuccess,
  [Types.FAVOURITE_VEHICLES_LIST_FAILURE]: favouriteVehiclesListFailure,

  [Types.LISTED_VEHICLES_LIST_REQUEST]: listedVehiclesListRequest,
  [Types.LISTED_VEHICLES_LIST_SUCCESS]: listedVehiclesListSuccess,
  [Types.LISTED_VEHICLES_LIST_FAILURE]: listedVehiclesListFailure,

  [Types.FETCH_CAR_DETAIL_REQUEST]: fetchCarDetailRequest,
  [Types.FETCH_CAR_DETAIL_SUCCESS]: fetchCarDetailSuccess,
  [Types.FETCH_CAR_DETAIL_FAILURE]: fetchCarDetailFailure,

  [Types.FETCH_GARAGE_CAR_DETAIL_REQUEST]: fetchGarageCarDetailRequest,
  [Types.FETCH_GARAGE_CAR_DETAIL_SUCCESS]: fetchGarageCarDetailSuccess,
  [Types.FETCH_GARAGE_CAR_DETAIL_FAILURE]: fetchGarageCarDetailFailure,

  [Types.FETCH_FAVOURITE_CAR_DETAIL_REQUEST]: fetchFavouriteCarDetailRequest,
  [Types.FETCH_FAVOURITE_CAR_DETAIL_SUCCESS]: fetchFavouriteCarDetailSuccess,
  [Types.FETCH_FAVOURITE_CAR_DETAIL_FAILURE]: fetchFavouriteCarDetailFailure,

  [Types.FETCH_LISTING_CAR_DETAIL_REQUEST]: fetchListingCarDetailRequest,
  [Types.FETCH_LISTING_CAR_DETAIL_SUCCESS]: fetchListingCarDetailSuccess,
  [Types.FETCH_LISTING_CAR_DETAIL_FAILURE]: fetchListingCarDetailFailure,

  [Types.GET_ITEM_BY_GARAGE_ID_REQUEST]: getItemByGarageIdRequest,
  [Types.GET_ITEM_BY_GARAGE_ID_SUCCESS]: getItemByGarageIdSuccess,
  [Types.GET_ITEM_BY_GARAGE_ID_FAILURE]: getItemByGarageIdFailure,

  [Types.SOLD_PURCHASE_LIST_REQUEST]: soldPurchaseListRequest,
  [Types.SOLD_PURCHASE_LIST_SUCCESS]: soldPurchaseListSuccess,
  [Types.SOLD_PURCHASE_LIST_FAILURE]: soldPurchaseListFailure,

  [Types.APPROVE_TRANSACTION_REQUEST]: approveTransactionRequest,
  [Types.APPROVE_TRANSACTION_SUCCESS]: approveTransactionSuccess,
  [Types.APPROVE_TRANSACTION_FAILURE]: approveTransactionFailure,

  [Types.RETURN_TRANSACTION_REQUEST]: returnTransactionRequest,
  [Types.RETURN_TRANSACTION_SUCCESS]: returnTransactionSuccess,
  [Types.RETURN_TRANSACTION_FAILURE]: returnTransactionFailure,
});
