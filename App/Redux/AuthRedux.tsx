import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {Auth_types} from '../Models/ReduxModels/Auth_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  loginRequest: [
    'payload',
    'showForgotpassword',
    'onBecomeVenddor',
    'show2FAModal',
  ],
  loginSuccess: ['data'],
  loginFailure: ['data'],

  registerRequest: ['payload'],
  registerSuccess: ['data'],
  registerFailure: null,

  completeRegistrationRequest: ['payload'],
  completeRegistrationSuccess: ['data'],
  completeRegistrationFailure: null,

  forgotRequest: ['payload'],
  forgotSuccess: ['data'],
  forgotFailure: null,
  toggleLoggedInStatus: null,
  hideSplashAndGoToHomeScreen: ['isLoggedIn'],

  setTokenRequest: ['payload'],
  resetAuthRedux: null,
  setLoginResponseRequest: ['data'],
  switchLoader: null,
});

export const AuthTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  login: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    count: 0,
  },
  register: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  forgot: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  completeRegistration: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  isLoggedIn: true,
  isLoading: true,
  // setToken: {data: null, error: null, payload: null, loading: false},
  setLoginResponse: {
    data: null,
    error: null,

    loading: false,
  },
  switchLoader: false,
});

/* ------------- Selectors ------------- */

export const AuthSelectors = {
  login: (state: Auth_types) => state.login,
  forgot: (state: Auth_types) => state.forgot,
  isLoggedIn: (state: Auth_types) => state.isLoggedIn,
  isLoading: (state: Auth_types) => state.isLoading,
  setLoginResponse: (state: Auth_types) => state.setLoginResponse,
};

/* ------------- Reducers ------------- */
export const setLoginResponseRequest = (state: Auth_types, {data}) => {
  return state.merge({
    setLoginResponse: {
      ...state.setLoginResponse,
      loading: true,
      data: data,
    },
  });
};

export const resetAuthRedux = (state: Auth_types) => {
  return state.merge({
    login: INITIAL_STATE.login,
    register: INITIAL_STATE.register,
    forgot: INITIAL_STATE.forgot,
  });
};

export const setTokenRequest = (state: Auth_types, {payload}) => {
  return state.merge({
    setTokenRequest: {
      ...state.setTokenRequest,

      payload: payload,
    },
  });
};

export const loginRequest = (state: Auth_types, {payload}) => {
  return state.merge({
    login: {
      ...state.login,
      loading: true,
      payload: payload,
      count: payload.count,
    },
  });
};

export const loginSuccess = (state: Auth_types, {data}) => {
  return state.merge({
    login: {
      ...state.login,
      loading: false,
      data: data,
      error: null,
      count: 0,
    },
  });
};

export const loginFailure = (state: Auth_types, {data}) => {
  let countvalue = 0;
  data ? (countvalue = state.login.count + 1) : state.login.count;

  return state.merge({
    login: {
      ...state.login,
      loading: false,
      payload: null,
      error: true,
      count: countvalue,
    },
  });
};

export const registerRequest = (state: Auth_types, {payload}) => {
  return state.merge({
    register: {
      ...state.register,
      loading: true,
      payload: payload,
    },
  });
};

export const registerSuccess = (state: Auth_types, {data}) => {
  return state.merge({
    register: {
      ...state.register,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const registerFailure = (state: Auth_types) => {
  return state.merge({
    register: {
      ...state.register,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const forgotRequest = (state: Auth_types, {payload}) => {
  return state.merge({
    forgot: {
      ...state.forgot,
      loading: true,
      payload: payload,
    },
  });
};

export const forgotSuccess = (state: Auth_types, {data}) => {
  return state.merge({
    forgot: {
      ...state.forgot,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const forgotFailure = (state: Auth_types) => {
  return state.merge({
    forgot: {
      ...state.forgot,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const toggleLoggedInStatus = (state: Auth_types) => {
  return state.merge({
    isLoggedIn: !state.isLoggedIn,
  });
};

export const hideSplashAndGoToHomeScreen = (
  state: Auth_types,
  {isLoggedIn}
) => {
  return state.merge({
    isLoading: false,
    isLoggedIn: isLoggedIn,
  });
};

export const switchLoader = (state: Auth_types) => {
  return state.merge({
    switchLoader: !state.switchLoader,
  });
};

export const completeRegistrationRequest = (state: Auth_types, {payload}) => {
  return state.merge({
    completeRegistration: {
      ...state.completeRegistration,
      loading: true,
      payload: payload,
    },
  });
};

export const completeRegistrationSuccess = (state: Auth_types, {data}) => {
  return state.merge({
    completeRegistration: {
      ...state.completeRegistration,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const completeRegistrationFailure = (state: Auth_types) => {
  return state.merge({
    completeRegistration: {
      ...state.completeRegistration,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.SWITCH_LOADER]: switchLoader,

  [Types.LOGIN_REQUEST]: loginRequest,
  [Types.LOGIN_SUCCESS]: loginSuccess,
  [Types.LOGIN_FAILURE]: loginFailure,

  [Types.REGISTER_REQUEST]: registerRequest,
  [Types.REGISTER_SUCCESS]: registerSuccess,
  [Types.REGISTER_FAILURE]: registerFailure,

  [Types.FORGOT_REQUEST]: forgotRequest,
  [Types.FORGOT_SUCCESS]: forgotSuccess,
  [Types.FORGOT_FAILURE]: forgotFailure,

  [Types.SET_TOKEN_REQUEST]: setTokenRequest,

  [Types.SET_LOGIN_RESPONSE_REQUEST]: setLoginResponseRequest,
  [Types.RESET_AUTH_REDUX]: resetAuthRedux,
  [Types.RESET_AUTH_REDUX]: resetAuthRedux,
  [Types.TOGGLE_LOGGED_IN_STATUS]: toggleLoggedInStatus,
  [Types.HIDE_SPLASH_AND_GO_TO_HOME_SCREEN]: hideSplashAndGoToHomeScreen,

  [Types.COMPLETE_REGISTRATION_REQUEST]: completeRegistrationRequest,
  [Types.COMPLETE_REGISTRATION_SUCCESS]: completeRegistrationSuccess,
  [Types.COMPLETE_REGISTRATION_FAILURE]: completeRegistrationFailure,
});
