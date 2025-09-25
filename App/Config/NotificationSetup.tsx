import PushNotificationIOS from '@react-native-community/push-notification-ios';
import messaging from '@react-native-firebase/messaging';
import {useEffect} from 'react';
import PushNotification, {Importance} from 'react-native-push-notification';

import {NotificationConfig} from '../Constants';

PushNotification.createChannel(
  {
    channelId: 'channel-id', // (required)
    channelName: 'My channel', // (required)
    channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
    playSound: true, // (optional) default: true
    soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
    importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
    vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
  },
  (created) => {} // (optional) callback returns whether the channel was created, false means it already existed.
);
PushNotification.setApplicationIconBadgeNumber(0);
PushNotification.configure({
  // (optional) Called when Token is generated (iOS and Android)
  onRegister: function (token) {},

  // (required) Called when a remote is received or opened, or local notification is opened
  // onNotification: function (notification) {

  //   const { twi_body } = notification?.data;
  //   if (twi_body) PushNotification.localNotification(notification);
  //   // PushNotification.localNotification(
  //   //   NotificationConfig({
  //   //     collapseKey: 'com.muv',
  //   //     data: {count: '164', navigationurl: ''},
  //   //     from: '950289009014',
  //   //     messageId: '0:1641479710351585%388969e1388969e1',
  //   //     notification: {
  //   //       android: {},
  //   //       body: "'Sheraz Muver' has submitted the Jazib abdullahe's Sell Pipeline deal for 'Toyota Camry'. Press to review the vehicle and listing.",
  //   //       title: 'Sell Pipeline',
  //   //     },
  //   //     sentTime: 1641479710347,
  //   //     ttl: 2419200,
  //   //   })
  //   // );

  //   // process the notification

  //   // (required) Called when a remote is received or opened, or local notification is opened

  //   notification.finish(PushNotificationIOS.FetchResult.NoData);
  // },

  // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
  onAction: function (notification) {
    // process the action
  },

  // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
  onRegistrationError: function (err) {
    console.error(err.message, err);
  },

  // IOS ONLY (optional): default: all - Permissions to register.
  permissions: {
    alert: true,
    badge: true,
    sound: true,
  },

  // Should the initial notification be popped automatically
  // default: true
  popInitialNotification: true,

  /**
   * (optional) default: true
   * - Specified if permissions (ios) and token (android and ios) will requested or not,
   * - if not, you must call PushNotificationsHandler.requestPermissions() later
   * - if you are not using remote notification or do not have Firebase installed, use this:
   *     requestPermissions: Platform.OS === 'ios'
   */
  requestPermissions: true,
});

// messaging().setBackgroundMessageHandler(async (remoteMessage) => {
//   PushNotification.localNotification(NotificationConfig(remoteMessage));
// });

// saveInAsyncStorage('notification', remoteMessage);
