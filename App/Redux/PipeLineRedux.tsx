import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {FunnelTypes} from '../Constants';
import {Pipeline_types} from '../Models/ReduxModels/Pipeline_types';
import {cloneDeep} from '../Utilities';

/* ------------- Types and Action Creators ------------- */
const {Types, Creators} = createActions({
  setSelectedMemberPipelineRequest: ['payload'],
  updatePipeLineRequest: [
    'payload',
    'agreementData',
    'filter',
    'onSuccess',
    'notification',
  ],
  clearPipeLine: ['payload'],
  resetPipeLine: [],
  clearPipeLineDetail: [],
  setSelectedIndex: ['payload'],
  setSelectedIndexInprocess: ['payload'],

  sendEmailRequest: ['payload'],
  sendEmailSuccess: ['data'],
  sendEmailFailure: null,

  updateOwnerShipRequest: ['payload', 'newItem', 'onSuccess', 'notification'],
  updateOwnerShipSuccess: ['data'],
  updateOwnerShipFailure: null,

  getPickDeliveryDetailsRequest: ['payload'],
  getPickDeliveryDetailsSuccess: ['data'],
  getPickDeliveryDetailsFailure: null,

  listingToggleRequest: ['payload', 'address', 'onSuccess'],
  listingToggleSuccess: ['data'],
  listingToggleFailure: null,

  clearSelectedPipeLine: [],

  getFundingRequest: ['payload'],
  getFundingSuccess: ['data'],
  getFundingFailure: null,
  saveFundingRequest: ['payload', 'onSuccess', 'notification'],
  saveFundingSuccess: ['data'],
  saveFundingFailure: null,

  getBankDetailsRequest: ['payload'],
  getBankDetailsSuccess: ['data'],
  getBankDetailsFailure: null,

  setDealRequest: ['payload', 'address', 'onSuccess', 'notification'],
  setDealSuccess: ['data'],
  setDealFailure: null,

  updatePipeLineSuccess: ['data'],
  updatePipeLineFailure: null,
  setSelectedPipeLine: ['payload'],
  setSelectedPipelineMember: ['payload'],

  getValuationMarketInfoRequest: ['payload'],
  getValuationMarketInfoSuccess: ['data'],
  getValuationMarketInfoFailure: null,

  addUpdatePipelineDealStatusRequest: ['payload', 'notification'],
  addUpdatePipelineDealStatusSuccess: ['data'],
  addUpdatePipelineDealStatusFailure: null,

  pipeLineOverViewRequest: ['payload', 'isPagination'],
  pipeLineOverViewSuccess: ['data', 'isPagination', 'payload'],
  pipeLineOverViewFailure: null,
  pipeLineMemberOverviewRequest: ['payload', 'isPagination'],
  pipeLineMemberOverviewSuccess: ['data', 'isPagination', 'payload'],
  pipeLineMemberOverviewFailure: null,
  pipeLineVendeeOverviewRequest: ['payload', 'isPagination'],
  pipeLineVendeeOverviewSuccess: ['data', 'isPagination', 'payload'],
  pipeLineVendeeOverviewFailure: null,
  pipeLineVendorOverviewRequest: ['payload', 'isPagination'],
  pipeLineVendorOverviewSuccess: ['data', 'isPagination', 'payload'],
  pipeLineVendorOverviewFailure: null,
  pipeLineOverViewDetailsRequest: [
    'payload',
    'onSuccess',
    'profilePicture',
    'imageUrl',
  ],
  pipeLineOverViewDetailsSuccess: ['data'],
  pipeLineDetailsUpdate: ['data'],

  pipeLineDetailsDeleteItem: ['id'],
  pipeLineDetailsInprocessDeleteItem: ['id'],
  pipeLineDetailsInprocessUpdate: ['data'],
  pipeLineOverViewDetailsFailure: null,

  pipeLineDetailInProcessRequest: ['payload', 'onSuccess'],
  pipeLineDetailInProcessSuccess: ['data'],
  pipeLineDetailInProcessFailure: null,

  getFavouriteRequest: ['payload'],
  getFavouriteSuccess: ['data'],
  getFavouriteFailure: null,

  updateDealStatusRequest: ['payload', 'newItem'],
  updateDealStatusSuccess: ['data'],
  updateDealStatusFailure: null,

  getFavouriteGaragesRequest: ['payload'],
  getFavouriteGaragesSuccess: ['data'],
  getFavouriteGaragesFailure: null,

  getDeliveryAddressRequest: ['payload'],
  getDeliveryAddressSuccess: ['data'],
  getDeliveryAddressFailure: null,

  getDeliveryAddressModalSuccess: ['data'],
  getDeliveryAddressModalFailure: null,

  getAllDocumentsRequest: ['payload'],
  getAllDocumentsSuccess: ['data'],
  getAllDocumentsFailure: null,

  getDeliveryStatusRequest: ['payload', 'onSuccess'],
  getDeliveryStatusSuccess: ['data'],
  getDeliveryStatusFailure: null,
  setPickUpAddressRequest: ['payload', 'funnelType', 'id'],
  setPickUpAddressSuccess: ['data'],
  setPickUpAddressFailure: null,

  getMemberAddressRequest: ['payload', 'dataAddress'],
  getMemberAddressSuccess: ['data'],
  getMemberAddressFailure: null,

  updatePipeLineDealStatusByGarageRequest: [
    'payload',
    'agreement',
    'onSuccess',
  ],
  updatePipeLineDealStatusByGarageSuccess: ['data'],
  updatePipeLineDealStatusByGarageFailure: null,

  getVehicleStatisticsRequest: ['payload'],
  getVehicleStatisticsSuccess: ['data'],
  getVehicleStatisticsFailure: null,

  getListedVehicleRequest: ['payload', 'onGetData'],
  getListedVehicleSuccess: ['data'],
  getListedVehicleFailure: null,
  pipeLineDetailsUpdateForReviews: ['payload', 'from'],
  pipeLinePickUpAddressUpdate: ['data', 'funnelType', 'id'],
});

export const PipeLineTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  selectedPipelineMember: null,
  selectedPipeLine: null,
  setSelectedMemberPipeline: null,
  selectedIndex: 0,
  selectedIndexInprocess: 0,

  getPickDeliveryDetails: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getListedVehicle: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  updateOwnerShip: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  listingToggle: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getFunding: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  sendEmail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveFunding: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getBankDetails: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  setDeal: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  pipeLineOverView: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    paginationLoading: false,
  },
  getValuationMarketInfo: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  ///
  pipeLineVendeeOverview: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    totalItems: 0,
    noMoreData: false,
  },
  pipeLineVendorOverview: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    totalItems: 0,
    noMoreData: false,
  },
  pipeLineMemberOverview: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    totalItems: 0,
    noMoreData: false,
  },
  pipeLineOverViewDetails: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    totalItems: 0,
    noMoreData: false,
  },

  pipeLineDetailInProcess: {
    data: null,
    error: null,
    payload: null,
    loading: true,
    totalItems: 0,
    noMoreData: false,
  },
  favourite: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  updatePipeLine: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  updateDealStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getFavouriteGarages: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addUpdatePipelineDealStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getDeliveryAddress: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getDeliveryAddressModal: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getAllDocuments: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getDeliveryStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  setPickUpAddress: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getMemberAddress: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  updatePipeLineDealStatusByGarage: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getVehicleStatistics: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const FunnelSelectors = {
  selectedPipelineMember: (state: Pipeline_types) =>
    state.selectedPipelineMember,
  setSelectedMemberPipeline: (state: Pipeline_types) =>
    state.setSelectedMemberPipeline,
  setDeal: (state: Pipeline_types) => state.setDeal,
  listingToggle: (state: Pipeline_types) => state.listingToggle,
  selectedIndex: (state: Pipeline_types) => state.selectedIndex,
  selectedIndexInprocess: (state: Pipeline_types) =>
    state.selectedIndexInprocess,
  getBankDetails: (state: Pipeline_types) => state.getBankDetails,
  saveFunding: (state: Pipeline_types) => state.saveFunding,
  getFunding: (state: Pipeline_types) => state.getFunding,
  selectedPipeLine: (state: Pipeline_types) => state.selectedPipeLine,
  getValuationMarketInfo: (state: Pipeline_types) =>
    state.getValuationMarketInfo,
  updatePipeLineDealStatusByGarage: (state: Pipeline_types) =>
    state.updatePipeLineDealStatusByGarage,
  pipeLineOverView: (state: Pipeline_types) => state.pipeLineOverView,
  pipeLineOverViewDetails: (state: Pipeline_types) =>
    state.pipeLineOverViewDetails,

  pipeLineVendeeOverview: (state: Pipeline_types) =>
    state.pipeLineVendeeOverview,
  pipeLineVendorOverview: (state: Pipeline_types) =>
    state.pipeLineVendorOverview,
  pipeLineMemberOverview: (state: Pipeline_types) =>
    state.pipeLineMemberOverview,

  pipeLineDetailInProcess: (state: Pipeline_types) =>
    state.pipeLineDetailInProcess,
  setPickUpAddress: (state: Pipeline_types) => state.setPickUpAddress,
  favourite: (state: Pipeline_types) => state.favourite,

  updatePipeLine: (state: Pipeline_types) => state.updatePipeLine,
  getDeliveryAddress: (state: Pipeline_types) => state.getDeliveryAddress,
  updateDealStatus: (state: Pipeline_types) => state.updateDealStatus,
  getFavouriteGarages: (state: Pipeline_types) => state.getFavouriteGarages,
  addUpdatePipelineDealStatus: (state: Pipeline_types) =>
    state.addUpdatePipelineDealStatus,
  getAllDocuments: (state: Pipeline_types) => state.getAllDocuments,
  getDeliveryStatus: (state: Pipeline_types) => state.getDeliveryStatus,
  getMemberAddress: (state: Pipeline_types) => state.getMemberAddress,
};

/* ------------- Reducers ------------- */

export const getVehicleStatisticsRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    getVehicleStatistics: {
      ...state.getVehicleStatistics,
      loading: true,
      payload: payload,
    },
  });
};

export const getVehicleStatisticsSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getVehicleStatistics: {
      ...state.getVehicleStatistics,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getVehicleStatisticsFailure = (state: Pipeline_types) => {
  return state.merge({
    getVehicleStatistics: {
      ...state.getVehicleStatistics,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setSelectedIndex = (state: Pipeline_types, {payload}) => {
  return state.merge({
    selectedPipeLine:
      state.pipeLineOverViewDetails?.data?.item?.pipeLineGarageList[payload],
    selectedIndex: payload,
  });
};
export const setSelectedIndexInprocess = (state: Pipeline_types, {payload}) => {
  return state.merge({
    selectedPipeLine:
      state.pipeLineOverViewDetails?.data?.item?.pipeLineGarageList[payload],
    selectedIndexInprocess: payload,
  });
};
export const setSelectedPipelineMember = (state: Pipeline_types, {payload}) => {
  return state.merge({
    selectedPipelineMember: payload,
  });
};

export const listingToggleRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    listingToggle: {
      ...state.istingToggle,
      loading: true,
      payload: payload,
    },
  });
};

export const listingToggleSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    listingToggle: {
      ...state.listingToggle,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const listingToggleFailure = (state: Pipeline_types) => {
  return state.merge({
    listingToggle: {
      ...state.listingToggle,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setSelectedMemberPipelineRequest = (
  state: Pipeline_types,
  {payload}
) => {
  // payload.imageUrl = payload?.profilePicture
  return state.merge({
    setSelectedMemberPipeline: payload,
  });
};
export const setSelectedPipeLine = (state: Pipeline_types, {payload}) => {
  return state.merge({
    selectedPipeLine: payload,
  });
};

export const getFavouriteRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    favourite: {
      ...state.favourite,
      loading: true,
      payload: payload,
    },
  });
};

export const getFavouriteSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getFavourite: {
      ...state.getFavourite,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getFavouriteFailure = (state: Pipeline_types) => {
  return state.merge({
    getFavourite: {
      ...state.getFavourite,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const pipeLineOverViewRequest = (
  state: Pipeline_types,
  {payload, isPagination}
) => {
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};
export const pipeLineOverViewSuccess = (
  state,
  {data, isPagination, payload}
) => {
  let list = [];

  list = isPagination
    ? [...state.pipeLineOverView.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      loading: false,
      paginationLoading: false,
      error: null,
    },
  });
};
export const pipeLineOverViewFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const pipeLineMemberOverviewRequest = (
  state: Pipeline_types,
  {payload, isPagination}
) => {
  return state.merge({
    pipeLineMemberOverview: {
      ...state.pipeLineMemberOverview,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};
export const pipeLineMemberOverviewSuccess = (
  state,
  {data, isPagination, payload}
) => {
  let list = [];
  list = isPagination
    ? [...state.pipeLineMemberOverview.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    pipeLineMemberOverview: {
      ...state.pipeLineMemberOverview,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      loading: false,
      paginationLoading: false,
      error: null,
    },
  });
};
export const pipeLineMemberOverviewFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
0;
export const pipeLineVendeeOverviewRequest = (
  state: Pipeline_types,
  {payload, isPagination}
) => {
  return state.merge({
    pipeLineVendeeOverview: {
      ...state.pipeLineVendeeOverview,
      paginationLoading: isPagination ? true : false,
      loading: isPagination ? false : true,
      payload: payload,
    },
  });
};
export const pipeLineVendeeOverviewSuccess = (
  state,
  {data, isPagination, payload}
) => {
  let list = [];

  list = isPagination
    ? [...state.pipeLineVendeeOverview.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    pipeLineVendeeOverview: {
      ...state.pipeLineVendeeOverview,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      loading: false,
      paginationLoading: false,
      error: null,
    },
  });
};
export const pipeLineVendeeOverviewFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const pipeLineVendorOverviewRequest = (
  state: Pipeline_types,
  {payload, isPagination}
) => {
  return state.merge({
    pipeLineVendorOverview: {
      ...state.pipeLineVendorOverview,
      paginationLoading: isPagination ? true : false,
      loading: isPagination ? false : true,
      payload: payload,
    },
  });
};
export const pipeLineVendorOverviewSuccess = (
  state,
  {data, isPagination, payload}
) => {
  let list = [];
  list = isPagination
    ? [...state.pipeLineVendorOverview.data, ...data.items]
    : data.items;
  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    pipeLineVendorOverview: {
      ...state.pipeLineVendorOverview,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      loading: false,
      paginationLoading: false,
      error: null,
    },
  });
};
export const pipeLineVendorOverviewFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverView: {
      ...state.pipeLineOverView,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const pipeLineOverViewDetailsRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    pipeLineOverViewDetails: {
      ...state.pipeLineOverViewDetails,
      loading: true,
      payload: payload,
    },
  });
};
export const pipeLineOverViewDetailsSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    pipeLineOverViewDetails: {
      ...state.pipeLineOverViewDetails,
      loading: false,
      data: data,
      error: null,
    },
    selectedPipeLine: data?.item?.pipeLineGarageList[0] || null,
  });
};
export const pipeLineDetailsInprocessUpdate = (
  state: Pipeline_types,
  {data}
) => {
  let newData = cloneDeep(state.pipeLineDetailInProcess?.data);
  newData.inProcessPipeLineGarageList[state.selectedIndexInprocess] = {...data};
  return state.merge({
    pipeLineDetailInProcess: {
      ...state.pipeLineDetailInProcess,
      loading: false,
      data: newData,
      error: null,
    },
    selectedPipeLine:
      newData?.inProcessPipeLineGarageList[state.selectedIndexInprocess],
  });
};
export const pipeLineDetailsUpdate = (state: Pipeline_types, {data}) => {
  let newData = cloneDeep(state.pipeLineOverViewDetails?.data);

  newData.pipeLineGarageList[state.selectedIndex] = data;
  return state.merge({
    pipeLineOverViewDetails: {
      ...state.pipeLineOverViewDetails,
      loading: false,
      data: newData,
      error: null,
    },
    selectedPipeLine: newData?.pipeLineGarageList[state.selectedIndex],
  });
};
export const pipeLineDetailsInprocessDeleteItem = (
  state: Pipeline_types,
  {id}
) => {
  let newData = cloneDeep(state.pipeLineDetailInProcess?.data);
  let filterData = newData.inProcessPipeLineGarageList.filter((item, index) => {
    return item.id !== id;
  });
  newData.inProcessPipeLineGarageList = filterData;
  let length = newData.inProcessPipeLineGarageList.length
    ? newData.inProcessPipeLineGarageList.length - 1
    : 0;

  return state.merge({
    pipeLineDetailInProcess: {
      ...state.pipeLineDetailInProcess,
      loading: false,
      data: newData,
      error: null,
    },
    selectedIndexInprocess: length,
    selectedPipeLine: length
      ? newData?.inProcessPipeLineGarageList[length]
      : {},
  });
};
export const pipeLineDetailsDeleteItem = (state: Pipeline_types, {id}) => {
  let newData = cloneDeep(state.pipeLineOverViewDetails?.data);
  let filterData = newData?.pipeLineGarageList?.filter((item, index) => {
    return item.id !== id;
  });
  newData.pipeLineGarageList = filterData;
  let length = newData.pipeLineGarageList.length
    ? newData.pipeLineGarageList.length - 1
    : 0;
  return state.merge({
    pipeLineOverViewDetails: {
      ...state.pipeLineOverViewDetails,
      loading: false,
      data: newData,
      error: null,
    },
    selectedIndex: length,
    selectedPipeLine: length ? newData?.pipeLineGarageList[length] : {},
  });
};
export const pipeLineDetailsUpdateForReviews = (
  state: Pipeline_types,
  {payload, from}
) => {
  let newData =
    from === 'Garage'
      ? cloneDeep(state.pipeLineOverViewDetails)
      : cloneDeep(state.pipeLineDetailInProcess);
  newData.data.member = payload;
  if (from === 'Garage') {
    return state.merge({
      pipeLineOverViewDetails: newData,
    });
  } else {
    return state.merge({
      pipeLineDetailInProcess: newData,
    });
  }
};

export const pipeLinePickUpAddressUpdate = (
  state: Pipeline_types,
  {data, funnelType, id}
) => {
  let newData =
    funnelType === FunnelTypes.Purchase || funnelType === FunnelTypes.Trade
      ? cloneDeep(state.pipeLineDetailInProcess)
      : cloneDeep(state.pipeLineOverViewDetails);

  if (funnelType === FunnelTypes.Purchase || funnelType === FunnelTypes.Trade) {
    newData.data.inProcessPipeLineGarageList[
      state.selectedIndexInprocess
    ].orderFunnel.orderDeliveryAddress = data;
    return state.merge({
      pipeLineDetailInProcess: newData,
    });
  } else {
    if (funnelType === FunnelTypes.Sell && id === 2) {
      newData.data.pipeLineGarageList[
        state.selectedIndex
      ].orderFunnel.orderDeliveryAddress = data;
      return state.merge({
        pipeLineOverViewDetails: newData,
      });
      return;
    } else {
      newData.data.pipeLineGarageList[
        state.selectedIndex
      ].orderFunnel.orderFunnelAddress = data;
      return state.merge({
        pipeLineOverViewDetails: newData,
      });
    }
  }
};

export const pipeLineOverViewDetailsFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverViewDetails: {
      ...state.pipeLineOverViewDetails,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const pipeLineDetailInProcessRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    pipeLineDetailInProcess: {
      ...state.pipeLineDetailInProcess,
      loading: true,
      payload: payload,
    },
  });
};

export const pipeLineDetailInProcessSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    pipeLineDetailInProcess: {
      ...state.pipeLineDetailInProcess,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const pipeLineDetailInProcessFailure = (state: Pipeline_types) => {
  return state.merge({
    pipeLineDetailInProcess: {
      ...state.pipeLineDetailInProcess,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const updatePipeLineRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    updatePipeLine: {
      ...state.updatePipeLine,
      loading: true,
      payload: payload,
    },
  });
};

export const updatePipeLineSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    updatePipeLine: {
      ...state.updatePipeLine,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const updatePipeLineFailure = (state: Pipeline_types) => {
  return state.merge({
    updatePipeLine: {
      ...state.updatePipeLine,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const updateDealStatusRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    updateDealStatus: {
      ...state.updateDealStatus,
      loading: true,
      payload: payload,
    },
  });
};

export const updateDealStatusSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    updateDealStatus: {
      ...state.updateDealStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const updateDealStatusFailure = (state: Pipeline_types) => {
  return state.merge({
    updateDealStatus: {
      ...state.updateDealStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getFavouriteGaragesRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    getFavouriteGarages: {
      ...state.getFavouriteGarages,
      loading: true,
      payload: payload,
    },
  });
};

export const getFavouriteGaragesSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getFavouriteGarages: {
      ...state.getFavouriteGarages,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getFavouriteGaragesFailure = (state: Pipeline_types) => {
  return state.merge({
    getFavouriteGarages: {
      ...state.getFavouriteGarages,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addUpdatePipelineDealStatusRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    addUpdatePipelineDealStatus: {
      ...state.addUpdatePipelineDealStatus,
      loading: true,
      payload: payload,
    },
  });
};

export const addUpdatePipelineDealStatusSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    addUpdatePipelineDealStatus: {
      ...state.addUpdatePipelineDealStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addUpdatePipelineDealStatusFailure = (state: Pipeline_types) => {
  return state.merge({
    addUpdatePipelineDealStatus: {
      ...state.addUpdatePipelineDealStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDeliveryAddressRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    getDeliveryAddress: {
      ...state.getDeliveryAddress,
      loading: true,
      payload: payload,
    },
  });
};
export const getDeliveryAddressSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getDeliveryAddress: {
      ...state.getDeliveryAddress,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getDeliveryAddressFailure = (state: Pipeline_types) => {
  return state.merge({
    getDeliveryAddress: {
      ...state.getDeliveryAddress,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDeliveryAddressModalSuccess = (
  state: Pipeline_types,

  {data}
) => {
  return state.merge({
    getDeliveryAddressModal: {
      ...state.getDeliveryAddressModal,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getDeliveryAddressModalFailure = (state: Pipeline_types) => {
  return state.merge({
    getDeliveryAddressModal: {
      ...state.getDeliveryAddressModal,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const getAllDocumentsRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    getAllDocuments: {
      ...state.getAllDocuments,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllDocumentsSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getAllDocuments: {
      ...state.getAllDocuments,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllDocumentsFailure = (state: Pipeline_types) => {
  return state.merge({
    getAllDocuments: {
      ...state.getAllDocuments,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setPickUpAddressRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    setPickUpAddress: {
      ...state.setPickUpAddress,
      loading: true,
      payload: payload,
    },
  });
};

export const setPickUpAddressSuccess = (
  state: Pipeline_types,
  {data, funnelType}
) => {
  return state.merge({
    setPickUpAddress: {
      ...state.setPickUpAddress,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const setPickUpAddressFailure = (state: Pipeline_types) => {
  return state.merge({
    setPickUpAddress: {
      ...state.setPickUpAddress,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getValuationMarketInfoRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    getValuationMarketInfo: {
      ...state.getValuationMarketInfo,
      loading: true,
      payload: payload,
    },
  });
};
export const getValuationMarketInfoSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    getValuationMarketInfo: {
      ...state.getValuationMarketInfo,
      loading: false,
      data: data,
      error: null,
    },
  });
};
export const getValuationMarketInfoFailure = (state: Pipeline_types) => {
  return state.merge({
    getValuationMarketInfo: {
      ...state.getValuationMarketInfo,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getDeliveryStatusRequest = (state: Pipeline_types) => {
  return state.merge({
    getDeliveryStatus: {
      ...state.getDeliveryStatus,
      loading: true,
    },
  });
};

export const getMemberAddressRequest = (
  state: Pipeline_types,
  {payload, dataAddress}
) => {
  return state.merge({
    getMemberAddress: {
      ...state.getMemberAddress,
      loading: true,
      payload: payload,
    },
  });
};

export const getDeliveryStatusSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getDeliveryStatus: {
      ...state.getDeliveryStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMemberAddressSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getMemberAddress: {
      ...state.getMemberAddress,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getDeliveryStatusFailure = (state: Pipeline_types) => {
  return state.merge({
    getDeliveryStatus: {
      ...state.getDeliveryStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMemberAddressFailure = (state: Pipeline_types) => {
  return state.merge({
    getMemberAddress: {
      ...state.getMemberAddress,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setDealRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    setDeal: {
      ...state.setDeal,
      loading: true,
      payload: payload,
    },
  });
};

export const setDealSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    pipeLineVendeeOverview: INITIAL_STATE.pipeLineVendeeOverview,
    pipeLineVendorOverview: INITIAL_STATE.pipeLineVendorOverview,
    pipeLineMemberOverview: INITIAL_STATE.pipeLineMemberOverview,
    setDeal: {
      ...state.setDeal,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const setDealFailure = (state: Pipeline_types) => {
  return state.merge({
    setDeal: {
      ...state.setDeal,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const clearPipeLine = (state: Pipeline_types) => {
  return state.merge({
    pipeLineVendeeOverview: INITIAL_STATE.pipeLineVendeeOverview,
    pipeLineVendorOverview: INITIAL_STATE.pipeLineVendorOverview,
    pipeLineMemberOverview: INITIAL_STATE.pipeLineMemberOverview,
  });
};
export const clearPipeLineDetail = (state: Pipeline_types) => {
  return state.merge({
    pipeLineOverViewDetails: INITIAL_STATE.pipeLineOverViewDetails,
    pipeLineDetailInProcess: INITIAL_STATE.pipeLineDetailInProcess,
    getFavouriteGarages: INITIAL_STATE.getFavouriteGarages,
  });
};
export const getBankDetailsRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    getBankDetails: {
      ...state.getBankDetails,
      loading: true,
      payload: payload,
    },
  });
};

export const getBankDetailsSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getBankDetails: {
      ...state.getBankDetails,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getBankDetailsFailure = (state: Pipeline_types) => {
  return state.merge({
    getBankDetails: {
      ...state.getBankDetails,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const clearSelectedPipeLine = (state: Pipeline_types) => {
  return state.merge({
    selectedPipelineMember: INITIAL_STATE.selectedPipelineMember,
    selectedPipeLine: INITIAL_STATE.selectedPipeLine,
  });
};

export const saveFundingRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    saveFunding: {
      ...state.saveFunding,
      loading: true,
      payload: payload,
    },
  });
};

export const saveFundingSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    saveFunding: {
      ...state.saveFunding,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveFundingFailure = (state: Pipeline_types) => {
  return state.merge({
    saveFunding: {
      ...state.saveFunding,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getFundingRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    getFunding: {
      ...state.getFunding,
      loading: true,
      payload: payload,
    },
  });
};

export const getFundingSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    getFunding: {
      ...state.getFunding,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getFundingFailure = (state: Pipeline_types) => {
  return state.merge({
    getFunding: {
      ...state.getFunding,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const updatePipeLineDealStatusByGarageRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    updatePipeLineDealStatusByGarage: {
      ...state.updatePipeLineDealStatusByGarage,
      loading: true,
      payload: payload,
    },
  });
};

export const updatePipeLineDealStatusByGarageSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    updatePipeLineDealStatusByGarage: {
      ...state.updatePipeLineDealStatusByGarage,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const updatePipeLineDealStatusByGarageFailure = (
  state: Pipeline_types
) => {
  return state.merge({
    updatePipeLineDealStatusByGarage: {
      ...state.updatePipeLineDealStatusByGarage,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getPickDeliveryDetailsRequest = (
  state: Pipeline_types,
  {payload}
) => {
  return state.merge({
    getPickDeliveryDetails: {
      ...state.getPickDeliveryDetails,
      loading: true,
      payload: payload,
    },
  });
};

export const getPickDeliveryDetailsSuccess = (
  state: Pipeline_types,
  {data}
) => {
  return state.merge({
    getPickDeliveryDetails: {
      ...state.getPickDeliveryDetails,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getPickDeliveryDetailsFailure = (state: Pipeline_types) => {
  return state.merge({
    getPickDeliveryDetails: {
      ...state.getPickDeliveryDetails,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const updateOwnerShipRequest = (state: Pipeline_types, {payload}) => {
  return state.merge({
    updateOwnerShip: {
      ...state.updateOwnerShip,
      loading: true,
      payload: payload,
    },
  });
};

export const updateOwnerShipSuccess = (state: Pipeline_types, {data}) => {
  return state.merge({
    updateOwnerShip: {
      ...state.updateOwnerShip,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const updateOwnerShipFailure = (state: Pipeline_types) => {
  return state.merge({
    updateOwnerShip: {
      ...state.updateOwnerShip,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getListedVehicleRequest = (state: Interface, {payload}) => {
  return state.merge({
    getListedVehicle: {
      ...state.getListedVehicle,
      loading: true,
      payload: payload,
    },
  });
};

export const getListedVehicleSuccess = (state: Interface, {data}) => {
  return state.merge({
    getListedVehicle: {
      ...state.getListedVehicle,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getListedVehicleFailure = (state: Interface) => {
  return state.merge({
    getListedVehicle: {
      ...state.getListedVehicle,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const sendEmailRequest = (state: Interface, {payload}) => {
  return state.merge({
    sendEmail: {
      ...state.sendEmail,
      loading: true,
      payload: payload,
    },
  });
};

export const sendEmailSuccess = (state: Interface, {data}) => {
  return state.merge({
    sendEmail: {
      ...state.sendEmail,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const sendEmailFailure = (state: Interface) => {
  return state.merge({
    sendEmail: {
      ...state.sendEmail,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const resetPipeLine = (state: Pipeline_types) => {
  return state.merge({
    setSelectedMemberPipeline: INITIAL_STATE.setSelectedMemberPipeline,
    setDeal: INITIAL_STATE.setDeal,
    pipeLineOverView: INITIAL_STATE.pipeLineOverView,
    getValuationMarketInfo: INITIAL_STATE.getValuationMarketInfo,
    pipeLineVendeeOverview: INITIAL_STATE.pipeLineVendeeOverview,
    pipeLineVendorOverview: INITIAL_STATE.pipeLineVendorOverview,
    pipeLineMemberOverview: INITIAL_STATE.pipeLineMemberOverview,
    pipeLineOverViewDetails: INITIAL_STATE.pipeLineOverViewDetails,
    pipeLineDetailInProcess: INITIAL_STATE.pipeLineDetailInProcess,
    favourite: INITIAL_STATE.favourite,
    updatePipeLine: INITIAL_STATE.updatePipeLine,
    updateDealStatus: INITIAL_STATE.updateDealStatus,
    getFavouriteGarages: INITIAL_STATE.getFavouriteGarages,
    addUpdatePipelineDealStatus: INITIAL_STATE.addUpdatePipelineDealStatus,
    getDeliveryAddress: INITIAL_STATE.getDeliveryAddress,
    getAllDocuments: INITIAL_STATE.getAllDocuments,
    getDeliveryStatus: INITIAL_STATE.getDeliveryStatus,
    setPickUpAddress: INITIAL_STATE.setPickUpAddress,
    getMemberAddress: INITIAL_STATE.getMemberAddress,
  });
};
/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.SET_SELECTED_PIPELINE_MEMBER]: setSelectedPipelineMember,
  [Types.SET_SELECTED_INDEX]: setSelectedIndex,
  [Types.SET_SELECTED_INDEX_INPROCESS]: setSelectedIndexInprocess,

  [Types.CLEAR_PIPE_LINE]: clearPipeLine,
  [Types.RESET_PIPE_LINE]: resetPipeLine,
  [Types.CLEAR_SELECTED_PIPE_LINE]: clearSelectedPipeLine,
  [Types.CLEAR_PIPE_LINE_DETAIL]: clearPipeLineDetail,
  [Types.PIPE_LINE_DETAILS_UPDATE]: pipeLineDetailsUpdate,
  [Types.PIPE_LINE_DETAILS_INPROCESS_UPDATE]: pipeLineDetailsInprocessUpdate,

  [Types.PIPE_LINE_DETAILS_DELETE_ITEM]: pipeLineDetailsDeleteItem,
  [Types.PIPE_LINE_DETAILS_INPROCESS_DELETE_ITEM]:
    pipeLineDetailsInprocessDeleteItem,
  [Types.PIPE_LINE_DETAILS_UPDATE_FOR_REVIEWS]: pipeLineDetailsUpdateForReviews,
  [Types.SET_SELECTED_PIPE_LINE]: setSelectedPipeLine,
  [Types.SET_SELECTED_MEMBER_PIPELINE_REQUEST]:
    setSelectedMemberPipelineRequest,

  [Types.PIPE_LINE_OVER_VIEW_REQUEST]: pipeLineOverViewRequest,
  [Types.PIPE_LINE_OVER_VIEW_SUCCESS]: pipeLineOverViewSuccess,
  [Types.PIPE_LINE_OVER_VIEW_FAILURE]: pipeLineOverViewFailure,

  [Types.PIPE_LINE_MEMBER_OVERVIEW_REQUEST]: pipeLineMemberOverviewRequest,
  [Types.PIPE_LINE_MEMBER_OVERVIEW_SUCCESS]: pipeLineMemberOverviewSuccess,
  [Types.PIPE_LINE_MEMBER_OVERVIEW_FAILURE]: pipeLineMemberOverviewFailure,

  [Types.PIPE_LINE_VENDEE_OVERVIEW_REQUEST]: pipeLineVendeeOverviewRequest,
  [Types.PIPE_LINE_VENDEE_OVERVIEW_SUCCESS]: pipeLineVendeeOverviewSuccess,
  [Types.PIPE_LINE_VENDEE_OVERVIEW_FAILURE]: pipeLineVendeeOverviewFailure,

  [Types.PIPE_LINE_VENDOR_OVERVIEW_REQUEST]: pipeLineVendorOverviewRequest,
  [Types.PIPE_LINE_VENDOR_OVERVIEW_SUCCESS]: pipeLineVendorOverviewSuccess,
  [Types.PIPE_LINE_VENDOR_OVERVIEW_FAILURE]: pipeLineVendorOverviewFailure,

  [Types.PIPE_LINE_OVER_VIEW_DETAILS_REQUEST]: pipeLineOverViewDetailsRequest,
  [Types.PIPE_LINE_OVER_VIEW_DETAILS_SUCCESS]: pipeLineOverViewDetailsSuccess,
  [Types.PIPE_LINE_OVER_VIEW_DETAILS_FAILURE]: pipeLineOverViewDetailsFailure,

  [Types.GET_FAVOURITE_REQUEST]: getFavouriteRequest,
  [Types.GET_FAVOURITE_SUCCESS]: getFavouriteSuccess,
  [Types.GET_FAVOURITE_FAILURE]: getFavouriteFailure,

  [Types.UPDATE_PIPE_LINE_REQUEST]: updatePipeLineRequest,
  [Types.UPDATE_PIPE_LINE_SUCCESS]: updatePipeLineSuccess,
  [Types.UPDATE_PIPE_LINE_FAILURE]: updatePipeLineFailure,

  [Types.UPDATE_DEAL_STATUS_REQUEST]: updateDealStatusRequest,
  [Types.UPDATE_DEAL_STATUS_SUCCESS]: updateDealStatusSuccess,
  [Types.UPDATE_DEAL_STATUS_FAILURE]: updateDealStatusFailure,

  [Types.GET_FAVOURITE_GARAGES_REQUEST]: getFavouriteGaragesRequest,
  [Types.GET_FAVOURITE_GARAGES_SUCCESS]: getFavouriteGaragesSuccess,
  [Types.GET_FAVOURITE_GARAGES_FAILURE]: getFavouriteGaragesFailure,

  [Types.GET_ALL_DOCUMENTS_REQUEST]: getAllDocumentsRequest,
  [Types.GET_ALL_DOCUMENTS_SUCCESS]: getAllDocumentsSuccess,
  [Types.GET_ALL_DOCUMENTS_FAILURE]: getAllDocumentsFailure,

  [Types.ADD_UPDATE_PIPELINE_DEAL_STATUS_REQUEST]:
    addUpdatePipelineDealStatusRequest,
  [Types.ADD_UPDATE_PIPELINE_DEAL_STATUS_SUCCESS]:
    addUpdatePipelineDealStatusSuccess,
  [Types.ADD_UPDATE_PIPELINE_DEAL_STATUS_FAILURE]:
    addUpdatePipelineDealStatusFailure,

  [Types.PIPE_LINE_DETAIL_IN_PROCESS_REQUEST]: pipeLineDetailInProcessRequest,
  [Types.PIPE_LINE_DETAIL_IN_PROCESS_SUCCESS]: pipeLineDetailInProcessSuccess,
  [Types.PIPE_LINE_DETAIL_IN_PROCESS_FAILURE]: pipeLineDetailInProcessFailure,

  [Types.GET_DELIVERY_ADDRESS_REQUEST]: getDeliveryAddressRequest,
  [Types.GET_DELIVERY_ADDRESS_SUCCESS]: getDeliveryAddressSuccess,
  [Types.GET_DELIVERY_ADDRESS_FAILURE]: getDeliveryAddressFailure,

  [Types.GET_DELIVERY_ADDRESS_MODAL_SUCCESS]: getDeliveryAddressModalSuccess,
  [Types.GET_DELIVERY_ADDRESS_MODAL_FAILURE]: getDeliveryAddressModalFailure,

  [Types.SET_PICK_UP_ADDRESS_REQUEST]: setPickUpAddressRequest,
  [Types.SET_PICK_UP_ADDRESS_SUCCESS]: setPickUpAddressSuccess,
  [Types.SET_PICK_UP_ADDRESS_FAILURE]: setPickUpAddressFailure,

  [Types.GET_MEMBER_ADDRESS_REQUEST]: getMemberAddressRequest,
  [Types.GET_MEMBER_ADDRESS_SUCCESS]: getMemberAddressSuccess,
  [Types.GET_MEMBER_ADDRESS_FAILURE]: getMemberAddressFailure,

  [Types.GET_VALUATION_MARKET_INFO_REQUEST]: getValuationMarketInfoRequest,
  [Types.GET_VALUATION_MARKET_INFO_SUCCESS]: getValuationMarketInfoSuccess,
  [Types.GET_VALUATION_MARKET_INFO_FAILURE]: getValuationMarketInfoFailure,

  [Types.GET_DELIVERY_STATUS_REQUEST]: getDeliveryStatusRequest,
  [Types.GET_DELIVERY_STATUS_SUCCESS]: getDeliveryStatusSuccess,
  [Types.GET_DELIVERY_STATUS_FAILURE]: getDeliveryStatusFailure,

  [Types.SET_DEAL_REQUEST]: setDealRequest,
  [Types.SET_DEAL_SUCCESS]: setDealSuccess,
  [Types.SET_DEAL_FAILURE]: setDealFailure,

  [Types.GET_BANK_DETAILS_REQUEST]: getBankDetailsRequest,
  [Types.GET_BANK_DETAILS_SUCCESS]: getBankDetailsSuccess,
  [Types.GET_BANK_DETAILS_FAILURE]: getBankDetailsFailure,

  [Types.SAVE_FUNDING_REQUEST]: saveFundingRequest,
  [Types.SAVE_FUNDING_SUCCESS]: saveFundingSuccess,
  [Types.SAVE_FUNDING_FAILURE]: saveFundingFailure,

  [Types.GET_FUNDING_REQUEST]: getFundingRequest,
  [Types.GET_FUNDING_SUCCESS]: getFundingSuccess,
  [Types.GET_FUNDING_FAILURE]: getFundingFailure,

  [Types.LISTING_TOGGLE_REQUEST]: listingToggleRequest,
  [Types.LISTING_TOGGLE_SUCCESS]: listingToggleSuccess,
  [Types.LISTING_TOGGLE_FAILURE]: listingToggleFailure,

  [Types.UPDATE_PIPE_LINE_DEAL_STATUS_BY_GARAGE_REQUEST]:
    updatePipeLineDealStatusByGarageRequest,
  [Types.UPDATE_PIPE_LINE_DEAL_STATUS_BY_GARAGE_SUCCESS]:
    updatePipeLineDealStatusByGarageSuccess,
  [Types.UPDATE_PIPE_LINE_DEAL_STATUS_BY_GARAGE_FAILURE]:
    updatePipeLineDealStatusByGarageFailure,

  [Types.GET_PICK_DELIVERY_DETAILS_REQUEST]: getPickDeliveryDetailsRequest,
  [Types.GET_PICK_DELIVERY_DETAILS_SUCCESS]: getPickDeliveryDetailsSuccess,
  [Types.GET_PICK_DELIVERY_DETAILS_FAILURE]: getPickDeliveryDetailsFailure,

  [Types.GET_VEHICLE_STATISTICS_REQUEST]: getVehicleStatisticsRequest,
  [Types.GET_VEHICLE_STATISTICS_SUCCESS]: getVehicleStatisticsSuccess,
  [Types.GET_VEHICLE_STATISTICS_FAILURE]: getVehicleStatisticsFailure,

  [Types.UPDATE_OWNER_SHIP_REQUEST]: updateOwnerShipRequest,
  [Types.UPDATE_OWNER_SHIP_SUCCESS]: updateOwnerShipSuccess,
  [Types.UPDATE_OWNER_SHIP_FAILURE]: updateOwnerShipFailure,

  [Types.GET_LISTED_VEHICLE_REQUEST]: getListedVehicleRequest,
  [Types.GET_LISTED_VEHICLE_SUCCESS]: getListedVehicleSuccess,
  [Types.GET_LISTED_VEHICLE_FAILURE]: getListedVehicleFailure,

  [Types.SEND_EMAIL_REQUEST]: sendEmailRequest,
  [Types.SEND_EMAIL_SUCCESS]: sendEmailSuccess,
  [Types.SEND_EMAIL_FAILURE]: sendEmailFailure,

  [Types.PIPE_LINE_PICK_UP_ADDRESS_UPDATE]: pipeLinePickUpAddressUpdate,
});
