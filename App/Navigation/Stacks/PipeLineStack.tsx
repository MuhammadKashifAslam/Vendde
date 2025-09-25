import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {screenOptions, ModalScreenOptions} from '../../Constants';
import {ROUTE} from '../RouteNames';
import {
  MuverPipelineGarage,
  RequestCoSiner,
  AddVehicleStep5DamageDeclaration,
  MuvologistValuation,
  ChosenExtra,
  ChatRoomVenddealer,
  ClaimDeal,
  MuverValuation,
  MuverPipeline,
  PreQualification,
} from '../../Containers';
const MuverPipelineStack = createNativeStackNavigator();
const PipelineNav = () => (
  <MuverPipelineStack.Navigator screenOptions={screenOptions}>
    <MuverPipelineStack.Screen
      name={ROUTE.MUVERPIPELINEFIRST}
      component={MuverPipeline}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.CHATROOMVENDDEALER}
      component={ChatRoomVenddealer}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.PREQUALIFICATIONSCREEN}
      component={PreQualification}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.AddVehicleStep5DamageDeclaration}
      component={AddVehicleStep5DamageDeclaration}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.REQUESTCOSINER}
      component={RequestCoSiner}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.MuverValuation}
      component={MuverValuation}
    />
    <MuverPipelineStack.Screen
      name={ROUTE.MUVERPIPELINEGARAGE}
      component={MuverPipelineGarage}
    />
    <MuverPipelineStack.Screen name={ROUTE.CLAIMDEAL} component={ClaimDeal} />
    <MuverPipelineStack.Screen
      name={ROUTE.MuvologistValuation}
      component={MuvologistValuation}
    />
    <MuverPipelineStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.CHOOSENEXTRA}
      component={ChosenExtra}
    />
  </MuverPipelineStack.Navigator>
);

export {PipelineNav};
