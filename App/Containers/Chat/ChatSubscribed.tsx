import React from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Loader} from '../../Components';
import {ChatActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import ChatListComponent from './chatComponents/ChatListComponent';

const ChatSubscribed = () => {
  const dispatch = useDispatch();
  const userRoleID = useSelector((state: IState) => state?.user?.user?.roleId);
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const chatMemberList = useSelector(
    (state: IState) => state?.chat?.chatMemberList
  );

  const getData = () => {
    dispatch(ChatActions.chatMemberListRequest(userId));
  };

  const getChecked = () => {
    return chatMemberList?.loading && !chatMemberList?.data;
  };

  return (
    <View style={styles.container}>
      {getChecked() ? (
        <Loader loading={true} />
      ) : (
        <ChatListComponent
          list={chatMemberList?.data}
          roleId={userRoleID}
          userId={userId}
          allowedPin={true}
          Type={'subscribed'}
          loader={chatMemberList?.loading}
          onRefresh={getData}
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
export default ChatSubscribed;
