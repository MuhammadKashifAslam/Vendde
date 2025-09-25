import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  MuverValuation,
  ValueStartScreen,
  ValueStep1Screen,
  ValueStep2Screen,
  ValuationStep2Confirmation,
  ValuationScreen,
  GetValuationScreen,
  MuvologistValuation,
  GetValuationsValue,
} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {screenOptions, ModalScreenOptions} from '../../Constants';

const ValuationStack = createNativeStackNavigator();

const ValuationsStack = () => (
  <ValuationStack.Navigator screenOptions={screenOptions}>
    <ValuationStack.Screen
      name={ROUTE.GetValuationScreen}
      component={GetValuationScreen}
    />
    <ValuationStack.Screen
      name={ROUTE.MuverValuation}
      component={MuverValuation}
    />
    <ValuationStack.Screen
      name={ROUTE.MuvologistValuation}
      component={MuvologistValuation}
    />

    <ValuationStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.VALUATIONSCREEN}
      component={ValuationScreen}
    />
    <ValuationStack.Screen
      name={ROUTE.GetValuationsValue}
      component={GetValuationsValue}
    />
    <ValuationStack.Screen
      name={ROUTE.ValuationStep2Confirmation}
      component={ValuationStep2Confirmation}
    />
    <ValuationStack.Screen
      name={ROUTE.ValueStep2Screen}
      component={ValueStep2Screen}
    />
    <ValuationStack.Screen
      name={ROUTE.VALUESTARTSCREEN}
      component={ValueStartScreen}
    />
    <ValuationStack.Screen
      name={ROUTE.VALUESTEP1SCREEN}
      component={ValueStep1Screen}
    />
  </ValuationStack.Navigator>
);

export {ValuationsStack};
