import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';

import {Loader, ProtectionPlans, Calculator} from '../../Components';
import {DamageDeclaration} from '..';
import {responsiveHeight} from 'react-native-responsive-dimensions';
interface Props {
  myVehicleForTrade?: any;
  vehicleForTrade?: any;
  vehicle_with_trade?: any;
  navigation?: any;
}

const PickYourPaymentProtectionStep: React.FC<Props> = ({
  vehicle_with_trade,
  vehicleForTrade,
  myVehicleForTrade,
  navigation,
}) => {
  return (
    <ScrollView>
      {vehicleForTrade.loading || myVehicleForTrade.loading ? (
        <Loader loading={true} />
      ) : (
        <>
          <DamageDeclaration
            navigation={navigation}
            vehicle_Data={vehicle_with_trade}
            type={'OnlySpots'}
            isReadOnly={true}
            fixable
          />
          <ProtectionPlans
            orderFunnelId={vehicleForTrade?.data?.orderFunnel?.orderFunnelId}
            garageId={vehicleForTrade?.data?.garageId}
            from={'TradePurchase'}
          />
          <View style={styles.extraPadding}>
            <Calculator
              item={vehicleForTrade.data}
              From={'TradePurchase'}
              navigation={navigation}
            />
          </View>
        </>
      )}
    </ScrollView>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  extraPadding: {paddingBottom: responsiveHeight(10)},
});

export default PickYourPaymentProtectionStep;
