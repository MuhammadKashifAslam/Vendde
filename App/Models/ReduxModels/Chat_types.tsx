import {ReduxValues} from '../ReduxValues';

interface IinitiateChat extends ReduxValues {
  channelName: any;
  token: any;
  vendealerData: any;
  vendealerChannelName: any;
  vendeAlerToken: any;
}

export interface Chat_types {
  unReadChatMessages: ReduxValues;
  chatClient: ReduxValues;
  initiateChat: IinitiateChat;
  chatMemberList: ReduxValues;
  addFirstMessageBitTrue: ReduxValues;
  pinChat: ReduxValues;
  chatSubscribe: ReduxValues;
  getVendealerChatUser: ReduxValues;
  merge: any;
}
