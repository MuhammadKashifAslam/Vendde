import {createActions, createReducer} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {MuverReview_types as MuverReviewInterface} from '../Models/ReduxModels/MuverReview_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  getAllVendealersRequest: ['payload', 'onSuccess'],
  getAllVendealersSuccess: ['data'],
  getAllVendealersFailure: null,
  addReviewToMuverRequest: ['payload'],
  addReviewToMuverSuccess: ['data'],
  addReviewToMuverFailure: null,

  getMuverReviewByMemberRequest: ['payload', 'isPagination'],
  getMuverReviewByMemberSuccess: ['data', 'isPagination'],
  getMuverReviewByMemberFailure: null,

  getReviewsGivenToMuverRequest: ['payload', 'isPagination'],
  getReviewsGivenToMuverSuccess: ['data', 'isPagination'],
  getReviewsGivenToMuverFailure: null,

  getReviewOfMuverByIdRequest: ['payload'],
  getReviewOfMuverByIdSuccess: ['data'],
  getReviewOfMuverByIdFailure: null,

  getOneReviewByMuverIdRequest: ['payload'],
  getOneReviewByMuverIdSuccess: ['data'],
  getOneReviewByMuverIdFailure: null,

  searchMuverRequest: ['payload', 'isPagination'],
  searchMuverSuccess: ['data', 'isPagination'],
  searchMuverFailure: null,

  upLoadPhotosRequest: ['payload'],
  upLoadPhotosSuccess: ['data'],
  upLoadPhotosFailure: null,

  IsUserDuplicateReviewsRequest: ['payload'],
  IsUserDuplicateReviewsSuccess: ['data'],
  IsUserDuplicateReviewsFailure: null,

  getUserReviewsRequest: ['payload', 'isPagination'],
  getUserReviewsSuccess: ['data', 'isPagination'],
  getUserReviewsFailure: null,

  addEditReviewsRequest: ['payload', 'isPagination'],
  addEditReviewsSuccess: ['data'],
  addEditReviewsFailure: null,

  recentReviewsRequest: ['payload', 'isPagination'],
  recentReviewsSuccess: ['data', 'isPagination'],
  recentReviewsFailure: null,

  isEditReviewsRequest: ['payload', 'from', 'Updateddata'],
  isEditReviewsSuccess: ['data'],
  isEditReviewsFailure: null,

  receivedReviewsRequest: ['payload', 'isPagination'],
  receivedReviewsSuccess: ['data', 'isPagination'],
  receivedReviewsFailure: null,

  getBestMatchVenddorRequest: ['payload'],
  getBestMatchVenddorSuccess: ['data'],
  getBestMatchVenddorFailure: null,

  getVenddorReviewRequest: ['payload', 'isPagination'],
  getVenddorReviewSuccess: ['data', 'isPagination'],
  getVenddorReviewFailure: null,
});

export const MuverReview = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getAllVendealers: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getMuverReviewByMember: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },
  getVenddorReview: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },
  getReviewsGivenToMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },
  addReviewToMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getReviewOfMuverById: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getOneReviewByMuverId: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  searchMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },
  searchMuverFilter: {
    PageSize: 10,
    PageNumber: 1,
    searchType: 'SBS',
    search: '',
  },

  upLoadPhotos: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  IsUserDuplicateReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getUserReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },

  addEditReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  recentReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },
  isEditReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  receivedReviews: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    totalItems: 0,
    noMoreData: false,
  },

  getBestMatchVenddor: {
    count: 0,
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const FunnelSelectors = {
  getMuverReviewByMember: (state: MuverReviewInterface) =>
    state.getMuverReviewByMember,
  getReviewsGivenToMuver: (state: MuverReviewInterface) =>
    state.getReviewsGivenToMuver,
  addReviewToMuver: (state: MuverReviewInterface) => state.addReviewToMuver,
  getReviewOfMuverById: (state: MuverReviewInterface) =>
    state.getReviewOfMuverById,
  getOneReviewByMuverId: (state: MuverReviewInterface) =>
    state.getOneReviewByMuverId,
  searchMuver: (state: MuverReviewInterface) => state.searchMuver,
  searchMuverFilter: (state: MuverReviewInterface) => state.searchMuverFilter,
};

/* ------------- Reducers ------------- */

export const getAllVendealersRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    getAllVendealers: {
      ...state.getAllVendealers,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllVendealersSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  return state.merge({
    getAllVendealers: {
      ...state.getAllVendealers,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllVendealersFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getAllVendealers: {
      ...state.getAllVendealers,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const upLoadPhotosRequest = (state: MuverReviewInterface, {payload}) => {
  return state.merge({
    upLoadPhotos: {
      ...state.upLoadPhotos,
      loading: true,
      payload: payload,
    },
  });
};

export const upLoadPhotosSuccess = (state: MuverReviewInterface, {data}) => {
  return state.merge({
    upLoadPhotos: {
      ...state.upLoadPhotos,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const upLoadPhotosFailure = (state: MuverReviewInterface) => {
  return state.merge({
    upLoadPhotos: {
      ...state.upLoadPhotos,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getOneReviewByMuverIdRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    getOneReviewByMuverId: {
      ...state.getOneReviewByMuverId,
      loading: true,
      payload: payload,
    },
  });
};

export const getOneReviewByMuverIdSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  return state.merge({
    getOneReviewByMuverId: {
      ...state.getOneReviewByMuverId,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getOneReviewByMuverIdFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getOneReviewByMuverId: {
      ...state.getOneReviewByMuverId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getReviewOfMuverByIdRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    getReviewOfMuverById: {
      ...state.getReviewOfMuverById,
      loading: true,
      payload: payload,
    },
  });
};

export const getReviewOfMuverByIdSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  return state.merge({
    getReviewOfMuverById: {
      ...state.getReviewOfMuverById,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getReviewOfMuverByIdFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getReviewOfMuverById: {
      ...state.getReviewOfMuverById,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addReviewToMuverRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    addReviewToMuver: {
      ...state.addReviewToMuver,
      loading: true,
      payload: payload,
    },
  });
};

export const addReviewToMuverSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  return state.merge({
    addReviewToMuver: {
      ...state.addReviewToMuver,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addReviewToMuverFailure = (state: MuverReviewInterface) => {
  return state.merge({
    addReviewToMuver: {
      ...state.addReviewToMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getReviewsGivenToMuverRequest = (
  state,
  {payload, isPagination}
) => {
  return state.merge({
    getReviewsGivenToMuver: {
      ...state.getReviewsGivenToMuver,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const getReviewsGivenToMuverSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getReviewsGivenToMuver.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    getReviewsGivenToMuver: {
      ...state.getReviewsGivenToMuver,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getReviewsGivenToMuverFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getReviewsGivenToMuver: {
      ...state.getReviewsGivenToMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMuverReviewByMemberRequest = (
  state,
  {payload, isPagination}
) => {
  return state.merge({
    getMuverReviewByMember: {
      ...state.getMuverReviewByMember,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const getMuverReviewByMemberSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getMuverReviewByMember.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;

  return state.merge({
    getMuverReviewByMember: {
      ...state.getMuverReviewByMember,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getMuverReviewByMemberFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getMuverReviewByMember: {
      ...state.getMuverReviewByMember,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const searchMuverRequest = (
  state: MuverReviewInterface,
  {payload, isPagination}
) => {
  return state.merge({
    searchMuver: {
      ...state.searchMuver,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
    searchMuverFilter: {
      ...state.searchMuverFilter,
      pageNumber: isPagination ? state.searchMuverFilter.pageNumber + 1 : 1,
    },
  });
};

export const searchMuverSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.searchMuver.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    searchMuver: {
      ...state.searchMuver,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const searchMuverFailure = (state: MuverReviewInterface) => {
  return state.merge({
    searchMuver: {
      ...state.searchMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const IsUserDuplicateReviewsRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    IsUserDuplicateReviews: {
      ...state.IsUserDuplicateReviews,
      loading: true,
      payload: payload,
    },
  });
};

export const IsUserDuplicateReviewsSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  return state.merge({
    IsUserDuplicateReviews: {
      ...state.IsUserDuplicateReviews,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const IsUserDuplicateReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    IsUserDuplicateReviews: {
      ...state.IsUserDuplicateReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const receivedReviewsRequest = (
  state: MuverReviewInterface,
  {payload, isPagination}
) => {
  return state.merge({
    receivedReviews: {
      ...state.receivedReviews,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const receivedReviewsSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.receivedReviews.data, ...data?.reviews]
    : data?.reviews;
  const noRemainingData = list?.length >= data?.totalRecords;
  return state.merge({
    receivedReviews: {
      ...state.receivedReviews,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalRecords,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const receivedReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    receivedReviews: {
      ...state.receivedReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getUserReviewsRequest = (
  state: MuverReviewInterface,
  {payload, isPagination}
) => {
  return state.merge({
    getUserReviews: {
      ...state.getUserReviews,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const getUserReviewsSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getUserReviews.data, ...data?.reviews]
    : data?.reviews;
  const noRemainingData = list?.length >= data?.totalRecords;
  return state.merge({
    getUserReviews: {
      ...state.getUserReviews,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalRecords,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getUserReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getUserReviews: {
      ...state.getUserReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addEditReviewsRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    addEditReviews: {
      ...state.addEditReviews,
      loading: true,
      payload: payload,
    },
  });
};

export const addEditReviewsSuccess = (state: MuverReviewInterface, {data}) => {
  return state.merge({
    addEditReviews: {
      ...state.addEditReviews,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addEditReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    addEditReviews: {
      ...state.addEditReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const recentReviewsRequest = (
  state: MuverReviewInterface,
  {payload, isPagination}
) => {
  return state.merge({
    recentReviews: {
      ...state.recentReviews,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const recentReviewsSuccess = (
  state: MuverReviewInterface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.recentReviews.data, ...data?.reviews]
    : data?.reviews;
  const noRemainingData = list?.length >= data?.totalRecords;
  return state.merge({
    recentReviews: {
      ...state.recentReviews,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalRecords,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const recentReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    recentReviews: {
      ...state.recentReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const isEditReviewsRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    isEditReviews: {
      ...state.isEditReviews,
      loading: true,
      payload: payload,
    },
  });
};

export const isEditReviewsSuccess = (state: MuverReviewInterface, {data}) => {
  return state.merge({
    isEditReviews: {
      ...state.isEditReviews,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const isEditReviewsFailure = (state: MuverReviewInterface) => {
  return state.merge({
    isEditReviews: {
      ...state.isEditReviews,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getBestMatchVenddorRequest = (
  state: MuverReviewInterface,
  {payload}
) => {
  return state.merge({
    getBestMatchVenddor: {
      ...state.getBestMatchVenddor,
      loading: true,
      payload: payload,
    },
  });
};

export const getBestMatchVenddorSuccess = (
  state: MuverReviewInterface,
  {data}
) => {
  let countList = data?.filteredUsersList?.length;
  let newList = [...data?.filteredUsersList, ...data?.allMuversList];

  return state.merge({
    getBestMatchVenddor: {
      ...state.getBestMatchVenddor,
      loading: false,
      data: newList,
      count: countList,
      error: null,
    },
  });
};

export const getBestMatchVenddorFailure = (state: MuverReviewInterface) => {
  return state.merge({
    getBestMatchVenddor: {
      ...state.getBestMatchVenddor,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getVenddorReviewRequest = (
  state: Interface,
  {payload, isPagination}
) => {
  return state.merge({
    getVenddorReview: {
      ...state.getVenddorReview,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const getVenddorReviewSuccess = (
  state: Interface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getVenddorReview.data, ...data?.items]
    : data?.items;
  const noRemainingData = list?.length >= data?.totalItems;

  return state.merge({
    getVenddorReview: {
      ...state.getVenddorReview,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getVenddorReviewFailure = (state: Interface) => {
  return state.merge({
    getVenddorReview: {
      ...state.getVenddorReview,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.GET_MUVER_REVIEW_BY_MEMBER_REQUEST]: getMuverReviewByMemberRequest,
  [Types.GET_MUVER_REVIEW_BY_MEMBER_SUCCESS]: getMuverReviewByMemberSuccess,
  [Types.GET_MUVER_REVIEW_BY_MEMBER_FAILURE]: getMuverReviewByMemberFailure,

  [Types.GET_REVIEWS_GIVEN_TO_MUVER_REQUEST]: getReviewsGivenToMuverRequest,
  [Types.GET_REVIEWS_GIVEN_TO_MUVER_SUCCESS]: getReviewsGivenToMuverSuccess,
  [Types.GET_REVIEWS_GIVEN_TO_MUVER_FAILURE]: getReviewsGivenToMuverFailure,

  [Types.ADD_REVIEW_TO_MUVER_REQUEST]: addReviewToMuverRequest,
  [Types.ADD_REVIEW_TO_MUVER_SUCCESS]: addReviewToMuverSuccess,
  [Types.ADD_REVIEW_TO_MUVER_FAILURE]: addReviewToMuverFailure,

  [Types.GET_REVIEW_OF_MUVER_BY_ID_REQUEST]: getReviewOfMuverByIdRequest,
  [Types.GET_REVIEW_OF_MUVER_BY_ID_SUCCESS]: getReviewOfMuverByIdSuccess,
  [Types.GET_REVIEW_OF_MUVER_BY_ID_FAILURE]: getReviewOfMuverByIdFailure,

  [Types.GET_ONE_REVIEW_BY_MUVER_ID_REQUEST]: getOneReviewByMuverIdRequest,
  [Types.GET_ONE_REVIEW_BY_MUVER_ID_SUCCESS]: getOneReviewByMuverIdSuccess,
  [Types.GET_ONE_REVIEW_BY_MUVER_ID_FAILURE]: getOneReviewByMuverIdFailure,

  [Types.SEARCH_MUVER_REQUEST]: searchMuverRequest,
  [Types.SEARCH_MUVER_SUCCESS]: searchMuverSuccess,
  [Types.SEARCH_MUVER_FAILURE]: searchMuverFailure,

  [Types.UP_LOAD_PHOTOS_REQUEST]: upLoadPhotosRequest,
  [Types.UP_LOAD_PHOTOS_SUCCESS]: upLoadPhotosSuccess,
  [Types.UP_LOAD_PHOTOS_FAILURE]: upLoadPhotosFailure,

  [Types.IS_USER_DUPLICATE_REVIEWS_REQUEST]: IsUserDuplicateReviewsRequest,
  [Types.IS_USER_DUPLICATE_REVIEWS_SUCCESS]: IsUserDuplicateReviewsSuccess,
  [Types.IS_USER_DUPLICATE_REVIEWS_FAILURE]: IsUserDuplicateReviewsFailure,

  [Types.GET_USER_REVIEWS_REQUEST]: getUserReviewsRequest,
  [Types.GET_USER_REVIEWS_SUCCESS]: getUserReviewsSuccess,
  [Types.GET_USER_REVIEWS_FAILURE]: getUserReviewsFailure,

  [Types.ADD_EDIT_REVIEWS_REQUEST]: addEditReviewsRequest,
  [Types.ADD_EDIT_REVIEWS_SUCCESS]: addEditReviewsSuccess,
  [Types.ADD_EDIT_REVIEWS_FAILURE]: addEditReviewsFailure,

  [Types.RECENT_REVIEWS_REQUEST]: recentReviewsRequest,
  [Types.RECENT_REVIEWS_SUCCESS]: recentReviewsSuccess,
  [Types.RECENT_REVIEWS_FAILURE]: recentReviewsFailure,

  [Types.IS_EDIT_REVIEWS_REQUEST]: isEditReviewsRequest,
  [Types.IS_EDIT_REVIEWS_SUCCESS]: isEditReviewsSuccess,
  [Types.IS_EDIT_REVIEWS_FAILURE]: isEditReviewsFailure,

  [Types.RECEIVED_REVIEWS_REQUEST]: receivedReviewsRequest,
  [Types.RECEIVED_REVIEWS_SUCCESS]: receivedReviewsSuccess,
  [Types.RECEIVED_REVIEWS_FAILURE]: receivedReviewsFailure,

  [Types.GET_ALL_VENDEALERS_REQUEST]: getAllVendealersRequest,
  [Types.GET_ALL_VENDEALERS_SUCCESS]: getAllVendealersSuccess,
  [Types.GET_ALL_VENDEALERS_FAILURE]: getAllVendealersFailure,

  [Types.GET_BEST_MATCH_VENDDOR_REQUEST]: getBestMatchVenddorRequest,
  [Types.GET_BEST_MATCH_VENDDOR_SUCCESS]: getBestMatchVenddorSuccess,
  [Types.GET_BEST_MATCH_VENDDOR_FAILURE]: getBestMatchVenddorFailure,

  [Types.GET_VENDDOR_REVIEW_REQUEST]: getVenddorReviewRequest,
  [Types.GET_VENDDOR_REVIEW_SUCCESS]: getVenddorReviewSuccess,
  [Types.GET_VENDDOR_REVIEW_FAILURE]: getVenddorReviewFailure,
});
