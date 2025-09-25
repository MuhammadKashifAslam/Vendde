import {call, put} from 'redux-saga/effects';
import {ChatActions} from '../Constants/ActionNames';
import {catchError} from '../Utilities';

function* chatSubscribeRequested(api, action) {
  try {
    const {payload, setisSubscribed} = action;

    const response = yield call(api.chatSubscribeRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(ChatActions.chatSubscribeSuccess(data?.result));
      yield put(ChatActions.chatMemberListRequest(payload?.userId));
      if (setisSubscribed) {
        setisSubscribed();
      }
    } else {
      yield put(ChatActions.chatSubscribeFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.chatSubscribeFailure());
  }
}

function* initiateChatRequest(api, action) {
  try {
    // const chatClient=null;
    const {payload, onSuccess, onFailure} = action;
    const response = yield call(api.initiateChatRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {

      // }
      yield put(
        ChatActions.initiateChatSuccess(
          data?.result,
          payload?.param ? true : false
        )
      );

      onSuccess ? onSuccess(data?.result?.token) : null;

      // if(item){      navigation.navigate(ROUTE.CHATROOM, {item: item});

      //}
      return data;
    } else {
      onFailure ? onFailure() : null;
      yield put(ChatActions.initiateChatFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.initiateChatFailure());
  }
}

function* chatMemberListRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.chatMemberListRequest, payload);
    const {data} = response;

    if (data?.isSuccess) {
      yield put(ChatActions.chatMemberListSuccess(data?.result));
    } else {
      yield put(ChatActions.chatMemberListFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.chatMemberListFailure());
  }
}

function* addFirstMessageBitTrueRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.addFirstMessageBitTrueRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(ChatActions.addFirstMessageBitTrueSuccess(data?.result));
    } else {
      yield put(ChatActions.addFirstMessageBitTrueFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.addFirstMessageBitTrueFailure());
  }
}

function* pinChatRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.pinChatRequest, payload);

    const {data} = response;

    if (data?.isSuccess) {
      // yield put(ChatActions.chatMemberListRequest(userId));
      yield put(ChatActions.pinChatSuccess(data?.result));
    } else {
      yield put(ChatActions.pinChatFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.pinChatFailure());
  }
}

function* getVendealerChatUserRequest(api, action) {
  try {
    const {payload} = action;
    const response = yield call(api.getVendealerChatUserRequest, payload);
    const {data} = response;
    if (data?.isSuccess) {
      yield put(ChatActions.getVendealerChatUserSuccess(data?.result));
    } else {
      yield put(ChatActions.getVendealerChatUserFailure());
    }
  } catch (err) {
    catchError();
    yield put(ChatActions.getVendealerChatUserFailure());
  }
}

export {
  initiateChatRequest,
  chatMemberListRequest,
  addFirstMessageBitTrueRequest,
  pinChatRequest,
  chatSubscribeRequested,
  getVendealerChatUserRequest,
};
