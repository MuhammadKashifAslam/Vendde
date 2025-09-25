import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Loader, MainHeader} from '../../Components';
import {FONT_SIZE, TopTabBarOptions, UserRole} from '../../Constants';
import {Chat1To1, ChatOpen, ChatSubscribed} from '../../Containers';
import {ChannelClosed, MessageOpen, Tick} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
const TopTabBarStack = createMaterialTopTabNavigator();
const SIZE = responsiveFontSize(2.5);

const getTabBarIcon = ({route: {name}, focused}) => {
  let Icon = Tick;
  if (name === ROUTE.ChatOpen) {
    Icon = MessageOpen;
  } else if (name === ROUTE.Chat1To1) {
    Icon = ChannelClosed;
  }
  return (
    <Icon
      width={SIZE}
      height={SIZE}
      color={focused ? Colors.white : Colors.lightText}
    />
  );
};

const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};
const topTabBarScreenOptions = ({route}): MaterialTopTabNavigationOptions => ({
  // tabBarIcon: (props) => getTabBarIcon({...props, route}),
  headerShown: false,
  tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
  lazyPlaceholder: lazyPlaceholder,
  tabBarStyle: styles.tabBarStyle,
  tabBarItemStyle: styles.tabBarItemStyle,
  tabBarLabelStyle: styles.tabBarLabelText,
});

const TopTabBarNav = () => (
  <TopTabBarStack.Navigator screenOptions={topTabBarScreenOptions}>
    <TopTabBarStack.Screen
      name={ROUTE.ChatOpen}
      component={ChatOpen}
      options={{tabBarLabel: 'OPEN'}}
    />

    <TopTabBarStack.Screen
      name={ROUTE.ChatSubscribed}
      component={ChatSubscribed}
      options={{tabBarLabel: 'Subscribed'}}
    />

    <TopTabBarStack.Screen
      name={ROUTE.Chat1To1}
      component={Chat1To1}
      options={{tabBarLabel: '1 To 1'}}
    />
  </TopTabBarStack.Navigator>
);
const Chat = ({navigation}) => {
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);

  return (
    <View style={styles.container}>
      <MainHeader navigation={navigation} title={'Chat'} />
      {roleId === UserRole?.venddealler ? <TopTabBarNav /> : <ChatOpen />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  tabBarStyle: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.primary,
    backgroundColor: Colors.settingHeader,
  },
  tabBarItemStyle: {},
  tabBarLabelText: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },

  tabBarIndicatorStyle: {
    backgroundColor: Colors.tabbarIndicator,
  },
});

export default Chat;
