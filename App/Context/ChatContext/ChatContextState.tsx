/* eslint-disable no-new */
import {Client} from '@twilio/conversations';
import {ChatContext} from '../../Context';
import React, {useRef} from 'react';
import {catchError, getFromAsyncStorage} from '../../Utilities';
import {ASYNC_VAR, navigation, Toast_Types, UserRole} from '../../Constants';
import {useDispatch, useSelector} from 'react-redux';
import {IState} from '../../Models';
import {UserData} from '../../Models/UserData';
import Api from '../../Services/Api';
import {ChatActions} from '../../Constants/ActionNames';
import {ROUTE} from '../../Navigation/RouteNames';

const api = Api.create();

const ChatContextState = (props: any) => {
  const dispatch = useDispatch();
  const internet = useSelector((state: IState) => state.user.internet);
  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );

  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const userId = useSelector((state: IState) => state?.user?.user?.userId);

  let chatClient: any = useRef('');
  let emptyChannel: any = useRef(null);
  let chatChannel: any = useRef(null);
  let chatSecondChannel: any = useRef(null);

  let joinedChannel: any = useRef('');
  let joinedSecondChannel: any = useRef('');

  let channelName: any = useRef('');
  let channelSecondName: any = useRef('');
  let twilioGlobalToken: any;

  const getChatToken = async () => {
    const user: UserData = JSON.parse(
      await (
        await getFromAsyncStorage(ASYNC_VAR.USER)
      ).value
    );
    const token = (await getFromAsyncStorage(ASYNC_VAR.TOKEN)).value;

    const payload = {
      userId: user?.userId,
      param: null,
    };

    // const promice = new Promise(async function (resolve, reject) {
    const response = await api.getChatTokenRequest(payload, token);

    if (chatClient.current) {
      twilioGlobalToken = response?.data?.result?.token;
      chatClient.current.updateToken(response?.data?.result?.token);
    }

    return response?.data;
    // });
  };

  const getChatClient = async () =>
    new Promise(async function (resolve, reject) {
      if (internet) {
        let token =
          'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImN0eSI6InR3aWxpby1mcGE7dj0xIn0.eyJpc3MiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0IiwiZXhwIjoxNjU1MzkwMDgwLCJqdGkiOiJTSzEyYjdhZTU4ZDk5ZjYzYjdkMjZiZmRkMjFmNWE0M2E0LTE2NTUzODY0ODAiLCJzdWIiOiJBQzQ0ZDNlNjVjNmZiYjEzNTU0NDVlNWRlOGY3ZWZlZjg0IiwiZ3JhbnRzIjp7ImlkZW50aXR5IjoibWVtYmVyMUBnbWFpbC5jb20iLCJ2aWRlbyI6e30sImNoYXQiOnsic2VydmljZV9zaWQiOiJJUzg1YmIyMzZjNjIwNzRkNjI5MmU0MzljMzU3NWE0NjcyIn0sImRhdGFfc3luYyI6eyJzZXJ2aWNlX3NpZCI6ImRlZmF1bHQifX19.W9d4r5WQy7sHEU272JT-9gmJw5-ItXoK6sdKEqcWHj4';
        let res = await getChatToken();

        let twilioToken = res?.result?.token;
        //res?.result?.token;
        if (!chatClient.current && !twilioToken) {
          if (!twilioToken) {
            getChatToken();
            reject('Twilio token is null or undefined');
            return;
          } else if (!chatClient.current) {
            reject('Chat client  is null or undefined');
            return;
          }
        } else if (!chatClient.current && twilioToken) {
          twilioGlobalToken = twilioToken;

          const client = new Client(twilioToken);
          if (client) {
            chatClient.current = client;
            client.on('initialized', () => {
              chatClient.current = client;
              chatClient.current.on('tokenAboutToExpire', getChatToken);
              chatClient.current.on('tokenExpired', getChatToken);
              resolve(chatClient.current);
              return chatClient.current;
            });
            client.on('initFailed', () => {
              reject('Chat client  is null or undefined');
              return;
            });
            client.on('tokenExpired', () => {
              getChatToken();
              return;
            });
            resolve(chatClient.current);
            return chatClient.current;
          } else {
            reject('Chat client  is null or undefined');
            return;
          }
        }
        resolve(chatClient.current);
        return chatClient.current;
      } else {
        return;
      }
    });

  const getChannel = async (channelName: any) =>
    new Promise(async function (resolve, reject) {
      if (internet) {
        channelName.current = channelName;
        if (chatClient.current) {
          // let res = await getChatToken();
          // twilioGlobalToken = res?.result?.token;

          await chatClient.current
            .getConversationByUniqueName(channelName)
            .then(async (channel: any) => {
              joinedChannel.current =
                channel.status !== 'joined' ? await channel.join() : channel;
              chatChannel.current = joinedChannel.current;

              resolve(joinedChannel.current);
            })
            .catch(async () => {
              await chatClient.current
                .createConversation({
                  uniqueName: channelName,
                  friendlyName: channelName,
                })
                .then(async (channel: any) => {
                  // joinedChannel.current.add(chatWithMember);
                  // chatChannel.current = joinedChannel.current = channel;
                  // return  chatChannel.current;
                  joinedChannel.current =
                    channel.status !== 'joined'
                      ? await channel.join()
                      : channel;
                  chatChannel.current = joinedChannel.current;
                  resolve(joinedChannel.current);
                })
                .catch((index: any) => {
                  // chatChannel.current = null;
                  catchError(
                    'You are not a participant of this conversation',
                    // index,
                    Toast_Types.error
                  );
                  reject('You are not a participant of this conversation');
                });
            });
        } else {
          await getChatClient().then(() => {
            resolve(getChannel(channelName));
          });
        }
      } else {
        reject('');
        return;
      }
    });

  const getSecondChannel = async (channelName: any) =>
    new Promise(async function (resolve, reject) {
      channelSecondName.current = channelName;
      if (chatClient.current) {
        // let res = await getChatToken();
        // twilioGlobalToken = res?.result?.token;
        await chatClient.current
          .getConversationByUniqueName(channelName)
          .then(async (channel: any) => {
            joinedSecondChannel.current =
              channel.status !== 'joined' ? await channel.join() : channel;
            chatSecondChannel.current = joinedSecondChannel.current;

            resolve(joinedSecondChannel.current);
          })
          .catch(() => {
            chatClient.current
              .createConversation({
                uniqueName: channelName,
                friendlyName: channelName,
              })
              .then((channel: any) => {
                // joinedChannel.current.add(chatWithMember);
                chatSecondChannel.current = channel;
                // return  chatChannel.current;

                resolve(channel);
              })
              .catch((index: any) => {
                // chatChannel.current = null;
                catchError(
                  'You are not a participant of this conversation',
                  // index,
                  Toast_Types.error
                );
                reject('You are not a participant of this conversation');
              });
          });
      } else {
        await getChatClient().then(() => {
          resolve(getSecondChannel(channelName));
        });
      }
    });
  const joinChannel = async (channel: any[]) => {
    let x = await channel.join();
    return x;
  };
  const GetUniqueChannelName = (pairId: any, twoId: any) => {
    let currentUserId = twoId; // This can be tracked internally by your web app.
    let identity;
    if (currentUserId > pairId) {
      identity = pairId + ':Vendde:Private:' + currentUserId;
    } else {
      identity = currentUserId + ':Vendde:Private:' + pairId;
    }
    return identity;
  };
  const getMessageList = async (uniqueChannelName: any) =>
    new Promise(async function (resolve, reject) {
      if (internet) {
        if (
          !chatClient.current ||
          !joinedChannel.current ||
          channelName.current !== uniqueChannelName
        ) {
          channelName.current = uniqueChannelName;
          chatChannel.current = joinedChannel.current = await getChannel(
            uniqueChannelName
          );
        }

        if (joinedChannel.current) {
          chatChannel.current = joinedChannel.current;
          joinedChannel.current
            .getMessages(20)
            .then((messagePaginator: any) => {
              resolve(messagePaginator);
            });
        } else {
          reject('');
          getMessageList(uniqueChannelName);
        }
      } else {
        reject('');
        return;
      }
    });
  const getSecondMessageList = async (uniqueChannelName: any) =>
    new Promise(async function (resolve, reject) {
      if (
        !chatClient.current ||
        !joinedSecondChannel.current ||
        channelSecondName.current !== uniqueChannelName
      ) {
        channelSecondName.current = uniqueChannelName;
        chatSecondChannel.current = joinedSecondChannel.current =
          await getSecondChannel(uniqueChannelName);
      }

      if (joinedSecondChannel.current) {
        chatSecondChannel.current = joinedSecondChannel.current;
        joinedSecondChannel.current
          .getMessages(20)
          .then((messagePaginator: any) => {
            resolve(messagePaginator);
          });
      } else {
        reject('');
        getMessageList(uniqueChannelName);
      }
    });
  const sendMessage = async (
    message: any,
    To: any,
    From: any,
    attributes: any,
    localLastMessageObject: any,
    recieverEmail: any
  ) =>
    new Promise(async function (resolve, reject) {
      if (internet) {
        if (
          !chatClient.current ||
          channelName.current !== GetUniqueChannelName(To, From)
        ) {
          channelName.current = GetUniqueChannelName(To, From);

          chatChannel.current = joinedChannel.current = await getChannel(
            GetUniqueChannelName(To, From)
          );
        }

        if (joinedChannel.current) {
          if (recieverEmail) {
            joinedChannel?.current.add(recieverEmail, {});
          }

          joinedChannel.current
            .sendMessage(message, attributes)
            .then(async (index: any) => {
              await joinedChannel.current.advanceLastReadMessageIndex(index);
              dispatch(
                ChatActions.addFirstMessageBitTrueRequest(
                  localLastMessageObject
                )
              );

              resolve('');
              return;
            })
            .catch((error: any) => {
              reject('');
              return;
            });
        } else {
          reject('');
          sendMessage(
            message,
            To,
            From,
            attributes,
            localLastMessageObject,
            recieverEmail
          );
          return;
        }
      } else {
        reject('');
        return;
      }
    });
  const addVendealer = async (uniqueChannelName: any, list: any) => {
    if (!chatClient.current && channelName.current !== uniqueChannelName) {
      channelName.current = uniqueChannelName;

      chatChannel.current = joinedChannel.current = await getChannel(
        uniqueChannelName
      );
    }
    if (joinedChannel.current) {
      list.map((item: any, index: any) => {
        return joinedChannel?.current.add(item?.userEmail, {});
      });
    }
  };
  // // chatChannel.current.setAllMessagesRead();
  const sendSecondMessage = async (
    message: any,
    To: any,
    From: any,
    attributes: any,
    localLastMessageObject: any
  ) =>
    new Promise(async function (resolve, reject) {
      if (
        !chatClient.current &&
        channelSecondName.current !== GetUniqueChannelName(To, From)
      ) {
        channelSecondName.current = GetUniqueChannelName(To, From);

        chatSecondChannel.current = joinedSecondChannel.current =
          await getSecondChannel(GetUniqueChannelName(To, From));
      }

      if (joinedSecondChannel.current) {
        joinedSecondChannel.current
          .sendMessage(message, attributes)
          .then(async (index: any) => {
            await joinedSecondChannel.current.advanceLastReadMessageIndex(
              index
            );
            dispatch(
              ChatActions.addFirstMessageBitTrueRequest(localLastMessageObject)
            );

            resolve('');
          })
          .catch((error: any) => {
            reject('');
          });
      } else {
        reject('');
        sendSecondMessage(
          message,
          To,
          From,
          attributes,
          localLastMessageObject
        );
      }
    });

  const clientShutdown = () => {
    chatClient.current && chatClient?.current?.shutdown();
    chatClient.current = null;
    channelName.current = null;
    // venddealerChatChannel = null;
    twilioGlobalToken = null;
  };
  const clearChatChannel = () => {
    chatChannel.current = emptyChannel?.current;
    chatSecondChannel.current = emptyChannel?.current;
    joinedChannel.current = emptyChannel?.current;
    joinedSecondChannel.current = emptyChannel?.current;
    channelName.current = emptyChannel?.current;
    channelSecondName.current = emptyChannel?.current;
  };
  const onFindMuver = () => {
    navigation.navigate(ROUTE.VehicleModal, {
      screen: ROUTE.VALUATIONSCREEN,
      params: {from: 'Chat'},
    });
  };
  return (
    <ChatContext.Provider
      value={{
        onFindMuver,
        clearChatChannel,
        getChatClient,
        clientShutdown,
        getChatToken,
        getChannel,
        chatClient,
        chatChannel,
        GetUniqueChannelName,
        sendMessage,
        sendSecondMessage,
        getMessageList,
        getSecondMessageList,
        joinedChannel,
        joinedSecondChannel,
        addVendealer,
      }}>
      {props.children}
    </ChatContext.Provider>
  );
};

export default ChatContextState;
