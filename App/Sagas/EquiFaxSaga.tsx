import {call, put} from 'redux-saga/effects';
import {navigation} from '../Constants';
import {
  VehicleActions,
  CategoryActions,
  EquiFaxActions,
} from '../Constants/ActionNames';
import {ROUTE} from '../Navigation/RouteNames';
import {catchError} from '../Utilities';

function* getEquiFaxQuestionRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getEquiFaxQuestionRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      // navigation.navigate(ROUTE.QUESTIONAIRE, {data: payload});
      navigation.navigate(
        ROUTE?.EQUIFAXSTACK,

        {
          screen: ROUTE?.QUESTIONAIRE,
          params: {data: payload},
        }
      );
      yield put(EquiFaxActions.getEquiFaxQuestionSuccess(data?.result));
    } else {
      yield put(EquiFaxActions.getEquiFaxQuestionFailure());
    }
  } catch (err) {
    catchError();
    yield put(EquiFaxActions.getEquiFaxQuestionFailure());
  }
}
function* saveEquiFaxAnswersRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.saveEquiFaxAnswersRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      onSuccess();
      yield put(EquiFaxActions.saveEquiFaxAnswersSuccess(data?.result));
    } else {
      yield put(EquiFaxActions.saveEquiFaxAnswersFailure());
    }
  } catch (err) {
    catchError();
    yield put(EquiFaxActions.saveEquiFaxAnswersFailure());
  }
}

function* savePreQualificationRequest(api, action) {
  try {
    const {payload, onSuccess} = action;
    const response = yield call(api.savePreQualificationRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      onSuccess();
      yield put(EquiFaxActions.savePreQualificationSuccess(data?.result));
    } else {
      yield put(EquiFaxActions.savePreQualificationFailure());
    }
  } catch (err) {
    catchError();
    yield put(EquiFaxActions.savePreQualificationFailure());
  }
}

function* getPreQualificationRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getPreQualificationRequest, payload);

    const {data} = response;
    if (data?.isSuccess) {
      yield put(EquiFaxActions.getPreQualificationSuccess(data?.result));
    } else {
      yield put(EquiFaxActions.getPreQualificationFailure());
    }
  } catch (err) {
    catchError();
    yield put(EquiFaxActions.getPreQualificationFailure());
  }
}

function* getScoreRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getScoreRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(EquiFaxActions.getScoreSuccess(data?.result));
    } else {
      yield put(EquiFaxActions.getScoreFailure());
    }
  } catch (err) {
    catchError();
    yield put(EquiFaxActions.getScoreFailure());
  }
}

export {
  getEquiFaxQuestionRequest,
  saveEquiFaxAnswersRequest,
  savePreQualificationRequest,
  getPreQualificationRequest,
  getScoreRequest,
};
