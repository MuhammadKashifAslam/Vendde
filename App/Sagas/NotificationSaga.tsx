import {call, put} from 'redux-saga/effects';
import {NotificationActions, UserActions} from '../Constants/ActionNames';

import {catchError, handleInterNetError} from '../Utilities';

function* getNotificationCountRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getNotificationCountRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(NotificationActions.getNotificationCountSuccess(data?.result));
    } else {
      yield put(NotificationActions.getNotificationCountFailure());
    }
  } catch (err) {
    catchError();
    yield put(NotificationActions.getNotificationCountFailure());
  }
}

function* getNotificationListRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getNotificationListRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(NotificationActions.getNotificationListSuccess(data?.result));
    } else {
      yield put(NotificationActions.getNotificationListFailure());
    }
  } catch (err) {
    catchError();
    yield put(NotificationActions.getNotificationListFailure());
  }
}

function* readSingleNotificationRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.readSingleNotificationRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        NotificationActions.readSingleNotificationSuccess(data?.result || [])
      );

      yield put(NotificationActions.getNotificationListRequest());
    }
  } catch (err) {
    catchError();
  }
}

function* readAllNotificationCountRequest(api, action) {
  try {
    const {payload} = action;
    yield call(api.readAllNotificationCountRequest, payload);
  } catch (err) {}
}

function* addUpdateFcmTokenRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addUpdateFcmTokenRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(NotificationActions.addUpdateFcmTokenSuccess(data?.result));
    } else {
      yield put(NotificationActions.addUpdateFcmTokenFailure());
    }
  } catch (err) {
    catchError();
    yield put(NotificationActions.addUpdateFcmTokenFailure());
  }
}

function* deleteFcmTokenOnLogoutRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.deleteFcmTokenOnLogoutRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        NotificationActions.deleteFcmTokenOnLogoutSuccess(data?.result)
      );
    } else {
      yield put(NotificationActions.deleteFcmTokenOnLogoutFailure());
    }
  } catch (err) {
    catchError();
    yield put(NotificationActions.deleteFcmTokenOnLogoutFailure());
  }
}

export {
  getNotificationCountRequest,
  getNotificationListRequest,
  readSingleNotificationRequest,
  readAllNotificationCountRequest,
  deleteFcmTokenOnLogoutRequest,
  addUpdateFcmTokenRequest,
};
