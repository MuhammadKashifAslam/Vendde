import {Splash} from '../../Containers';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {screenOptions} from '../../Constants';

const SplashStack = createNativeStackNavigator();

const SplashNav = () => (
  <SplashStack.Navigator screenOptions={screenOptions}>
    <SplashStack.Screen name={'Splash'} component={Splash} />
  </SplashStack.Navigator>
);

export default SplashNav;
