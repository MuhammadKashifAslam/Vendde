import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {
  AddVehicleStep1Specs,
  AddVehicleStep2Features,
  AddVehicleStep3TiresDeclaration,
  AddVehicleStep4UploadImages,
  AddVehicleStep5DamageDeclaration,
  AddVehicleStep6History,
  AddVehicleStep7Documents,
  GetValuationScreen,
  GetValuationsValue,
  MuverValuation,
  MuvologistValuation,
  ValuationScreen,
  ValuationStep2Confirmation,
  ValueStartScreen,
  ValueStep1Screen,
  ValueStep2Screen,
} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {screenOptions, ModalScreenOptions} from '../../Constants';

const VehicleModalStack = createNativeStackNavigator();

const VehicleModal = () => (
  <VehicleModalStack.Navigator
    screenOptions={screenOptions}
    initialRouteName={ROUTE.AddVehicleStep1Specs}>
    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep1Specs}
      component={AddVehicleStep1Specs}
    />
    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep2Features}
      component={AddVehicleStep2Features}
    />
    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep3TiresDeclaration}
      component={AddVehicleStep3TiresDeclaration}
    />
    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep4UploadImages}
      component={AddVehicleStep4UploadImages}
    />

    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep5DamageDeclaration}
      component={AddVehicleStep5DamageDeclaration}
    />

    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep6History}
      component={AddVehicleStep6History}
    />
    <VehicleModalStack.Screen
      name={ROUTE.AddVehicleStep7Documents}
      component={AddVehicleStep7Documents}
    />

    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep1Specs}
      component={AddVehicleStep1Specs}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep2Features}
      component={AddVehicleStep2Features}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep3Declaration}
      component={AddVehicleStep3TiresDeclaration}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep4UploadImages}
      component={AddVehicleStep4UploadImages}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep5DamageDeclaration}
      component={AddVehicleStep5DamageDeclaration}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep6History}
      component={AddVehicleStep6History}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ReviewValuationStep7Documents}
      component={AddVehicleStep7Documents}
    />

    <VehicleModalStack.Screen
      name={ROUTE.GetValuationScreen}
      component={GetValuationScreen}
    />
    <VehicleModalStack.Screen
      name={ROUTE.MuverValuation}
      component={MuverValuation}
    />
    <VehicleModalStack.Screen
      name={ROUTE.MuvologistValuation}
      component={MuvologistValuation}
    />

    <VehicleModalStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.VALUATIONSCREEN}
      component={ValuationScreen}
    />
    <VehicleModalStack.Screen
      name={ROUTE.GetValuationsValue}
      component={GetValuationsValue}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ValuationStep2Confirmation}
      component={ValuationStep2Confirmation}
    />
    <VehicleModalStack.Screen
      name={ROUTE.ValueStep2Screen}
      component={ValueStep2Screen}
    />
    <VehicleModalStack.Screen
      name={ROUTE.VALUESTARTSCREEN}
      component={ValueStartScreen}
    />
    <VehicleModalStack.Screen
      name={ROUTE.VALUESTEP1SCREEN}
      component={ValueStep1Screen}
    />
  </VehicleModalStack.Navigator>
);

export {VehicleModal};
