import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  LifeStyleFifthStep,
  LifeStyleFourStep,
  LifeStyleQuizFirstStep,
  LifeStyleSecondStep,
  LifeStyleThirdStep,
  LookingForSellStep2,
  LookingToSellFirstStep,
} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {screenOptions} from '../../Constants';
const LifeStyleQuizStack = createNativeStackNavigator();

const LifeStyleQuiz = () => (
  <LifeStyleQuizStack.Navigator screenOptions={screenOptions}>
    <LifeStyleQuizStack.Screen
      name={ROUTE.LifeStyleQuizFirstStep}
      component={LifeStyleQuizFirstStep}
    />

    <LifeStyleQuizStack.Screen
      name={ROUTE.LifeStyleSecondStep}
      component={LifeStyleSecondStep}
    />
    <LifeStyleQuizStack.Screen
      name={ROUTE.LifeStyleThirdStep}
      component={LifeStyleThirdStep}
    />
    <LifeStyleQuizStack.Screen
      name={ROUTE.LifeStyleFourStep}
      component={LifeStyleFourStep}
    />

    <LifeStyleQuizStack.Screen
      name={ROUTE.LifeStyleFifthStep}
      component={LifeStyleFifthStep}
    />
    <LifeStyleQuizStack.Screen
      name={ROUTE.LookingToSellFirstStep}
      component={LookingToSellFirstStep}
    />

    <LifeStyleQuizStack.Screen
      name={ROUTE.LookingForSellStep2}
      component={LookingForSellStep2}
    />
  </LifeStyleQuizStack.Navigator>
);

export {LifeStyleQuiz};
