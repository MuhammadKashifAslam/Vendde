import {call, put} from 'redux-saga/effects';
import {Toast_Types} from '../Constants';
import LifeStyleQuizAction from '../Redux/LifeStyleQuizRedux';
import Api from '../Services/Api';
import {catchError, handleInterNetError} from '../Utilities';

const api = Api.create();

function* QuizLookingForSellRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getQuizForSellRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(LifeStyleQuizAction.QuizLookingForSellSuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(LifeStyleQuizAction.QuizLookingForSellFailure());
    }
  } catch (err) {
    yield put(LifeStyleQuizAction.QuizLookingForSellFailure());
  }
}

function* setQuizForSellRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.setQuizForSellRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      catchError(
        'Congratulations you have successfully submitted your lifestyle quiz.',
        Toast_Types.success
      );
      yield put(LifeStyleQuizAction.setQuizForSellSuccess(data?.result));
    } else {
      handleInterNetError(response);
      yield put(LifeStyleQuizAction.setQuizForSellFailure());
    }
  } catch (err) {
    catchError();
    yield put(LifeStyleQuizAction.setQuizForSellFailure());
  }
}

function* getQuizTypeStatusRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getQuizTypeStatusRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(LifeStyleQuizAction.getQuizTypeStatusSuccess(data?.result));
    } else {
      yield put(LifeStyleQuizAction.getQuizTypeStatusFailure());
    }
  } catch (err) {
    catchError();
    yield put(LifeStyleQuizAction.getQuizTypeStatusFailure());
  }
}

export {
  QuizLookingForSellRequest,
  setQuizForSellRequest,
  getQuizTypeStatusRequest,
};
