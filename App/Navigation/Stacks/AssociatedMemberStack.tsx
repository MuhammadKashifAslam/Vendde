import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AssociatedMemberList, AssociatedMemberDetail} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {screenOptions} from '../../Constants';
import {LifeStyleQuiz} from './LifeStyleQuiz';
const AssociatedMemberStack = createNativeStackNavigator();
const AssociatedMember = () => (
  <AssociatedMemberStack.Navigator screenOptions={screenOptions}>
    <AssociatedMemberStack.Screen
      name={ROUTE.ASSOCIATEDMEMBERLIST}
      component={AssociatedMemberList}
    />
    <AssociatedMemberStack.Screen
      name={ROUTE.ASSOCIATEDMEMBERDETAIL}
      component={AssociatedMemberDetail}
    />
  </AssociatedMemberStack.Navigator>
);

export {AssociatedMember};
