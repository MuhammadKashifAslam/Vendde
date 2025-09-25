import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {ModalScreenOptions, screenOptions} from '../../Constants';
import {
  DeliveryPreference,
  DocumentsUpload,
  FunnelsBillOfSale,
  ListingAgreement,
  ReviewChanges,
  TradePurchase,
  TradePurchaseAgreement,
  ValuationScreen,
} from '../../Containers';
import {ROUTE} from '../RouteNames';

const FunnelStack = createNativeStackNavigator();

const FunnelsStack = () => (
  <FunnelStack.Navigator screenOptions={screenOptions}>
    <FunnelStack.Screen name={ROUTE.REVIEWCHANGES} component={ReviewChanges} />
    <FunnelStack.Screen
      name={ROUTE.ListingAgreement}
      component={ListingAgreement}
    />
    <FunnelStack.Screen
      name={ROUTE.DOCUMENTSUPLOAD}
      component={DocumentsUpload}
    />
    <FunnelStack.Screen
      name={ROUTE.DELIVERYPREFERENCE}
      component={DeliveryPreference}
    />

    <FunnelStack.Screen
      options={ModalScreenOptions}
      name={ROUTE.TRADEPURCHASE}
      component={TradePurchase}
    />
    <FunnelStack.Screen
      name={ROUTE.TradePurchaseAgremment}
      component={TradePurchaseAgreement}
    />
    <FunnelStack.Screen
      name={ROUTE.FunnelsBillOfSale}
      component={FunnelsBillOfSale}
    />
    <FunnelStack.Screen
      name={ROUTE.VALUATIONSCREEN}
      component={ValuationScreen}
    />
  </FunnelStack.Navigator>
);

export {FunnelsStack};
