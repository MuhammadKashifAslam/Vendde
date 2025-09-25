import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
  useContext,
} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {FadeIn, Layout} from 'react-native-reanimated';
import EmptyScreenMessage from '../../../Components/EmptyScreenMessage/EmptyScreenMessage';
import {
  FONT_SIZE,
  ICON_SIZE,
  navigation,
  UserRole,
  VenddeAgency,
} from '../../../Constants';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {keyExtractor} from '../../../Utilities';
import {ChatListItem} from '../chatComponents';
import PinnedMembers from '../PinnedMembers';
import {EventRegister} from 'react-native-event-listeners';
import {useFocusEffect} from '@react-navigation/native';
import {useRecieveListner} from '../../../CustomHooks';
import {EventNames} from '../../../Constants/Enumerations';
import {AddCircle} from '../../../Images/SVGIcons/SvgIcons';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ChatContext} from '../../../Context';
import {useSelector} from 'react-redux';
import {Loader} from '../../../Components';
export interface Props {
  list: any;
  roleId: any;
  Type: any;
  userId: any;
  allowedPin: boolean;
  loader: any;
  onRefresh(): void;
  isVenddorConnected: Boolean;
}

const ChatListComponent: React.FC<Props> = ({
  allowedPin,
  userId,
  list,
  roleId,
  Type,
  loader,
  onRefresh,
  isVenddorConnected,
}) => {
  const ChatContextState: any = useContext(ChatContext);
  const connectMuver = useSelector((state: IState) => state.user.connectMuver);

  const [searchMember, setsearchMember] = useState('');
  const [List, setList] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    setloading(true);
    if (list) {
      if (roleId === UserRole?.venddealler) {
        setList(list);
        setloading(false);
      } else {
        setList([VenddeAgency, ...list]);
        setloading(false);
      }
    }
  }, [list]);

  const onSearchMember = (value) => {
    let tempList = null;
    if (list) {
      if (roleId === UserRole?.venddealler) {
        tempList = list;
      } else {
        tempList = [VenddeAgency, ...list];
      }
    }

    setsearchMember(value);

    const newData = tempList?.filter((item) => {
      const itemData = `${item?.firstName?.toUpperCase()} ${item?.lastName?.toUpperCase()}`;
      const textData = value?.toUpperCase();

      return itemData.includes(textData);
    });
    if (value === '') {
      if (roleId === UserRole?.venddealler) {
        setList(list);
      } else {
        setList([VenddeAgency, ...list]);
      }
    } else {
      setList(newData);
    }
  };
  const onPressPinnedItem = (item) => {
    Type === 'subscribed' || Type === 'open_Vendealer'
      ? navigation.navigate(ROUTE.CHATROOMVENDDEALER, {
          item: item,
        })
      : navigation.navigate(ROUTE.CHATROOM, {item: item});
    // navigation.navigate(ROUTE.CHATROOM, {item: item});
  };
  const ref = React.useRef(null);

  const changeView = () => {
    if (ref.current) {
      ref.current.scrollToOffset({y: 0, animated: true});
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  // useScrollToTop(ref);
  const renderItemComponent = ({item, index}) => (
    // <Animated.View entering={FadeIn.delay(index * 100)}>
    <ChatListItem
      item={item}
      index={index}
      roleId={roleId}
      Type={Type}
      userId={userId}
    />
    // </Animated.View>
  );
  const addButton = (
    firstText: any,
    secondText: any,
    onPress: any,
    searchPressed: any
  ) => {
    return (
      <View style={styles?.addButtonStyle}>
        {connectMuver?.loading ? (
          <Loader loading={true} />
        ) : (
          <TouchableOpacity style={styles.addButtonContainer} onPress={onPress}>
            <AddCircle
              height={ICON_SIZE.x2Large}
              width={ICON_SIZE.x2Large}
              fill={Colors.white}
            />

            <Text style={styles.addButtonBigText}>{firstText}</Text>
          </TouchableOpacity>
        )}

        {/* <TouchableOpacity style={styles.searchButton} onPress={searchPressed}>
          <Text style={styles.secontxt}>{secondText}</Text>
        </TouchableOpacity> */}
      </View>
    );
  };
  const onPress = () => {
    ChatContextState.onFindMuver();
  };
  return (
    <>
      <FlatList
        ref={ref}
        contentContainerStyle={LISTPADDINGBOTTOM}
        data={List}
        keyExtractor={keyExtractor}
        initialNumToRender={9}
        refreshControl={
          <RefreshControl
            tintColor={Colors.white}
            colors={[Colors.white]}
            progressBackgroundColor={Colors.tabBarColor}
            refreshing={loader}
            onRefresh={onRefresh}
          />
        }
        ListEmptyComponent={
          loading ? null : (
            <EmptyScreenMessage
              style={styles.emptyContainer}
              message={EMPTY_List_MESSAGE.NO_DATA}
            />
          )
        }
        ListHeaderComponent={
          list ? (
            roleId !== UserRole.member ? (
              <>
                <PinnedMembers
                  onSearchMember={onSearchMember}
                  list={list}
                  searchMember={searchMember}
                  onPress={onPressPinnedItem}
                  Type={Type}
                  allowedPin={allowedPin}
                />
              </>
            ) : !isVenddorConnected && roleId === UserRole?.member ? (
              addButton(
                'Connect with a Venddor',
                'Search Venddors',
                onPress
                // searchPressed
              )
            ) : null
          ) : null
        }
        removeClippedSubviews={true}
        renderItem={renderItemComponent}
      />
    </>
  );
};

const styles = StyleSheet.create({
  emptyContainer: {marginTop: '50%'},
  addButtonStyle: {
    backgroundColor: Colors.layer,
    padding: responsiveFontSize(7),
    width: responsiveWidth(84),
    borderRadius: responsiveFontSize(1.8),
    alignSelf: 'center',
    marginTop: responsiveHeight(1.5),
    marginBottom: responsiveHeight(5),
  },
  addButtonContainer: {
    alignSelf: 'center',
    width: '100%',
    alignItems: 'center',
    zIndex: 0,
    justifyContent: 'center',
    marginBottom: responsiveHeight(0.5),
  },
  addButtonBigText: {
    fontSize: FONT_SIZE.small,
    color: 'white',
    marginTop: '5%',
    textTransform: 'none',
    // fontFamily: Fonts.bold,
  },
  listContainerStyle: {
    // marginTop: responsiveHeight(5),
  },
});

export default ChatListComponent;
