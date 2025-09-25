import {call, put} from 'redux-saga/effects';
import {ProtectionPlanActions} from '../Constants/ActionNames';
import {catchError} from '../Utilities';

function* getProtectionPlanForBOSRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getProtectionPlanForBOSRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(
        ProtectionPlanActions.getProtectionPlanForBOSSuccess(data?.result)
      );
    } else {
      yield put(ProtectionPlanActions.getProtectionPlanForBOSFailure());
    }
  } catch (err) {
    catchError();
    yield put(ProtectionPlanActions.getProtectionPlanForBOSFailure());
  }
}
function* getProtectionPlansRequest(api, action) {
  try {
    const {payload} = action;
    if (payload.length === 0) {
      return;
    }

    const response = yield call(api.getProtectionPlansRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(ProtectionPlanActions.getProtectionPlansSuccess(data?.result));
    } else {
      yield put(ProtectionPlanActions.getProtectionPlansFailure());
    }
  } catch (err) {
    catchError();
    yield put(ProtectionPlanActions.getProtectionPlansFailure());
  }
}

function* setProtectionPlanRequest(api, action) {
  try {
    const {payload, items, onSuccess} = action;
    if (Object.keys(items).length <= 0) {
      const response = yield call(api.setProtectionPlanRequest, payload);
      const {data} = response;

      let getPayload = {
        garageId: payload.garageId,
        OrderFunnelId: payload.orderFunnelId,
      };

      if (data?.isSuccess) {
        yield put(ProtectionPlanActions.getProtectionPlansRequest(getPayload));
        yield put(ProtectionPlanActions.setProtectionPlanSuccess(data?.result));
        onSuccess?.();
      } else {
        yield put(ProtectionPlanActions.setProtectionPlanFailure());
      }
    }
  } catch (err) {
    catchError();
    yield put(ProtectionPlanActions.setProtectionPlanFailure());
  }
}
export {
  getProtectionPlansRequest,
  setProtectionPlanRequest,
  getProtectionPlanForBOSRequest,
};
