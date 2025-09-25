import {createActions, createReducer} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {Notifications_types} from '../Models/ReduxModels/Notifications_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  saveFCMTokenRequest: ['data'],

  resetNotificationRedux: null,

  getNotificationCountRequest: ['payload'],
  getNotificationCountSuccess: ['data'],
  getNotificationCountFailure: null,

  getNotificationListRequest: ['payload'],
  getNotificationListSuccess: ['data'],
  getNotificationListFailure: null,

  readSingleNotificationRequest: ['payload'],
  readSingleNotificationSuccess: ['data'],
  readSingleNotificationFailure: null,

  readAllNotificationCountRequest: null,
  readAllNotificationCountSuccess: ['data'],
  readAllNotificationCountFailure: null,

  deleteFcmTokenOnLogoutRequest: ['payload'],
  deleteFcmTokenOnLogoutSuccess: ['data'],
  deleteFcmTokenOnLogoutFailure: null,
  addUpdateFcmTokenRequest: ['payload'],
  addUpdateFcmTokenSuccess: ['data'],
  addUpdateFcmTokenFailure: null,
});

export const NotificationTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getNotificationCount: 0,

  saveFCMToken: {
    data: null,
  },

  getNotificationList: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  readAllNotificationCount: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  deleteFcmTokenOnLogout: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addUpdateFcmToken: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const NotificationSelectors = {
  getNotificationCount: (state: Notifications_types) =>
    state.getNotificationCount,
  getNotificationList: (state: Notifications_types) =>
    state.getNotificationList,
  readAllNotificationCount: (state: Notifications_types) =>
    state.readAllNotificationCount,
  deleteFcmTokenOnLogout: (state: Notifications_types) =>
    state.deleteFcmTokenOnLogout,
  addUpdateFcmToken: (state: Notifications_types) => state.addUpdateFcmToken,
  saveFCMToken: (state: Notifications_types) => state.saveFCMToken,
};

/* ------------- Reducers ------------- */

export const resetNotificationRedux = (state: Notifications_types) => {
  state = INITIAL_STATE;
  return state;
};

export const saveFCMTokenRequest = (state: Notifications_types, {data}) => {
  return state.merge({
    saveFCMToken: {
      data: data,
    },
  });
};

export const getNotificationCountRequest = (
  state: Notifications_types,
  {payload}
) => {
  return state;
};

export const getNotificationCountSuccess = (
  state: Notifications_types,
  {data}
) => {
  return state.merge({
    getNotificationCount: data,
  });
};

export const getNotificationCountFailure = (state: Notifications_types) => {
  return state;
};

export const getNotificationListRequest = (
  state: Notifications_types,
  {payload}
) => {
  return state.merge({
    getNotificationList: {
      ...state.getNotificationList,
      loading: true,
      payload: payload,
    },
  });
};

export const getNotificationListSuccess = (
  state: Notifications_types,
  {data}
) => {
  return state.merge({
    getNotificationList: {
      ...state.getNotificationList,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMembersToWhomeAlertsAssignedFailure = (
  state: Notifications_types
) => {
  return state.merge({
    getMembersToWhomeAlertsAssigned: {
      ...state.getMembersToWhomeAlertsAssigned,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const getNotificationListFailure = (state: Notifications_types) => {
  return state.merge({
    getNotificationList: {
      ...state.getNotificationList,
      loading: true,
      payload: null,
      error: true,
    },
  });
};

export const readSingleNotificationRequest = (
  state: Notifications_types,
  {payload}
) => {
  return state.merge({
    getNotificationCount:
      state.getNotificationCount > 0 ? state.getNotificationCount - 1 : 0,
  });
};

export const readSingleNotificationSuccess = (
  state: Notifications_types,
  {data}
) => {
  return state;
};

export const readAllNotificationCountRequest = (state: Notifications_types) => {
  return state.merge({
    getNotificationCount: 0,
  });
};

export const deleteFcmTokenOnLogoutRequest = (
  state: Notifications_types,
  {payload}
) => {
  return state.merge({
    deleteFcmTokenOnLogout: {
      ...state.deleteFcmTokenOnLogout,
      loading: true,
      payload: payload,
    },
  });
};

export const deleteFcmTokenOnLogoutSuccess = (
  state: Notifications_types,
  {data}
) => {
  return state.merge({
    deleteFcmTokenOnLogout: {
      ...state.deleteFcmTokenOnLogout,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const deleteFcmTokenOnLogoutFailure = (state: Notifications_types) => {
  return state.merge({
    deleteFcmTokenOnLogout: {
      ...state.deleteFcmTokenOnLogout,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addUpdateFcmTokenRequest = (
  state: Notifications_types,
  {payload}
) => {
  return state.merge({
    addUpdateFcmToken: {
      ...state.addUpdateFcmToken,
      loading: true,
      payload: payload,
    },
  });
};

export const addUpdateFcmTokenSuccess = (
  state: Notifications_types,
  {data}
) => {
  return state.merge({
    addUpdateFcmToken: {
      ...state.addUpdateFcmToken,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addUpdateFcmTokenFailure = (state: Notifications_types) => {
  return state.merge({
    addUpdateFcmToken: {
      ...state.addUpdateFcmToken,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.GET_NOTIFICATION_COUNT_REQUEST]: getNotificationCountRequest,
  [Types.GET_NOTIFICATION_COUNT_SUCCESS]: getNotificationCountSuccess,
  [Types.GET_NOTIFICATION_COUNT_FAILURE]: getNotificationCountFailure,

  [Types.GET_NOTIFICATION_LIST_REQUEST]: getNotificationListRequest,
  [Types.GET_NOTIFICATION_LIST_SUCCESS]: getNotificationListSuccess,
  [Types.GET_NOTIFICATION_LIST_FAILURE]: getNotificationListFailure,

  [Types.READ_SINGLE_NOTIFICATION_REQUEST]: readSingleNotificationRequest,
  [Types.READ_SINGLE_NOTIFICATION_SUCCESS]: readSingleNotificationSuccess,

  [Types.READ_ALL_NOTIFICATION_COUNT_REQUEST]: readAllNotificationCountRequest,
  [Types.DELETE_FCM_TOKEN_ON_LOGOUT_REQUEST]: deleteFcmTokenOnLogoutRequest,
  [Types.DELETE_FCM_TOKEN_ON_LOGOUT_SUCCESS]: deleteFcmTokenOnLogoutSuccess,
  [Types.DELETE_FCM_TOKEN_ON_LOGOUT_FAILURE]: deleteFcmTokenOnLogoutFailure,

  [Types.RESET_NOTIFICATION_REDUX]: resetNotificationRedux,

  [Types.ADD_UPDATE_FCM_TOKEN_REQUEST]: addUpdateFcmTokenRequest,
  [Types.ADD_UPDATE_FCM_TOKEN_SUCCESS]: addUpdateFcmTokenSuccess,
  [Types.ADD_UPDATE_FCM_TOKEN_FAILURE]: addUpdateFcmTokenFailure,
  [Types.SAVE_FCM_TOKEN_REQUEST]: saveFCMTokenRequest,
});
