import React, {useContext, useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../Components';
import {ChatActions} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import ChatListComponent from './chatComponents/ChatListComponent';

const Chat1To1 = () => {
  const ChatContextState: any = useContext(ChatContext);

  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const userId = useSelector((state: IState) => state?.user?.user?.userId);

  const getVendealerChatUser = useSelector(
    (state: IState) => state?.chat?.getVendealerChatUser
  );
  const pinChat = useSelector((state: IState) => state?.chat?.pinChat?.data);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(ChatActions.getVendealerChatUserRequest());
  }, [pinChat]);
  const onRefresh = () => {
    getData();
  };
  const getData = () => {
    dispatch(ChatActions.getVendealerChatUserRequest());
  };

  const listners = async () => {
    await ChatContextState.getChatClient()
      .then(async (chatClient: any) => {
        await ChatContextState?.chatClient?.current.on(
          'messageAdded',
          function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          }
        );
        await ChatContextState?.chatClient?.current.on(
          'conversationAdded',
          function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          }
        );
        await ChatContextState?.chatClient?.current.on(
          'conversationJoined',
          function (message) {
            dispatch(ChatActions.resetMessagesCount());
            dispatch(ChatActions.chatMemberListRequest(userId, true));
          }
        );
      })
      .catch((err) => {
        ChatContextState.getChatClient();
      });
  };
  // const listners = async () => {
  //   await ChatContextState.getChatClient().then((chatClient) => {
  //     ChatContextState?.chatClient?.current.on(
  //       'messageAdded',
  //       function (message) {
  //         getData();
  //       }
  //     );
  //     ChatContextState?.chatClient?.current.on(
  //       'conversationAdded',
  //       function (message) {
  //         getData();
  //       }
  //     );
  //     ChatContextState?.chatClient?.current.on(
  //       'conversationJoined',
  //       function (message) {
  //         getData();
  //       }
  //     );
  //   });
  // };
  useEffect(() => {
    listners();
  }, []);

  const getChecked = () => {
    return getVendealerChatUser?.loading && !getVendealerChatUser?.data;
  };
  return (
    <View style={styles.container}>
      {getChecked() ? (
        <Loader loading={true} />
      ) : (
        <ChatListComponent
          list={getVendealerChatUser?.data}
          roleId={roleId}
          userId={userId}
          allowedPin={true}
          loader={getVendealerChatUser?.loading}
          onRefresh={onRefresh}
          Type={'1 to 1'}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.primary,
  },
});

export default Chat1To1;
