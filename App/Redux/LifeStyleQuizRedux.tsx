import {createActions, createReducer} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {LifeStyleQuiz_types} from '../Models/ReduxModels/LifeStyleQuiz_types';
import {cloneDeep, isEmptyObject} from '../Utilities';
/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  QuizLookingForSellRequest: ['payload'],
  QuizLookingForSellSuccess: ['data'],
  QuizLookingForSellFailure: null,

  setQuizForSellRequest: ['payload'],
  setQuizForSellSuccess: ['data'],
  setQuizForSellFailure: null,

  setQuizPayload: ['data', 'screen'],

  getQuizTypeStatusRequest: ['payload'],
  getQuizTypeStatusSuccess: ['data'],
  getQuizTypeStatusFailure: null,

  setNavigationScreen: ['data', 'userData', 'whereScreenNavigate'],
});

export const QuizType = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  QuizLookingForSell: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  setQuizForSell: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  setQuizPayload: {
    data: {
      quizForm1: null,
      quizForm2: null,
      quizForm3: null,
    },
    error: null,
    payload: null,
    loading: false,
  },

  getQuizTypeStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  setNavigationScreen: {
    data: null,
    userData: null,
    whereScreenNavigate: null,
  },
});

/* ------------- Selectors ------------- */

export const FunnelSelectors = {
  QuizLookingForSell: (state: LifeStyleQuiz_types) => state.QuizLookingForSell,
  setQuizForSell: (state: LifeStyleQuiz_types) => state.setQuizForSell,
};

/* ------------- Reducers ------------- */

export const QuizLookingForSellRequest = (
  state: LifeStyleQuiz_types,
  {payload}
) => {
  return state.merge({
    QuizLookingForSell: {
      ...state.QuizLookingForSell,
      loading: true,
      payload: payload,
    },
  });
};

export const QuizLookingForSellSuccess = (
  state: LifeStyleQuiz_types,
  {data}
) => {
  return state.merge({
    QuizLookingForSell: {
      ...state.QuizLookingForSell,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const QuizLookingForSellFailure = (state: LifeStyleQuiz_types) => {
  return state.merge({
    QuizLookingForSell: {
      ...state.QuizLookingForSell,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setQuizForSellRequest = (
  state: LifeStyleQuiz_types,
  {payload}
) => {
  return state.merge({
    setQuizForSell: {
      ...state.setQuizForSell,
      loading: true,
      payload: payload,
    },
  });
};

export const setQuizForSellSuccess = (state: LifeStyleQuiz_types, {data}) => {
  return state.merge({
    setQuizForSell: {
      ...state.setQuizForSell,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const setQuizForSellFailure = (state: LifeStyleQuiz_types) => {
  return state.merge({
    setQuizForSell: {
      ...state.setQuizForSell,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setQuizPayload = (state: LifeStyleQuiz_types, {data, screen}) => {
  let newdata = cloneDeep(state.setQuizPayload);
  if (screen === 1) {
    newdata.data.quizForm1 = [...data];
    return state.merge({
      setQuizPayload: newdata,
    });
  } else if (screen === 2) {
    newdata.data.quizForm2 = [...data];
    return state.merge({
      setQuizPayload: newdata,
    });
  } else {
    newdata.data.quizForm3 = [...data];
    return state.merge({
      setQuizPayload: newdata,
    });
  }
};

export const getQuizTypeStatusRequest = (state: Interface, {payload}) => {
  return state.merge({
    getQuizTypeStatus: {
      ...state.getQuizTypeStatus,
      loading: true,
      payload: payload,
    },
  });
};

export const getQuizTypeStatusSuccess = (state: Interface, {data}) => {
  return state.merge({
    getQuizTypeStatus: {
      ...state.getQuizTypeStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getQuizTypeStatusFailure = (state: Interface) => {
  return state.merge({
    getQuizTypeStatus: {
      ...state.getQuizTypeStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setNavigationScreen = (
  state: Interface,
  {data, userData, whereScreenNavigate}
) => {
  return state.merge({
    setNavigationScreen: {
      ...state.setNavigationScreen,
      data: data,
      userData: userData,
      whereScreenNavigate: whereScreenNavigate,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.QUIZ_LOOKING_FOR_SELL_REQUEST]: QuizLookingForSellRequest,
  [Types.QUIZ_LOOKING_FOR_SELL_SUCCESS]: QuizLookingForSellSuccess,
  [Types.QUIZ_LOOKING_FOR_SELL_FAILURE]: QuizLookingForSellFailure,

  [Types.SET_QUIZ_FOR_SELL_REQUEST]: setQuizForSellRequest,
  [Types.SET_QUIZ_FOR_SELL_SUCCESS]: setQuizForSellSuccess,
  [Types.SET_QUIZ_FOR_SELL_FAILURE]: setQuizForSellFailure,

  [Types.GET_QUIZ_TYPE_STATUS_REQUEST]: getQuizTypeStatusRequest,
  [Types.GET_QUIZ_TYPE_STATUS_SUCCESS]: getQuizTypeStatusSuccess,
  [Types.GET_QUIZ_TYPE_STATUS_FAILURE]: getQuizTypeStatusFailure,

  [Types.SET_QUIZ_PAYLOAD]: setQuizPayload,

  [Types.SET_NAVIGATION_SCREEN]: setNavigationScreen,
});
