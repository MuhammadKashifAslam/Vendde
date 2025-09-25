import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  AccountContent,
  ConnectedAccounts,
  NotificationSettingScreen,
  PreQualification,
  Setting,
} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {screenOptions} from '../../Constants';
import {LifeStyleQuiz} from './LifeStyleQuiz';
const SettingsStack = createNativeStackNavigator();

const SettingsNav = () => (
  <SettingsStack.Navigator screenOptions={screenOptions}>
    <SettingsStack.Screen name={ROUTE.SETTINGSFIRST} component={Setting} />
    <SettingsStack.Screen
      name={ROUTE.ACCOUNTCONTENTSCREEN}
      component={AccountContent}
    />
    <SettingsStack.Screen
      name={ROUTE.CONNECTEDACCOUNTSCREEN}
      component={ConnectedAccounts}
    />
    <SettingsStack.Screen
      name={ROUTE.PREQUALIFICATIONSCREEN}
      component={PreQualification}
    />
    <SettingsStack.Screen
      name={ROUTE.NOTIFICATIONSETTINGSCREEN}
      component={NotificationSettingScreen}
    />
    <SettingsStack.Screen
      name={ROUTE.LifeStyleQuiz}
      component={LifeStyleQuiz}
    />
  </SettingsStack.Navigator>
);

export {SettingsNav};
