import moment from 'moment';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import Swipeable from 'react-native-gesture-handler/Swipeable';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Badge, Image} from '../../../Components';
import {
  currentDate,
  FONT_SIZE,
  ICON_SIZE,
  navigation,
  UserRole,
} from '../../../Constants';
import {ChatActions} from '../../../Constants/ActionNames';
import {ChatContext} from '../../../Context';
import {LocationPin, Tick} from '../../../Images/SVGIcons/SvgIcons';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../../Themes';
import {
  GetUniqueChannelName,
  getTimeDifference,
  getTimeDifferenceChat,
} from '../../../Utilities';
const Size = responsiveFontSize(3);

export interface Props {
  item: any;
  index: any;
  roleId: any;
  Type: 'subscribed' | 'open' | 'open_Vendder' | 'subscribed';
  userId: any;
}
const ChatListItem = ({item, roleId, Type, userId, index}) => {
  const ChatContextState: any = useContext(ChatContext);

  const Checks = useRef({
    Icon:
      roleId === UserRole?.venddealler &&
      Type !== 'subscribed' &&
      Type !== '1 to 1' &&
      Type !== 'open_Vendder'
        ? Tick
        : LocationPin,
  }).current;

  const dispatch = useDispatch();

  const itemRef = useRef();
  const localLoading = useRef(true);
  const initiateChatToken = useSelector(
    (state: IState) => state?.chat?.initiateChat?.token
  );

  const getChecked = () => {
    return Type === 'open' || item?.userId === 1
      ? false
      : Type === 'subscribed'
      ? item?.isSubscribed && item?.isSubscribedByCurrentUser
        ? true
        : null
      : ['open_Vendder', '1 to 1'].includes(Type)
      ? true
      : Type === 'open_Vendealer'
      ? item?.isSubscribed
        ? item?.isSubscribedByCurrentUser
          ? true
          : false
        : true
      : true;
  };
  const [unReadCount, setunReadCount] = useState(0);
  useEffect(() => {
    if (
      Type === 'open' ||
      Type === 'open_Vendder' ||
      Type === '1 to 1'
      // ||
      // Type === 'subscribed'
    ) {
      localLoading.current = true;
      let channelName = GetUniqueChannelName(item?.userId, userId);

      ChatContextState.getChatClient()
        .then((chatClient: any) =>
          ChatContextState?.chatClient?.current
            .getConversationByUniqueName(channelName)
            .then((channel: any) => {
              channel
                .getUnreadMessagesCount()
                .then((data: any) => {
                  // console.log(
                  //   channelName + ' ' + 'unread message count' + data
                  // );
                  setunReadCount(data ? data : 0);
                  dispatch(
                    ChatActions.unReadChatMessagesRequest(
                      data ? data : 0,
                      index
                    )
                  );
                })
                .catch((error) => {
                  console.log(error);
                });
            })
        )
        .catch((error) => {
          console.log(error);
        });
      localLoading.current = false;
    }
  }, [item]);

  const onPress = () => {
    setunReadCount(0);
    Type === 'subscribed' || Type === 'open_Vendealer'
      ? navigation.navigate(ROUTE.CHATROOMVENDDEALER, {
          item: item,
        })
      : navigation.navigate(ROUTE.CHATROOM, {item: item});
  };

  const onPressPin = () => {
    let payload = {userId: item?.userId, isSubscribed: !item?.isSubscribed};

    if (
      roleId === UserRole?.venddealler &&
      Type !== 'subscribed' &&
      Type !== '1 to 1'
    ) {
      dispatch(ChatActions.chatSubscribeRequest(payload));
    } else {
      let payload = {
        userId: item?.userId,
        pinnedBy: Type === 'subscribed' ? 1 : userId,
      };
      dispatch(ChatActions.pinChatRequest(payload));
    }
  };
  const ChatListCard = ({item, onPress, userRoleId}) => {
    let diff = getTimeDifferenceChat(item?.updatedDate);
    // item?.updatedDate &&
    // currentDate(item?.updatedDate).format('MM/DD');

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        disabled={
          userRoleId === UserRole?.venddealler &&
          item?.isSubscribed &&
          !item?.isSubscribedByCurrentUser
        }>
        <View style={styles.imageWrapper}>
          {item?.userId === 1 ? (
            <Image style={styles.personImage} source={Images.logo} />
          ) : (
            <Image
              placeHolderType={'User'}
              style={styles.personImage}
              source={{
                uri: item?.imageUrl,
                priority: FastImage.priority.high,
              }}
              resizeMode={FastImage.resizeMode.cover}
            />
          )}
        </View>
        <View style={styles.cardDetailWrapper}>
          <View style={styles.cardTitleWrapper}>
            <Text style={styles.cardText} numberOfLines={1}>
              {item?.firstName && item?.firstName.length > 13
                ? item?.firstName.substring(0, 13 - 3) + '...'
                : item?.firstName}{' '}
              {item?.lastMessage && item?.lastName.length > 13
                ? item?.lastName.substring(0, 13 - 3) + '...'
                : item?.lastName}
            </Text>

            {userRoleId === UserRole?.venddealler && item?.isSubscribed ? (
              <Tick
                width={FONT_SIZE.large}
                height={FONT_SIZE.large}
                color={
                  item?.isSubscribedByCurrentUser
                    ? Colors.paratColor
                    : Colors.bloodOrange
                }
              />
            ) : null}
            {item?.updatedDate
              ? Type === 'open_Vendealer' ||
                item?.userId === 1 || (
                  <Text style={styles.dateStyle}>
                    {/* {item?.updatedDate &&
                    currentDate(item?.updatedDate).format('MM/DD')} */}
                    {diff && diff}
                  </Text>
                )
              : null}
          </View>

          {['open', '1 to 1', 'open_Vendder', 'subscribed'].includes(Type) &&
          item?.lastMessage &&
          item?.lastMessage !== 'null' ? (
            // &&
            //item?.firstName !== 'Vendde' &&
            // item?.email !== 'sa@vendde.ca'
            <View style={styles.lastMessageCountWrapper}>
              <View style={styles.lastMessageWrapper}>
                {item?.lastMessage && item?.lastMessage !== 'null' ? (
                  <Text numberOfLines={2} style={styles.lastMessageText}>
                    {item?.lastMessage && item?.lastMessage.length > 100
                      ? item?.lastMessage.substring(0, 100 - 3) + '...'
                      : item?.lastMessage}
                  </Text>
                ) : null}
              </View>
              {/* {localLoading?.current ? (
                <ActivityIndicator
                  style={styles.activityIndicator}
                  size={responsiveFontSize(5)}
                  color={Colors.primaryButton}
                />
              ) :  */}
              {unReadCount > 0 ? (
                <Badge
                  containerStyle={styles.countBadgeWrapper}
                  count={unReadCount}
                  type={'Chat'}
                />
              ) : null}
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
    );
  };

  const leftSwipe = () => {
    return (
      <TouchableOpacity
        onPress={onPressPin}
        style={[
          styles.pinnedButtonWrapper,
          Type === 'subscribed'
            ? item?.isPinned && styles.darkBackground
            : Type === 'open_Vendealer'
            ? item?.isSubscribed && styles.darkBackground
            : (item?.isPinned || item?.isSubscribed) && styles.darkBackground,
        ]}>
        <Checks.Icon
          height={ICON_SIZE.m}
          width={ICON_SIZE.m}
          color={Colors.white}
        />
      </TouchableOpacity>
    );
  };

  const closeRow = () => {
    setTimeout(() => {
      itemRef.current.close();
    }, 1000);
  };

  return getChecked() === null ? null : getChecked() === true ? (
    <Swipeable
      ref={itemRef}
      useNativeAnimations
      overshootLeft={false}
      renderLeftActions={leftSwipe}
      onSwipeableWillOpen={closeRow}>
      <ChatListCard
        item={item}
        onPress={onPress}
        userRoleId={Type === 'subscribed' ? null : roleId}
      />
    </Swipeable>
  ) : (
    <ChatListCard
      item={item}
      onPress={onPress}
      userRoleId={
        roleId === UserRole?.venddealler
          ? Type === 'subscribed'
            ? null
            : roleId
          : null
      }
    />
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    // alignItems: 'center',
    // marginTop: responsiveHeight(0.5),
    paddingHorizontal: responsiveHeight(2),
    // backgroundColor: 'rgba(255, 255, 255, 0.05)',
    height: responsiveHeight(10),
  },
  darkBackground: {
    backgroundColor: Colors.darkGray,
    // transform: [{rotate: '180deg'}],
  },
  cardDetailWrapper: {
    flex: 3,
    paddingLeft: '4%',
    justifyContent: 'center',
    borderTopColor: Colors.chatCardDivider,
    borderTopWidth: 1,
    borderBottomColor: Colors.chatCardDivider,
    borderBottomWidth: 0.5,
    paddingVertical: responsiveHeight(1),
  },
  cardTitleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessageCountWrapper: {
    flexDirection: 'row',
    // flex: 1,
  },
  lastMessageWrapper: {
    flexDirection: 'row',
    paddingVertical: responsiveFontSize(1),
    flex: 1,
  },
  countBadgeWrapper: {
    height: Size,
    width: Size,
    borderRadius: Size / 2,
    alignItems: 'center',
    //   alignItems: 'center',
    justifyContent: 'center',
    marginLeft: responsiveFontSize(5),
  },
  pinnedButtonWrapper: {
    backgroundColor: Colors.primaryButton,
    paddingHorizontal: responsiveFontSize(7),
    marginTop: responsiveHeight(0.5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardText: {
    fontSize: FONT_SIZE.medium,
    color: Colors.white,
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
  },

  lastMessageText: {
    fontSize: FONT_SIZE.ms,
    color: Colors.placeholderColor,
    lineHeight: responsiveFontSize(2),
  },
  dateStyle: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    // paddingTop: responsiveFontSize(1),
    alignSelf: 'center',
  },
  personImage: {
    alignSelf: 'center',
    borderWidth: responsiveFontSize(0.15),
    borderColor: Colors.greyText,
    height: responsiveHeight(6.5),
    width: responsiveHeight(6.5),
    borderRadius: responsiveHeight(6.5) / 2,
    backgroundColor: Colors.primaryLight,
  },

  imageWrapper: {
    alignContent: 'center',
    justifyContent: 'center',
  },
});

const MemodFuncComponent = React.memo(ChatListItem);
export default MemodFuncComponent;
