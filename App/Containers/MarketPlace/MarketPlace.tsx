import messaging from '@react-native-firebase/messaging';
import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React, {useContext, useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import PushNotification from 'react-native-push-notification';
import SplashScreen from 'react-native-splash-screen';
import {useDispatch} from 'react-redux';
import {Loader, MainHeader} from '../../Components';
import {
  FONT_SIZE,
  IOS,
  NotificationConfig,
  TopTabBarOptions,
} from '../../Constants';
import {NotificationActions, UserActions} from '../../Constants/ActionNames';
import {Colors, Fonts} from '../../Themes';
import {getFcmToken} from '../../Utilities';
import Listings from './Listings/Listings';
import Muvers from './Muvers/Muvers';

import {ChatContext} from '../../Context';
const TopTabBarStack = createMaterialTopTabNavigator();

const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};
const screenOptionsTopTabBar = ({route}): MaterialTopTabNavigationOptions => ({
  // tabBarLabel: getTabBarLabel(route.name),
  tabBarLabelStyle: styles.tabBarLabelText,
  ...TopTabBarOptions.screenOptions,
  tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
  tabBarStyle: styles.tabBarStyle,
  lazy: true,
  lazyPlaceholder: lazyPlaceholder,
});
const TopTabBarNav = () => (
  <TopTabBarStack.Navigator
    screenOptions={{
      tabBarLabelStyle: styles.tabBarLabelText,
      ...TopTabBarOptions.screenOptions,
      tabBarIndicatorStyle: styles.tabBarIndicatorStyle,
      tabBarStyle: styles.tabBarStyle,
      lazy: true,
      lazyPlaceholder: lazyPlaceholder,
    }}>
    <TopTabBarStack.Screen name={'Listings'} component={Listings} />
    <TopTabBarStack.Screen name={'Venddors'} component={Muvers} />
  </TopTabBarStack.Navigator>
);

const MarketPlace = ({navigation}) => {
  const dispatch = useDispatch();
  const ChatContextState: any = useContext(ChatContext);

  // useEffect(() => {
  //   AppState.addEventListener('change', _handleAppStateChange);

  //   return () => {
  //     AppState.removeEventListener('change', _handleAppStateChange);
  //   };
  // }, []);

  // const _handleAppStateChange = (nextAppState) => {
  //   if (nextAppState === 'active' || nextAppState === 'background') {
  //     PushNotification.setApplicationIconBadgeNumber(0);
  //   }
  // };

  useEffect(() => {
    SplashScreen.hide();
    dispatch(NotificationActions.getNotificationCountRequest());

    dispatch(UserActions.getSpecialEventsRequest());

    refreshFcmToken();
    dispatch(UserActions.userdetailRequest());
    //it will test session expired or not
  }, []);

  //   {
  //     "notification": {
  //             "android": {},
  //             "body": "Jazib test Abdullah test: sent you a message",
  //             "title": "Vendde"
  //     },
  //     "sentTime": 1656604075192,
  //     "data": {
  //             "notificationType": "Chat",
  //             "channelName": "87:Vendde:Private:291",
  //             "count": "0",
  //             "navigationurl": "Member/Chats"
  //     },
  //     "from": "243402612118",
  //     "messageId": "0:1656604075208339%4d7044f34d7044f3",
  //     "ttl": 2419200,
  //     "collapseKey": "com.vendde"
  // }

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      if (remoteMessage?.data?.notificationType === 'Chat') {
        if (
          ChatContextState.channelName?.current !==
          remoteMessage?.data?.channelName
        ) {
          PushNotification.localNotification(NotificationConfig(remoteMessage));
        }
      } else {
        PushNotification.localNotification(NotificationConfig(remoteMessage));
        dispatch(NotificationActions.getNotificationListRequest());
        if (remoteMessage?.data?.count) {
          dispatch(
            NotificationActions.getNotificationCountSuccess(
              remoteMessage?.data?.count
            )
          );
        }
      }
    });
    return unsubscribe;
  }, []);

  const getFcmTokenFuntion = async () => {
    try {
      let res = await getFcmToken();
      if (res.success) {
        dispatch(NotificationActions.saveFCMTokenRequest(res.data));
        return res.data;
      } else {
        return false;
      }
    } catch (e) {
      console.log(e);
      return false;
    }
  };
  const refreshFcmToken = async () => {
    let fcmToken = await getFcmTokenFuntion();
    DeviceInfo.getIpAddress().then((ipAddress) => {
      if (fcmToken) {
        let payLoad = {
          DeviceType: 'Mobile',
          IpAddress: ipAddress,
          UDID: DeviceInfo.getUniqueId(),
          DevicePlatForm: IOS ? 'Ios' : 'Android',
          Token: fcmToken,
        };
        dispatch(NotificationActions.addUpdateFcmTokenRequest(payLoad));
      }
    });
  };

  return (
    <View style={styles.container}>
      <MainHeader title={'Marketplace'} navigation={navigation} />
      <TopTabBarNav />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  tabBarIndicatorStyle: {
    backgroundColor: Colors.tabbarIndicator,
  },

  tabBarStyle: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.primary,
    backgroundColor: Colors.settingHeader,
  },
  tabBarLabelText: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
});

export default MarketPlace;
