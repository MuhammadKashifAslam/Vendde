import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {VenddeUniversity_types as VenddeUniversityInterface} from '../Models/ReduxModels/VenddeUniversity_types';
/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  getAllModuleRequest: ['payload'],
  getAllModuleSuccess: ['data'],
  getAllModuleFailure: null,

  getAllClassesByModuleIdRequest: ['payload'],
  getAllClassesByModuleIdSuccess: ['data'],
  getAllClassesByModuleIdFailure: null,

  getAllLessonByClassIdRequest: ['payload'],
  getAllLessonByClassIdSuccess: ['data'],
  getAllLessonByClassIdFailure: null,

  getNextLessonRequest: ['payload', 'userId'],
  getNextLessonSuccess: ['data'],
  getNextLessonFailure: null,

  getPreviousLessonRequest: ['payload', 'userId'],
  getPreviousLessonSuccess: ['data'],
  getPreviousLessonFailure: null,
  resetGetAllData: null,

  getLessonQuizRequest: ['payload', 'from'],
  getLessonQuizSuccess: ['data'],
  getLessonQuizFailure: null,

  setLessonQuizRequest: ['payload', 'moduleId'],
  setLessonQuizSuccess: ['data'],
  setLessonQuizFailure: null,

  addUpdateUserLessonRequest: ['payload'],
  addUpdateUserLessonSuccess: ['data'],
  addUpdateUserLessonFailure: null,
});

export const VenddeUniversity = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getAllModule: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getAllClassesByModuleId: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getAllLessonByClassId: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getNextLesson: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getPreviousLesson: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getLessonQuiz: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  setLessonQuiz: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addUpdateUserLesson: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const FunnelSelectors = {
  getAllModule: (state: VenddeUniversityInterface) => state.getAllModule,
  getAllClassesByModuleId: (state: VenddeUniversityInterface) =>
    state.getAllClassesByModuleId,
  getAllLessonByClassId: (state: VenddeUniversityInterface) =>
    state.getAllLessonByClassId,
  getNextLesson: (state: VenddeUniversityInterface) => state.getNextLesson,
  getPreviousLesson: (state: VenddeUniversityInterface) =>
    state.getPreviousLesson,
  getLessonQuiz: (state: VenddeUniversityInterface) => state.getLessonQuiz,
  setLessonQuiz: (state: VenddeUniversityInterface) => state.setLessonQuiz,
  addUpdateUserLesson: (state: VenddeUniversityInterface) =>
    state.addUpdateUserLesson,
};

/* ------------- Reducers ------------- */

export const getAllModuleRequest = (
  state: VenddeUniversityInterface,
  {payload}
) => {
  return state.merge({
    getAllModule: {
      ...state.getAllModule,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllModuleSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getAllModule: {
      ...state.getAllModule,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllModuleFailure = (state: VenddeUniversityInterface) => {
  return state.merge({
    getAllModule: {
      ...state.getAllModule,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getAllClassesByModuleIdRequest = (
  state: VenddeUniversityInterface,
  {payload}
) => {
  return state.merge({
    getAllClassesByModuleId: {
      ...state.getAllClassesByModuleId,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllClassesByModuleIdSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getAllClassesByModuleId: {
      ...state.getAllClassesByModuleId,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllClassesByModuleIdFailure = (
  state: VenddeUniversityInterface
) => {
  return state.merge({
    getAllClassesByModuleId: {
      ...state.getAllClassesByModuleId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const resetGetAllData = (state: VenddeUniversityInterface) => {
  return state.merge({
    getNextLesson: INITIAL_STATE.getNextLesson,
    getPreviousLesson: INITIAL_STATE.getPreviousLesson,
    getLessonQuiz: INITIAL_STATE.getLessonQuiz,
  });
};

export const getAllLessonByClassIdRequest = (
  state: VenddeUniversityInterface,
  {payload}
) => {
  return state.merge({
    getAllLessonByClassId: {
      ...state.getAllLessonByClassId,
      loading: true,
      payload: payload,
    },
  });
};

export const getAllLessonByClassIdSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getAllLessonByClassId: {
      ...state.getAllLessonByClassId,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAllLessonByClassIdFailure = (
  state: VenddeUniversityInterface
) => {
  return state.merge({
    getAllLessonByClassId: {
      ...state.getAllLessonByClassId,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getNextLessonRequest = (
  state: VenddeUniversityInterface,
  {payload, userId}
) => {
  return state.merge({
    getNextLesson: {
      ...state.getNextLesson,
      loading: true,
      payload: payload,
    },
  });
};

export const getNextLessonSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getNextLesson: {
      ...state.getNextLesson,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getNextLessonFailure = (state: VenddeUniversityInterface) => {
  return state.merge({
    getNextLesson: {
      ...state.getNextLesson,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getPreviousLessonRequest = (
  state: VenddeUniversityInterface,
  {payload, userId}
) => {
  return state.merge({
    getPreviousLesson: {
      ...state.getPreviousLesson,
      loading: true,
      payload: payload,
    },
  });
};

export const getPreviousLessonSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getPreviousLesson: {
      ...state.getPreviousLesson,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getPreviousLessonFailure = (state: VenddeUniversityInterface) => {
  return state.merge({
    getPreviousLesson: {
      ...state.getPreviousLesson,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getLessonQuizRequest = (
  state: VenddeUniversityInterface,
  {payload, from}
) => {
  return state.merge({
    getLessonQuiz: {
      ...state.getLessonQuiz,
      loading: true,
      payload: payload,
    },
  });
};

export const getLessonQuizSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    getLessonQuiz: {
      ...state.getLessonQuiz,
      loading: false,
      data: data ? data : [],
      error: null,
    },
  });
};

export const getLessonQuizFailure = (state: VenddeUniversityInterface) => {
  return state.merge({
    getLessonQuiz: {
      ...state.getLessonQuiz,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setLessonQuizRequest = (
  state: VenddeUniversityInterface,
  {payload, moduleId}
) => {
  return state.merge({
    setLessonQuiz: {
      ...state.setLessonQuiz,
      loading: true,
      payload: payload,
    },
  });
};

export const setLessonQuizSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    setLessonQuiz: {
      ...state.setLessonQuiz,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const setLessonQuizFailure = (state: VenddeUniversityInterface) => {
  return state.merge({
    setLessonQuiz: {
      ...state.setLessonQuiz,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addUpdateUserLessonRequest = (
  state: VenddeUniversityInterface,
  {payload}
) => {
  return state.merge({
    addUpdateUserLesson: {
      ...state.addUpdateUserLesson,
      loading: true,
      payload: payload,
    },
  });
};

export const addUpdateUserLessonSuccess = (
  state: VenddeUniversityInterface,
  {data}
) => {
  return state.merge({
    addUpdateUserLesson: {
      ...state.addUpdateUserLesson,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addUpdateUserLessonFailure = (
  state: VenddeUniversityInterface
) => {
  return state.merge({
    addUpdateUserLesson: {
      ...state.addUpdateUserLesson,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.GET_ALL_MODULE_REQUEST]: getAllModuleRequest,
  [Types.GET_ALL_MODULE_SUCCESS]: getAllModuleSuccess,
  [Types.GET_ALL_MODULE_FAILURE]: getAllModuleFailure,

  [Types.GET_ALL_CLASSES_BY_MODULE_ID_REQUEST]: getAllClassesByModuleIdRequest,
  [Types.GET_ALL_CLASSES_BY_MODULE_ID_SUCCESS]: getAllClassesByModuleIdSuccess,
  [Types.GET_ALL_CLASSES_BY_MODULE_ID_FAILURE]: getAllClassesByModuleIdFailure,

  [Types.GET_ALL_LESSON_BY_CLASS_ID_REQUEST]: getAllLessonByClassIdRequest,
  [Types.GET_ALL_LESSON_BY_CLASS_ID_SUCCESS]: getAllLessonByClassIdSuccess,
  [Types.GET_ALL_LESSON_BY_CLASS_ID_FAILURE]: getAllLessonByClassIdFailure,

  [Types.GET_NEXT_LESSON_REQUEST]: getNextLessonRequest,
  [Types.GET_NEXT_LESSON_SUCCESS]: getNextLessonSuccess,
  [Types.GET_NEXT_LESSON_FAILURE]: getNextLessonFailure,

  [Types.GET_PREVIOUS_LESSON_REQUEST]: getPreviousLessonRequest,
  [Types.GET_PREVIOUS_LESSON_SUCCESS]: getPreviousLessonSuccess,
  [Types.GET_PREVIOUS_LESSON_FAILURE]: getPreviousLessonFailure,

  [Types.RESET_GET_ALL_DATA]: resetGetAllData,

  [Types.GET_LESSON_QUIZ_REQUEST]: getLessonQuizRequest,
  [Types.GET_LESSON_QUIZ_SUCCESS]: getLessonQuizSuccess,
  [Types.GET_LESSON_QUIZ_FAILURE]: getLessonQuizFailure,

  [Types.SET_LESSON_QUIZ_REQUEST]: setLessonQuizRequest,
  [Types.SET_LESSON_QUIZ_SUCCESS]: setLessonQuizSuccess,
  [Types.SET_LESSON_QUIZ_FAILURE]: setLessonQuizFailure,

  [Types.ADD_UPDATE_USER_LESSON_REQUEST]: addUpdateUserLessonRequest,
  [Types.ADD_UPDATE_USER_LESSON_SUCCESS]: addUpdateUserLessonSuccess,
  [Types.ADD_UPDATE_USER_LESSON_FAILURE]: addUpdateUserLessonFailure,
});
