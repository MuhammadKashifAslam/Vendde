import {Client} from '@twilio/conversations';
import {useContext} from 'react';
import {Alert} from 'react-native';
import {Toast_Types} from '../../Constants';
import {ChatContext} from '../../Context';
import {catchError, getChatToken} from '../../Utilities';

export class TwilioService {
  static serviceInstance: TwilioService;
  static channelName: string | null;
  static venddealerChannelName: string | null;
  // static GarageVehicleContext = useContext(ChatContext);

  static chatClient: Client | null;

  static venddealerChatChannel: {
    advanceLastReadMessageIndex: (arg0: any) => void;
    getMessages: (arg0: number) => Promise<any>;
    on: (
      arg0: string,
      arg1: {
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
      }
    ) => void;
    getParticipantsCount: () => any;
    add: (arg0: any) => any;
    sendMessage: (
      arg0: string | FormData,
      arg1: {authorImg: any}
    ) => Promise<any>;
  } | null;
  static chatChannel: {
    advanceLastReadMessageIndex: (arg0: any) => void;
    getMessages: (arg0: number) => Promise<any>;
    on: (
      arg0: string,
      arg1: {
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
        (member: any): void;
        (member: any): void;
        (message: any): void;
      }
    ) => void;
    getParticipantsCount: () => any;
    add: (arg0: any) => any;
    sendMessage: (
      arg0: string | FormData,
      arg1: {authorImg: any}
    ) => Promise<any>;
  } | null;
  static twilioGlobalToken: any;
  constructor() {}
  static getChat() {}

  async getChatClient(twilioToken: string) {
    let token =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImN0eSI6InR3aWxpby1mcGE7dj0xIn0.eyJpc3MiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0IiwiZXhwIjoxNjU1MzkwMDgwLCJqdGkiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0LTE2NTUzODY0ODAiLCJzdWIiOiJBQzQ0ZDNlNjVjNmZiYjEzNTU0NDVlNWRlOGY3ZWZlZjg0IiwiZ3JhbnRzIjp7ImlkZW50aXR5IjoibWVtYmVyMUBnbWFpbC5jb20iLCJ2aWRlbyI6e30sImNoYXQiOnsic2VydmljZV9zaWQiOiJJUzg1YmIyMzZjNjIwNzRkNjI5MmU0MzljMzU3NWE0NjcyIn0sImRhdGFfc3luYyI6eyJzZXJ2aWNlX3NpZCI6ImRlZmF1bHQifX19.W9d4r5WQy7sHEU272JT-9gmJw5-ItXoK6sdKEqcWHj4';
    let res = await getChatToken();
    twilioToken = res?.result?.token;
    if (!TwilioService.chatClient && !twilioToken) {
      if (!twilioToken) {
        console.log('Twilio token is null or undefined');
      } else if (TwilioService.chatClient) {
        console.log('Chat client  is null or undefined');
      }
      // throw new Error('Twilio token is null or undefined');
    }
    if (!TwilioService.chatClient && twilioToken) {
      TwilioService.twilioGlobalToken = twilioToken;
      // return Client.create(twilioToken).then((client) => {
      //   TwilioService.chatClient = client;

      //   TwilioService.chatClient.on('tokenAboutToExpire', getChatToken);

      //   TwilioService.chatClient.on('tokenExpired', getChatToken);
      //   return TwilioService.chatClient;
      // });
      const client = new Client(twilioToken);

      // Before you use the client, subscribe to the `'initialized'` event.
      client.on('initialized', () => {
        // Use the client.
        TwilioService.chatClient = client;
        TwilioService.chatClient.on('tokenAboutToExpire', getChatToken);
        TwilioService.chatClient.on('tokenExpired', getChatToken);
        return TwilioService.chatClient;
      });

      // To catch client initialization errors, subscribe to the `'initFailed'` event.
      client.on('initFailed', ({error}) => {
        // Handle the error.
      });
    }
    return Promise.resolve().then(() => TwilioService.chatClient);
  }

  async getVenddealerChannel(venddealerChannelName: any, chatWithMember: any) {
    TwilioService.venddealerChannelName = venddealerChannelName;

    if (TwilioService.chatClient) {
      return TwilioService.chatClient
        .getConversationByUniqueName(venddealerChannelName)
        .then((VenddealerChannel: any) => {
          console.log('VenddealerChannel');
          console.log(VenddealerChannel);
          // joinedChannel =
          //   VenddealerChannel.status !== 'joined' ? VenddealerChannel.join() : VenddealerChannel;
          // console.log(TwilioService.getInstance().joinVenddealerChannel(VenddealerChannel));
          // joinedChannel.add(chatWithMember);
          // return TwilioService.venddealerChatChannel;
          TwilioService.venddealerChatChannel = VenddealerChannel;
          return VenddealerChannel;
        })

        .catch(() => {
          return TwilioService.chatClient
            .createConversation({
              uniqueName: venddealerChannelName,
              friendlyName: venddealerChannelName,
            })
            .then((VenddealerChannel: any) => {
              console.log('VenddealerChannel');
              console.log(VenddealerChannel);

              // joinedChannel.add(chatWithMember);
              TwilioService.venddealerChatChannel = VenddealerChannel;
              console.log('TwilioService.venddealerChatChannel');
              console.log(TwilioService.venddealerChatChannel);
              // return TwilioService.venddealerChatChannel;
              return VenddealerChannel;
            })
            .catch((index: any) => {
              TwilioService.venddealerChatChannel = null;
              // catchError(
              //   //'You are not a participant of this conversation',
              //   index,
              //   Toast_Types.error
              // );
              Promise.resolve(false);
            });
        });
    } else {
      TwilioService.getInstance()
        .getChatClient(TwilioService.twilioGlobalToken)
        .then(() =>
          TwilioService.getInstance().getVenddealerChannel(
            venddealerChannelName
          )
        );
    }
  }
  async joinVenddealerChannel(VenddealerChannel: any[]) {
    let x = await VenddealerChannel.join();
    return x;
  }
  async sendVenddealerMessage(message: any, attributes: any, To: any) {
    TwilioService.venddealerChatChannel.add(To, {});

    TwilioService.venddealerChatChannel
      .sendMessage(message, attributes)
      .then((index) => {
        TwilioService.venddealerChatChannel.advanceLastReadMessageIndex(index);
      });
  }
  // async addVendealer(count, list) {
  //   // if ((await TwilioService.venddealerChatChannel.getParticipantsCount()) + 2 < count) {
  //   list.map((item, index) => {
  //     return TwilioService.venddealerChatChannel.add(item?.userEmail, {});
  //   });
  //   //}

  // }

  async getChannel(channelName?: any, chatWithMember?: any) {
    let res = await getChatToken();
    TwilioService.twilioGlobalToken = res?.result?.token;
    TwilioService.channelName = channelName;
    console.log(channelName);
    if (TwilioService.chatClient) {
      return TwilioService.chatClient
        .getConversationByUniqueName(channelName)
        .then((channel: any) => {
          console.log('channel');
          console.log(channel);
          // joinedChannel =
          //   channel.status !== 'joined' ? channel.join() : channel;
          // console.log(TwilioService.getInstance().joinChannel(channel));
          // joinedChannel.add(chatWithMember);
          // return TwilioService.chatChannel;
          TwilioService.chatChannel = channel;
          return channel;
        })
        .catch(() => {
          return TwilioService.chatClient
            .createConversation({
              uniqueName: channelName,
              friendlyName: channelName,
            })
            .then((channel: any) => {
              console.log('channel');
              console.log(channel);

              // joinedChannel.add(chatWithMember);
              TwilioService.chatChannel = channel;
              console.log('TwilioService.chatChannel');
              console.log(TwilioService.chatChannel);
              // return TwilioService.chatChannel;
              return channel;
            })
            .catch((index: any) => {
              TwilioService.chatChannel = null;
              catchError(
                'You are not a participant of this conversation',
                // index,
                Toast_Types.error
              );
              console.log('Test 1');
              console.log(index);
            });
        });
    } else {

      TwilioService.getInstance()
        .getChatClient(TwilioService.twilioGlobalToken)
        .then(() => TwilioService.getInstance().getChannel(channelName));
    }
  }
  async joinChannel(channel: any[]) {
    let x = await channel.join();
    return x;
  }
  async sendMessage(message: any, attributes: any, To?: any) {
    TwilioService.chatChannel.add(To, {});
    TwilioService.chatChannel.setAllMessagesRead();

    TwilioService.chatChannel.sendMessage(message, attributes).then((index) => {
      TwilioService.chatChannel.advanceLastReadMessageIndex(index);
    });
  }
  async addVendealer(count, list) {
    // if ((await TwilioService.chatChannel.getParticipantsCount()) + 2 < count) {

    list.map((item, index) => {
      return TwilioService.chatChannel
        ? TwilioService.chatChannel.add(item?.userEmail, {})
        : null;
    });
    //}
  }

  async addVendealerByVendealer(count, list) {
    // if ((await TwilioService.chatChannel.getParticipantsCount()) + 2 < count) {
    list.map((item, index) => {
      return TwilioService.venddealerChatChannel.add(item?.userEmail, {});
    });
    //}
  }
  static getInstance() {
    if (!TwilioService.serviceInstance) {
      TwilioService.serviceInstance = new TwilioService();
    }
    return TwilioService.serviceInstance;
  }

  static clientShutdown() {
    TwilioService.chatClient?.shutdown();
    TwilioService.chatClient = null;
    TwilioService.channelName = null;
    TwilioService.venddealerChannelName = null;
    TwilioService.venddealerChatChannel = null;
    TwilioService.twilioGlobalToken = null;
  }

  static addTokenListener(getToken: {
    (onSuccess: any): void;
    (onSuccess: any): void;
    (getChat: any): void;
    (getChat: any): void;
    (onSuccess: any): void;
    (onSuccess: any): void;
    (): Promise<any>;
  }) {
    if (!TwilioService.chatClient) {
      console.log('ChatCLient is null or undefined');
      // throw new Error('Twilio client is null or undefined');
      return;
    }
    TwilioService.chatClient.on('tokenAboutToExpire', () => {
      getToken().then(TwilioService.chatClient.updateToken);
    });

    TwilioService.chatClient.on('tokenExpired', () => {
      getToken().then(TwilioService.chatClient.updateToken);
    });
    return TwilioService.chatClient;
  }

  parseChannels(channels: any[]) {
    return channels.map(this.parseChannel);
  }

  parseChannel(channel: {
    sid: any;
    friendlyName: any;
    dateCreated: any;
    dateUpdated: any;
    lastMessage: {dateCreated: any};
  }) {
    return {
      id: channel.sid,
      name: channel.friendlyName,
      createdAt: channel.dateCreated,
      updatedAt: channel.dateUpdated,
      lastMessageTime:
        channel.lastMessage?.dateCreated ??
        channel.dateUpdated ??
        channel.dateCreated,
    };
  }

  parseMessages(messages: any[]) {
    return messages.map(this.parseMessage).reverse();
  }

  parseMessage(message: {sid: any; body: any; dateCreated: any; author: any}) {
    return {
      _id: message.sid,
      text: message.body,
      createdAt: message.dateCreated,
      user: {
        _id: message.author,
        name: message.author,
      },
      received: true,
    };
  }
}
