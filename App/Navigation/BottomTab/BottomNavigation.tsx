import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {EventRegister} from 'react-native-event-listeners';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {FONT_SIZE, IOS, isIpad} from '../../Constants';
import {EventNames} from '../../Constants/Enumerations';
import {Chat, MarketPlace, MyCar, MyProfile} from '../../Containers';
import {IState} from '../../Models';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {Colors, Fonts, Images} from '../../Themes';
import {ROUTE} from '../RouteNames';

const SIZE = responsiveFontSize(2.6);
('70%'); //responsiveFontSize(3);
const SELECTED_COLOR = Colors.tabbarIndicator;
const UN_SELECTED_COLOR = Colors.darkIcon;
const BottomTabStack = createBottomTabNavigator();

const getTabBarIcon =
  (routeName: any) =>
  ({focused}: any) => {
    const iconColor = focused ? SELECTED_COLOR : UN_SELECTED_COLOR;

    let icon = Images.profile;

    if (routeName === ROUTE.MARKETPLACE) {
      icon = Images.marketPlaceIcon;
    } else if (routeName === ROUTE.CHAT) {
      icon = Images.chat;
    } else if (routeName === ROUTE.MYCARS) {
      icon = Images.myCars;
    }
    const unReadChatMessages = useSelector(
      (state: IState) => state?.chat?.unReadChatMessages
    );
    return (
      <>
        {routeName === ROUTE.CHAT && unReadChatMessages?.data !== 0 ? (
          <View style={styles.unReadMessages} />
        ) : null}
        <Image
          style={[styles.icon, {tintColor: iconColor}]}
          resizeMethod={'scale'}
          resizeMode={'contain'}
          source={icon}
        />
      </>
    );
  };

const getTabBarLabel =
  (routeName: any) =>
  ({focused}: any) =>
    (
      // [
      //   styles.tabBarLabelText,
      //   focused ? styles.tabBarLabelFocusedText : null,
      // ]
      <Text style={styles.tabBarLabelText}>
        {routeName === ROUTE.MYCARS
          ? 'My Cars'
          : routeName === ROUTE.MYPROFILE
          ? 'My Profile '
          : routeName}
      </Text>
    );

const screenOptionsBottomTab = ({route}: any): BottomTabNavigationOptions => ({
  tabBarIcon: getTabBarIcon(route?.name),
  tabBarLabel: getTabBarLabel(route?.name),
  headerShown: false,
  tabBarStyle: styles.tabBarStyle,
  ...(!IOS ? {tabBarHideOnKeyboard: true} : null),
  tabBarItemStyle: styles.tabBarItemStyle,
});

const BottomTabNav = () => {
  const listener = ({navigation}: any) => ({
    tabPress: () => {
      if (navigation.isFocused()) {
        EventRegister.emit(EventNames?.scrollToTop, '');
      }
    },
  });
  return (
    <BottomTabStack.Navigator screenOptions={screenOptionsBottomTab}>
      <BottomTabStack.Screen
        name={ROUTE.MARKETPLACE}
        component={MarketPlace}
        listeners={listener}
      />
      <BottomTabStack.Screen
        name={ROUTE.CHAT}
        component={Chat}
        listeners={listener}
      />
      <BottomTabStack.Screen
        name={ROUTE.MYCARS}
        component={MyCar}
        listeners={listener}
      />
      <BottomTabStack.Screen
        name={ROUTE.MYPROFILE}
        component={MyProfile}
        listeners={listener}
      />
    </BottomTabStack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBarLabelText: {
    fontSize: FONT_SIZE.extraSmall,
    color: UN_SELECTED_COLOR,
    fontFamily: Fonts.regular,
    textTransform: 'capitalize',
  },

  tabBarBadgeStyle: {
    backgroundColor: 'red',

    maxWidth: responsiveFontSize(1.1),
    maxHeight: responsiveFontSize(1.1),

    alignSelf: undefined,
  },
  tabBarLabelFocusedText: {
    color: SELECTED_COLOR,
  },
  icon: {
    height: SIZE,
    width: SIZE,
  },
  tabBarStyle: {
    backgroundColor: Colors.settingHeader,
    borderTopWidth: 0,
    paddingLeft: '3%',
    ...(isIpad ? {height: '8%'} : null),
    width: '100%',
    margin: 0,

    ...(IOS
      ? {paddingBottom: responsiveHeight(100) > 800 && !isIpad ? '5%' : '2%'}
      : null),
    padding: 0,
  },
  tabBarItemStyle: {
    flexDirection: 'column',

    padding: '0.5%',
  },
  unReadMessages: {
    backgroundColor: Colors.orange,
    width: responsiveFontSize(1),
    height: responsiveFontSize(1),
    borderRadius: responsiveFontSize(3),
    zIndex: 1,
    position: 'absolute',
    top: 2,
    right: responsiveFontSize(4.2),
  },
});

export default BottomTabNav;
