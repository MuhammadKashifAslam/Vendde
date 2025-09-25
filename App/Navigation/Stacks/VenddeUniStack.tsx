import React from 'react';
import {
  createNativeStackNavigator,
  NativeStackNavigationOptions,
} from '@react-navigation/native-stack';
// import {screenOptions} from '../../Constants';

import {
  MuverClassesAndLesson,
  MuverSchool,
  MuverSchoolDetail,
} from '../../Containers';

import {ROUTE} from '../RouteNames';
import {responsiveWidth} from 'react-native-responsive-dimensions';
const MuverSchoolStack = createNativeStackNavigator();

const Options: any = {
  animation: 'none',
};
const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  // drawerStyle: {
  //   width: responsiveWidth(60),
  // },
};
const MuverSchoolNav = () => (
  <MuverSchoolStack.Navigator screenOptions={screenOptions}>
    <MuverSchoolStack.Screen
      options={Options}
      name={ROUTE.MUVERSCHOOL}
      component={MuverSchool}
    />
    <MuverSchoolStack.Screen
      options={Options}
      name={ROUTE.MuverClassesAndLesson}
      component={MuverClassesAndLesson}
    />
    <MuverSchoolStack.Screen
      options={Options}
      name={ROUTE.MUVERSCHOOLDETAIL}
      component={MuverSchoolDetail}
    />
  </MuverSchoolStack.Navigator>
);

export {MuverSchoolNav};
