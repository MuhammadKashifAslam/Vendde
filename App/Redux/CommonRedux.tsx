import { Interface } from 'readline';
import { createReducer, createActions } from 'reduxsauce';
import Immutable from 'seamless-immutable';
import { ASYNC_VAR } from '../Constants';

import { User_types } from '../Models/ReduxModels/User_types';
import { saveInAsyncStorage } from '../Utilities';

/* ------------- Types and Action Creators ------------- */

const { Types, Creators } = createActions({
  sendNotificationRequest: ['payload'],
  sendNotificationSuccess: ['data'],
  sendNotificationFailure: null,

});

export const UserTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  sendNotification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const UserSelectors = {
};

export const sendNotificationRequest = (state: Interface, { payload }) => {
  return state.merge({
    sendNotification: {
      ...state.sendNotification,
      loading: true,
      payload: payload,
    },
  });
};

export const sendNotificationSuccess = (state: Interface, { data }) => {
  return state.merge({
    sendNotification: {
      ...state.sendNotification,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const sendNotificationFailure = (state: Interface) => {
  return state.merge({
    sendNotification: {
      ...state.sendNotification,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.SEND_NOTIFICATION_REQUEST]: sendNotificationRequest,
  [Types.SEND_NOTIFICATION_SUCCESS]: sendNotificationSuccess,
  [Types.SEND_NOTIFICATION_FAILURE]: sendNotificationFailure,
});




