import React, {useEffect, useContext} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../Components';
import {UserRole} from '../../Constants';
import {ChatActions} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import ChatListComponent from './chatComponents/ChatListComponent';

const ChatOpen = () => {
  const ChatContextState: any = useContext(ChatContext);

  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );

  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const userId = useSelector((state: IState) => state?.user?.user?.userId);

  const chatMemberList = useSelector(
    (state: IState) => state?.chat?.chatMemberList
  );

  const user = useSelector((state: IState) => state?.user?.user);
  const pinChatData = useSelector(
    (state: IState) => state?.chat?.pinChat?.data
  );
  const chatSubscribe = useSelector(
    (state: IState) => state?.chat?.chatSubscribe?.data
  );

  const initiateChat = useSelector(
    (state: IState) => state?.chat?.initiateChat
  );

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(ChatActions.chatMemberListRequest(userId));
  }, [
    connectedMuver,
    // chatSubscribeData,
    pinChatData,
    chatSubscribe,
    ChatContextState.chatClient,
  ]);

  const getData = async () => {
    dispatch(ChatActions.chatMemberListRequest(userId));
  };
  const listners = async () => {
    if (!ChatContextState?.chatClient.current) {
      await ChatContextState.getChatClient()
        .then(async (chatClient: any) => {
          await chatClient.on('messageAdded', function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          });
          await chatClient.on('conversationAdded', function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          });
          await chatClient.on('conversationJoined', function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          });
        })
        .catch(async (err) => {
          await ChatContextState.getChatClient();
        });
    } else {
      await ChatContextState?.chatClient.current.on(
        'messageAdded',
        function (message) {
          dispatch(ChatActions.resetMessagesCount());
          dispatch(ChatActions.chatMemberListRequest(userId, true));
        }
      );

      await ChatContextState?.chatClient.on(
        'conversationAdded',
        function (message) {
          dispatch(ChatActions.resetMessagesCount());
          dispatch(ChatActions.chatMemberListRequest(userId, true));
        }
      );
      await ChatContextState?.chatClient.on(
        'conversationJoined',
        function (message) {
          dispatch(ChatActions.resetMessagesCount());
          dispatch(ChatActions.chatMemberListRequest(userId, true));
        }
      );
    }
  };
  useEffect(() => {
    listners();
  }, []);

  const getChecked = () => {
    return chatMemberList.loading && !chatMemberList?.data;
  };

  return (
    <View style={styles.container}>
      {getChecked() ? (
        <Loader loading={true} />
      ) : (
        <ChatListComponent
          list={chatMemberList?.data}
          roleId={roleId}
          userId={userId}
          allowedPin={roleId === UserRole?.venddor ? true : false}
          loader={chatMemberList.loading}
          onRefresh={getData}
          isVenddorConnected={connectedMuver}
          Type={
            roleId === UserRole?.member
              ? 'open'
              : roleId === UserRole?.venddor
              ? 'open_Vendder'
              : roleId === UserRole?.venddealler
              ? 'open_Vendealer'
              : 'open'
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
});

export default ChatOpen;
