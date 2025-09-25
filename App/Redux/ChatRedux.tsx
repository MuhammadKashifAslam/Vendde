import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {FunnelActions} from '../Constants/ActionNames';
import {Chat_types} from '../Models/ReduxModels/Chat_types';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  resetMessagesCount: null,

  unReadChatMessagesRequest: ['payload', 'index'],

  saveChatClient: ['payload'],

  resetChatRedux: null,
  initiateChatRequest: ['payload', 'item', 'onSuccess', 'onFailure'],
  initiateChatSuccess: ['data', 'muverData'],
  stopInitiateChatLoading: null,
  initiateChatFailure: null,

  chatSubscribeRequest: ['payload', 'setisSubscribed'],
  chatSubscribeSuccess: ['data'],
  chatSubscribeFailure: null,

  chatMemberListRequest: ['payload', 'noLoader'],
  chatMemberListSuccess: ['data'],
  chatMemberListFailure: null,

  addFirstMessageBitTrueRequest: ['payload'],
  addFirstMessageBitTrueSuccess: ['data'],
  addFirstMessageBitTrueFailure: null,
  pinChatRequest: ['payload', 'userId'],
  pinChatSuccess: ['data'],
  pinChatFailure: null,

  getVendealerChatUserRequest: ['payload'],
  getVendealerChatUserSuccess: ['data'],
  getVendealerChatUserFailure: null,
});

export const ChatTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  unReadChatMessages: {
    data: 0,
  },

  chatClient: {
    payload: null,
  },

  chatSubscribe: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  initiateChat: {
    data: null,
    channelName: null,
    token: null,
    vendealerData: null,
    vendealerChannelName: null,
    vendeAlerToken: null,
    error: null,
    payload: null,
    loading: false,
  },

  chatMemberList: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  addFirstMessageBitTrue: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  pinChat: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getVendealerChatUser: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const ChatSelectors = {
  unReadChatMessages: (state: Chat_types) => state.unReadChatMessages,
  chatClient: (state: Chat_types) => state.chatClient,
  initiateChat: (state: Chat_types) => state.initiateChat,
  chatMemberList: (state: Chat_types) => state.chatMemberList,
  addFirstMessageBitTrue: (state: Chat_types) => state.addFirstMessageBitTrue,
  pinChat: (state: Chat_types) => state.pinChat,
  chatSubscribe: (state: Chat_types) => state.chatSubscribe,
  getVendealerChatUser: (state: Chat_types) => state.getVendealerChatUser,
};

/* ------------- Reducers ------------- */

export const resetMessagesCount = (state: Chat_types) => {
  return state.merge({
    unReadChatMessages: INITIAL_STATE.unReadChatMessages,
  });
};

export const resetChatRedux = (state: Chat_types) => {
  return state.merge({
    // chatClient: INITIAL_STATE.chatClient,
    initiateChat: INITIAL_STATE.initiateChat,
    chatMemberList: INITIAL_STATE.chatMemberList,
    addFirstMessageBitTrue: INITIAL_STATE.addFirstMessageBitTrue,
    pinChat: INITIAL_STATE.pinChat,
  });
};

export const unReadChatMessagesRequest = (
  state: Chat_types,
  {payload, index}
) => {
  return state.merge({
    unReadChatMessages: {
      data:
        index <= 1
          ? payload
          : payload === 0 && state.unReadChatMessages.data === 0
          ? payload
          : state.unReadChatMessages.data + payload,
    },
  });
};

export const chatSubscribeRequest = (state: Chat_types, {payload}) => {
  return state.merge({
    chatSubscribe: {
      ...state.chatSubscribe,
      loading: true,
      payload: payload,
    },
  });
};

export const chatSubscribeSuccess = (state: Chat_types, {data}) => {
  return state.merge({
    chatSubscribe: {
      ...state.chatSubscribe,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const chatSubscribeFailure = (state: Chat_types) => {
  return state.merge({
    chatSubscribe: {
      ...state.chatSubscribe,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const saveChatClient = (state: Chat_types, {payload}) => {
  return state.merge({
    chatClient: {
      payload: {...payload},
    },
  });
};
// request the data from an api
export const initiateChatRequest = (state: Chat_types, {payload}) => {
  return state.merge({
    initiateChat: {
      ...state.initiateChat,
      loading: true,
      payload: payload,
    },
  });
};

export const initiateChatSuccess = (state: Chat_types, {data, muverData}) => {
  let token =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImN0eSI6InR3aWxpby1mcGE7dj0xIn0.eyJpc3MiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0IiwiZXhwIjoxNjU1MzkwMDgwLCJqdGkiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0LTE2NTUzODY0ODAiLCJzdWIiOiJBQzQ0ZDNlNjVjNmZiYjEzNTU0NDVlNWRlOGY3ZWZlZjg0IiwiZ3JhbnRzIjp7ImlkZW50aXR5IjoibWVtYmVyMUBnbWFpbC5jb20iLCJ2aWRlbyI6e30sImNoYXQiOnsic2VydmljZV9zaWQiOiJJUzg1YmIyMzZjNjIwNzRkNjI5MmU0MzljMzU3NWE0NjcyIn0sImRhdGFfc3luYyI6eyJzZXJ2aWNlX3NpZCI6ImRlZmF1bHQifX19.W9d4r5WQy7sHEU272JT-9gmJw5-ItXoK6sdKEqcWHj4';

  return state.merge({
    initiateChat: {
      ...state.initiateChat,
      channelName: data?.identity,
      token: data?.token,
      data: data,

      // channelName: muverData ? state.initiateChat?.channelName : data?.identity,
      // token: muverData ? state.initiateChat?.token : data?.token,
      // data: muverData ? state.initiateChat?.data : data,
      // vendealerData: muverData ? data : state.initiateChat?.vendealerData,
      // vendealerChannelName: muverData
      //   ? data?.identity
      //   : state.initiateChat?.vendealerData,
      // vendealerToken: muverData
      //   ? data?.token
      //   : state.initiateChat?.vendealerData,
      error: null,
    },
  });
};
export const stopInitiateChatLoading = (state: Chat_types) => {
  return state.merge({
    initiateChat: {
      ...state.initiateChat,
      loading: false,
    },
  });
};
export const initiateChatFailure = (state: Chat_types) => {
  return state.merge({
    initiateChat: {
      ...state.initiateChat,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const chatMemberListRequest = (
  state: Chat_types,
  {payload, noLoader}
) => {
  return state.merge({
    chatMemberList: {
      ...state.chatMemberList,
      loading: noLoader ? false : true,
      payload: payload,
    },
  });
};

export const chatMemberListSuccess = (state: Chat_types, {data}) => {
  return state.merge({
    chatMemberList: {
      ...state.chatMemberList,
      data: data,
      loading: false,
      error: null,
    },
  });
};

export const chatMemberListFailure = (state: Chat_types) => {
  return state.merge({
    chatMemberList: {
      ...state.chatMemberList,
      loading: false,
      payload: null,
      data: null,
      error: true,
    },
  });
};

export const addFirstMessageBitTrueRequest = (state: Chat_types, {payload}) => {
  return state.merge({
    addFirstMessageBitTrue: {
      ...state.addFirstMessageBitTrue,
      loading: true,
      payload: payload,
    },
  });
};

export const addFirstMessageBitTrueSuccess = (state: Chat_types, {data}) => {
  return state.merge({
    addFirstMessageBitTrue: {
      ...state.addFirstMessageBitTrue,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addFirstMessageBitTrueFailure = (state: Chat_types) => {
  return state.merge({
    addFirstMessageBitTrue: {
      ...state.addFirstMessageBitTrue,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const pinChatRequest = (state: Chat_types, {payload}) => {
  return state.merge({
    pinChat: {
      ...state.pinChat,
      loading: true,
      payload: payload,
    },
  });
};

export const pinChatSuccess = (state: Chat_types, {data}) => {
  return state.merge({
    pinChat: {
      ...state.pinChat,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const pinChatFailure = (state: Chat_types) => {
  return state.merge({
    pinChat: {
      ...state.pinChat,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getVendealerChatUserRequest = (state: Chat_types, {payload}) => {
  return state.merge({
    getVendealerChatUser: {
      ...state.getVendealerChatUser,
      loading: true,
      payload: payload,
    },
  });
};

export const getVendealerChatUserSuccess = (state: Chat_types, {data}) => {
  return state.merge({
    getVendealerChatUser: {
      ...state.getVendealerChatUser,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getVendealerChatUserFailure = (state: Chat_types) => {
  return state.merge({
    getVendealerChatUser: {
      ...state.getVendealerChatUser,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.SAVE_CHAT_CLIENT]: saveChatClient,
  [Types.UN_READ_CHAT_MESSAGES_REQUEST]: unReadChatMessagesRequest,
  [Types.RESET_MESSAGES_COUNT]: resetMessagesCount,

  [Types.RESET_CHAT_REDUX]: resetChatRedux,
  [Types.PIN_CHAT_REQUEST]: pinChatRequest,
  [Types.PIN_CHAT_SUCCESS]: pinChatSuccess,
  [Types.PIN_CHAT_FAILURE]: pinChatFailure,

  [Types.INITIATE_CHAT_REQUEST]: initiateChatRequest,
  [Types.INITIATE_CHAT_SUCCESS]: initiateChatSuccess,
  [Types.STOP_INITIATE_CHAT_LOADING]: stopInitiateChatLoading,
  [Types.INITIATE_CHAT_FAILURE]: initiateChatFailure,

  [Types.CHAT_MEMBER_LIST_REQUEST]: chatMemberListRequest,
  [Types.CHAT_MEMBER_LIST_SUCCESS]: chatMemberListSuccess,
  [Types.CHAT_MEMBER_LIST_FAILURE]: chatMemberListFailure,

  [Types.ADD_FIRST_MESSAGE_BIT_TRUE_REQUEST]: addFirstMessageBitTrueRequest,
  [Types.ADD_FIRST_MESSAGE_BIT_TRUE_SUCCESS]: addFirstMessageBitTrueSuccess,
  [Types.ADD_FIRST_MESSAGE_BIT_TRUE_FAILURE]: addFirstMessageBitTrueFailure,

  [Types.CHAT_SUBSCRIBE_REQUEST]: chatSubscribeRequest,
  [Types.CHAT_SUBSCRIBE_SUCCESS]: chatSubscribeSuccess,
  [Types.CHAT_SUBSCRIBE_FAILURE]: chatSubscribeFailure,

  [Types.GET_VENDEALER_CHAT_USER_REQUEST]: getVendealerChatUserRequest,
  [Types.GET_VENDEALER_CHAT_USER_SUCCESS]: getVendealerChatUserSuccess,
  [Types.GET_VENDEALER_CHAT_USER_FAILURE]: getVendealerChatUserFailure,
});
