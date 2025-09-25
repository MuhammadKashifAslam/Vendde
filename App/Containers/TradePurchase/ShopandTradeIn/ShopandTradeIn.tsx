import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Loader, TabBar} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {FunnelActions} from '../../../Constants/ActionNames';
import {FillFavorite, MarketPlaceIcon} from '../../../Images/SVGIcons/SvgIcons';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import Listing from '../../MarketPlace/Listings/Listings';
import Garage from './ShopandTradeInComponents/Garage';

const ShopAndTradeIn = ({
  navigation,
  onpress,
  selectedVehicle,
  vehicle_with_trade,
}) => {
  const dispatch = useDispatch();
  const tradeStep = useSelector((state: IState) => state?.funnel?.tradeStep);

  const [selected, setSelected] = useState(0);
  const [step, setstep] = useState(tradeStep?.step);

  const onTabPress = (value) => {
    setSelected(value);
    dispatch(FunnelActions.setVehicleForTrade(null));
  };
  useEffect(() => {
    setstep(tradeStep?.step);
  }, [tradeStep]);
  const tabBarIcon = [
    <FillFavorite
      width={FONT_SIZE.x5Large}
      height={FONT_SIZE.x5Large}
      color={Colors.white}
    />,
    <MarketPlaceIcon
      width={FONT_SIZE.x5Large}
      height={FONT_SIZE.x5Large}
      color={Colors.white}
    />,
  ];
  return (
    <View style={styles.container}>
      {step === 'trade-In' || (
        <TabBar
          tabList={tabBarIcon}
          width={50}
          type={'tradePurchase'}
          onTabPress={onTabPress}
        />
      )}

      <View style={styles.container}>
        {step === 'trade-In' ? (
          <Garage
            navigation={navigation}
            vehicle_with_trade={vehicle_with_trade}
            selectedVehicle={selectedVehicle}
            onpress={(item) => {
              onpress(item);
            }}
          />
        ) : step === 'shop' ? (
          <>
            {selected === 0 ? (
              <Garage
                navigation={navigation}
                vehicle_with_trade={vehicle_with_trade}
                selectedVehicle={selectedVehicle}
                onpress={(item) => {
                  onpress(item);
                }}
              />
            ) : (
              <Listing From={'TradePurchase'} />
            )}
          </>
        ) : (
          <Loader loading={true} />
        )}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {flex: 1},

  tabBarLabelText: {
    color: Colors.lightText,
    fontFamily: Fonts.bold,
  },
  tabBarLabelFocusedText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
  },

  listingContainer: {paddingBottom: '100%'},
});

export default ShopAndTradeIn;
