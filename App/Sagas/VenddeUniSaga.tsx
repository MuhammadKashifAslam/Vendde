import {call, put} from 'redux-saga/effects';
import {navigation} from '../Constants';
import {ROUTE} from '../Navigation/RouteNames';
import VenddeUniAction from '../Redux/VenddeUniversity';

import {catchError} from '../Utilities';
function* getAllModuleRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAllModuleRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VenddeUniAction.getAllModuleSuccess(data?.result));
    } else {
      yield put(VenddeUniAction.getAllModuleFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getAllModuleFailure());
  }
}

function* getAllClassesByModuleIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAllClassesByModuleIdRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      data.result.map((item, index) => {
        if (item?.vuLessons) {
          item.data = item?.vuLessons;
          delete item?.vuLessons;
        }
        return item;
      });
      yield put(VenddeUniAction.getAllClassesByModuleIdSuccess(data?.result));
    } else {
      yield put(VenddeUniAction.getAllClassesByModuleIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getAllClassesByModuleIdFailure());
  }
}

function* getAllLessonByClassIdRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getAllLessonByClassIdRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(VenddeUniAction.getAllLessonByClassIdSuccess(data?.result));
    } else {
      yield put(VenddeUniAction.getAllLessonByClassIdFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getAllLessonByClassIdFailure());
  }
}

function* getNextLessonRequest(api, action) {
  try {
    const {payload, userId} = action;
    const response = yield call(api.getNextLessonRequest, payload);
    const data2 = response.data;

    if (data2?.isSuccess) {
      const response = yield call(api.getPreviousLessonRequest, payload);
      const data1 = response?.data;

      if (data1?.isSuccess) {
        const response = yield call(api.getLessonQuizRequest, payload);
        const data3 = response.data;

        if (data3?.isSuccess) {
          let data = {
            UserId: userId,
            LessonId: payload,
          };
          const response = yield call(api.addUpdateUserLessonRequest, data);
          const data4 = response.data;
          if (data4?.isSuccess) {
            yield put(VenddeUniAction.getPreviousLessonSuccess(data1?.result));
            yield put(
              VenddeUniAction.addUpdateUserLessonSuccess(data4?.result)
            );
            yield put(VenddeUniAction.getLessonQuizSuccess(data3?.result));
            yield put(VenddeUniAction.getNextLessonSuccess(data2?.result));
          } else {
            yield put(VenddeUniAction.addUpdateUserLessonFailure());
          }
        } else {
          yield put(VenddeUniAction.getLessonQuizFailure());
        }
      } else {
        yield put(VenddeUniAction.getPreviousLessonFailure());
      }
    } else {
      yield put(VenddeUniAction.getNextLessonFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getNextLessonFailure());
  }
}

function* getPreviousLessonRequest(api, action) {
  try {
    const {payload, userId} = action;
    const response = yield call(api.getPreviousLessonRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      let data = {
        UserId: userId,
        LessonId: payload,
      };
      const response = yield call(api.addUpdateUserLessonRequest, data);
      const data2 = response.data;
      if (data2?.isSuccess) {
        const response = yield call(api.getNextLessonRequest, payload);
        const data3 = response.data;
        if (data3?.isSuccess) {
          yield put(VenddeUniAction.getNextLessonSuccess(data3?.result));
          yield put(VenddeUniAction.addUpdateUserLessonSuccess(data2?.result));
          yield put(VenddeUniAction.getPreviousLessonSuccess(data?.result));
        } else {
          yield put(VenddeUniAction.getNextLessonFailure());
        }
      } else {
        yield put(VenddeUniAction.addUpdateUserLessonFailure());
      }
    } else {
      yield put(VenddeUniAction.getPreviousLessonFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getPreviousLessonFailure());
  }
}

function* getLessonQuizRequest(api, action) {
  try {
    const {payload, from} = action;
    const response = yield call(api.getLessonQuizRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      if (from) {
        const response = yield call(api.getNextLessonRequest, payload);
        const data3 = response.data;
        if (data3?.isSuccess) {
          const response = yield call(api.getPreviousLessonRequest, payload);
          const data4 = response.data;
          if (data4?.isSuccess) {
            yield put(VenddeUniAction.getPreviousLessonSuccess(data4?.result));
            yield put(VenddeUniAction.getNextLessonSuccess(data3?.result));
            yield put(VenddeUniAction.getLessonQuizSuccess(data?.result));
          } else {
            yield put(VenddeUniAction.getPreviousLessonFailure());
          }
        } else {
          yield put(VenddeUniAction.getNextLessonFailure());
        }
      } else {
        yield put(VenddeUniAction.getLessonQuizSuccess(data?.result));
      }
    } else {
      yield put(VenddeUniAction.getLessonQuizFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.getLessonQuizFailure());
  }
}

function* setLessonQuizRequest(api, action) {
  try {
    const {payload, moduleId} = action;

    const response = yield call(api.setLessonRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      const response = yield call(api.getAllClassesByModuleIdRequest, moduleId);
      const data2 = response.data;

      if (data2.isSuccess) {
        data2.result.map((item, index) => {
          if (item?.vuLessons) {
            item.data = item?.vuLessons;
            delete item?.vuLessons;
          }
          return item;
        });

        const response = yield call(api.getAllModuleRequest);
        const data3 = response.data;

        yield put(
          VenddeUniAction.getAllClassesByModuleIdSuccess(data2?.result)
        );
        yield put(VenddeUniAction.setLessonQuizSuccess(data?.result));
        if (data3.isSuccess) {
          yield put(VenddeUniAction.getAllModuleSuccess(data3?.result));

          navigation?.navigate(ROUTE?.MuverClassesAndLesson);
        } else {
          yield put(VenddeUniAction.getAllModuleFailure());
        }
      } else {
        yield put(VenddeUniAction.getAllClassesByModuleIdFailure());
      }
    } else {
      yield put(VenddeUniAction.setLessonQuizFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.setLessonQuizFailure());
  }
}

function* addUpdateUserLessonRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addUpdateUserLessonRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(VenddeUniAction.addUpdateUserLessonSuccess(data?.result));
    } else {
      yield put(VenddeUniAction.addUpdateUserLessonFailure());
    }
  } catch (err) {
    catchError();
    yield put(VenddeUniAction.addUpdateUserLessonFailure());
  }
}

export {
  getAllModuleRequest,
  getAllClassesByModuleIdRequest,
  getAllLessonByClassIdRequest,
  getNextLessonRequest,
  getPreviousLessonRequest,
  getLessonQuizRequest,
  setLessonQuizRequest,
  addUpdateUserLessonRequest,
};
