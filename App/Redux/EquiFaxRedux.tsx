import {Interface} from 'readline';
import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {Auth_types} from '../Models/ReduxModels/Auth_types';
import {Redux_types} from '../Models/ReduxModels/Redux_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  getEquiFaxQuestionRequest: ['payload'],
  getEquiFaxQuestionSuccess: ['data'],
  getEquiFaxQuestionFailure: null,

  saveEquiFaxAnswersRequest: ['payload', 'onSuccess'],
  saveEquiFaxAnswersSuccess: ['data'],
  saveEquiFaxAnswersFailure: null,

  savePreQualificationRequest: ['payload', 'onSuccess'],
  savePreQualificationSuccess: ['data'],
  savePreQualificationFailure: null,

  getPreQualificationRequest: ['payload'],
  getPreQualificationSuccess: ['data'],
  getPreQualificationFailure: null,

  getScoreRequest: ['payload'],
  getScoreSuccess: ['data'],
  getScoreFailure: null,
  saveAddressDetails: ['payload'],
});

export const EquiFaxType = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getEquiFaxQuestion: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveEquiFaxAnswers: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getScore: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getPreQualification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  savePreQualification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addresses: {
    data: null,
  },
});

/* ------------- Reducers ------------- */
export const saveAddressDetails = (state: Redux_types, {payload}) => {
  return state.merge({
    addresses: payload,
  });
};
export const getEquiFaxQuestionRequest = (state: Redux_types, {payload}) => {
  return state.merge({
    getEquiFaxQuestion: {
      ...state.getEquiFaxQuestion,
      loading: true,
      payload: payload,
    },
  });
};

export const getEquiFaxQuestionSuccess = (state: Redux_types, {data}) => {
  return state.merge({
    getEquiFaxQuestion: {
      ...state.getEquiFaxQuestion,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getEquiFaxQuestionFailure = (state: Redux_types) => {
  return state.merge({
    getEquiFaxQuestion: {
      ...state.getEquiFaxQuestion,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const saveEquiFaxAnswersRequest = (state: User_types, {payload}) => {
  return state.merge({
    saveEquiFaxAnswers: {
      ...state.saveEquiFaxAnswers,
      loading: true,
      payload: payload,
    },
  });
};

export const saveEquiFaxAnswersSuccess = (state: User_types, {data}) => {
  return state.merge({
    saveEquiFaxAnswers: {
      ...state.saveEquiFaxAnswers,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveEquiFaxAnswersFailure = (state: User_types) => {
  return state.merge({
    saveEquiFaxAnswers: {
      ...state.saveEquiFaxAnswers,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const savePreQualificationRequest = (state: User_types, {payload}) => {
  return state.merge({
    savePreQualification: {
      ...state.savePreQualification,
      loading: true,
      payload: payload,
    },
  });
};

export const savePreQualificationSuccess = (state: User_types, {data}) => {
  return state.merge({
    savePreQualification: {
      ...state.savePreQualification,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const savePreQualificationFailure = (state: User_types) => {
  return state.merge({
    savePreQualification: {
      ...state.savePreQualification,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getPreQualificationRequest = (state: User_types, {payload}) => {
  return state.merge({
    getPreQualification: {
      ...state.getPreQualification,
      loading: true,
      payload: payload,
    },
  });
};

export const getPreQualificationSuccess = (state: User_types, {data}) => {
  return state.merge({
    getPreQualification: {
      ...state.getPreQualification,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getPreQualificationFailure = (state: User_types) => {
  return state.merge({
    getPreQualification: {
      ...state.getPreQualification,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getScoreRequest = (state: User_types, {payload}) => {
  return state.merge({
    getScore: {
      ...state.getScore,
      loading: true,
      payload: payload,
    },
  });
};

export const getScoreSuccess = (state: User_types, {data}) => {
  return state.merge({
    getScore: {
      ...state.getScore,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getScoreFailure = (state: User_types) => {
  return state.merge({
    getScore: {
      ...state.getScore,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.GET_EQUI_FAX_QUESTION_REQUEST]: getEquiFaxQuestionRequest,
  [Types.GET_EQUI_FAX_QUESTION_SUCCESS]: getEquiFaxQuestionSuccess,
  [Types.GET_EQUI_FAX_QUESTION_FAILURE]: getEquiFaxQuestionFailure,

  [Types.SAVE_PRE_QUALIFICATION_REQUEST]: savePreQualificationRequest,
  [Types.SAVE_PRE_QUALIFICATION_SUCCESS]: savePreQualificationSuccess,
  [Types.SAVE_PRE_QUALIFICATION_FAILURE]: savePreQualificationFailure,

  [Types.GET_PRE_QUALIFICATION_REQUEST]: getPreQualificationRequest,
  [Types.GET_PRE_QUALIFICATION_SUCCESS]: getPreQualificationSuccess,
  [Types.GET_PRE_QUALIFICATION_FAILURE]: getPreQualificationFailure,

  [Types.SAVE_EQUI_FAX_ANSWERS_REQUEST]: saveEquiFaxAnswersRequest,
  [Types.SAVE_EQUI_FAX_ANSWERS_SUCCESS]: saveEquiFaxAnswersSuccess,
  [Types.SAVE_EQUI_FAX_ANSWERS_FAILURE]: saveEquiFaxAnswersFailure,

  [Types.GET_SCORE_REQUEST]: getScoreRequest,
  [Types.GET_SCORE_SUCCESS]: getScoreSuccess,
  [Types.GET_SCORE_FAILURE]: getScoreFailure,

  [Types.SAVE_ADDRESS_DETAILS]: saveAddressDetails,
});
