import {call, fork, put} from 'redux-saga/effects';
import {FunnelActions} from '../Constants/ActionNames';
import {catchError, getFromAsyncStorage} from '../Utilities';
import API from '../Services/Api';
import {ASYNC_VAR} from '../Constants';
const api = API.create();

const getNotificationData = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    const response = await api.getNotificationData(payload, token);
    const {data} = response;
    return data?.result;
  } catch (err) {
    catchError();
  }
};

const sendNotification = async (payload) => {
  const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;
  try {
    return;
    let data = {};
    if (payload.fromUserId) {
      const response = await getNotificationData(payload);
      data = await api.sendNotification(response, token);
    } else {
      data = await api.sendNotification(payload, token);
    }
  } catch (err) {
    catchError();
  }
};
// function* sendNotification(payload) {

//   try {

//     const response = yield fork(getNotificationData, payload);
//
//     const { data } = response;

//     if (data?.isSuccess) {
//       yield put(FunnelActions.orderRequiredDetailSuccess(data?.result));
//     } else {
//       yield put(FunnelActions.orderRequiredDetailFailure());
//     }
//   } catch (err) {
//     catchError();
//     yield put(FunnelActions.orderRequiredDetailFailure());
//   }
// }

export {getNotificationData, sendNotification};
