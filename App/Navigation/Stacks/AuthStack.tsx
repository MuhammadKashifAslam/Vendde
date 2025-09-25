import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {screenOptions} from '../../Constants';
import {
  ForgotPassword,
  AccountVerify,
  SignInScreen,
  SignUp,
} from '../../Containers';
import {ROUTE} from '../RouteNames';

const AuthStack = createNativeStackNavigator();

const AuthNav = () => (
  <AuthStack.Navigator screenOptions={screenOptions}>
    <AuthStack.Screen name={ROUTE.SIGNINSCREEN} component={SignInScreen} />
    <AuthStack.Screen name={ROUTE.ACCOUNTVERIFY} component={AccountVerify} />

    <AuthStack.Screen name={ROUTE.SIGNUPSCREEN} component={SignUp} />
    <AuthStack.Screen
      name={ROUTE.FORGOTPASSWORDSCREEN}
      component={ForgotPassword}
    />
  </AuthStack.Navigator>
);

export default AuthNav;
