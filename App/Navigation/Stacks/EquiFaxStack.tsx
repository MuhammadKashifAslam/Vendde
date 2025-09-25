import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {ModalScreenOptions, screenOptions} from '../../Constants';
import {
  CreditScore,
  CurrentAddress,
  CurrentEmp,
  PersonalInfo,
  TermsConditions,
  PreviousEmp,
  Questionaire,
  CheckVerification,
  StartEquifax,
  OwnerOrRenter,
  GetInitials,
  PreviousAddress,
  LastScreen,
  EmptyEquifax,
} from '../../Containers';
import {ROUTE} from '../RouteNames';

const EquiFxStack = createNativeStackNavigator();

const EquiFaxStack = () => (
  <EquiFxStack.Navigator screenOptions={screenOptions}>
    <EquiFxStack.Screen name={ROUTE.STARTEQUIFAX} component={StartEquifax} />
    <EquiFxStack.Screen name={ROUTE.EMPTYEQUIFAX} component={EmptyEquifax} />

    <EquiFxStack.Screen name={ROUTE.PERSONALINFO} component={PersonalInfo} />
    <EquiFxStack.Screen name={ROUTE.CREDITSCORE} component={CreditScore} />
    <EquiFxStack.Screen name={ROUTE.CURRENTEMP} component={CurrentEmp} />
    <EquiFxStack.Screen name={ROUTE.OWNERORRENTER} component={OwnerOrRenter} />
    <EquiFxStack.Screen name={ROUTE.GETINITIALS} component={GetInitials} />

    <EquiFxStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.CURRENTADDRESS}
      component={CurrentAddress}
    />
    <EquiFxStack.Screen
      name={ROUTE.PREVIOUSADDRESS}
      component={PreviousAddress}
    />
    <EquiFxStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.TERMSANDCONDITIONS}
      component={TermsConditions}
    />
    <EquiFxStack.Screen name={ROUTE.PREVIOUSEMP} component={PreviousEmp} />
    <EquiFxStack.Screen name={ROUTE.QUESTIONAIRE} component={Questionaire} />
    <EquiFxStack.Screen
      name={ROUTE.CHECKVERIFICATION}
      component={CheckVerification}
    />
    <EquiFxStack.Screen name={ROUTE.LASTSCREEN} component={LastScreen} />
  </EquiFxStack.Navigator>
);

export {EquiFaxStack};
