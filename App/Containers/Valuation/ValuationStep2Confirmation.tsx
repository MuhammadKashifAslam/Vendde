import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  GradientButton,
  Header,
  ImageBackground,
  Loader,
  ValuationVehicleCard,
} from '../../Components';
import {FONT_SIZE, IOS} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {
  cloneDeep,
  getCommaSeparatedValue,
  isEmptyObject,
} from '../../Utilities';

const ValuationStep2Confirmation = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const marketCheckValueRange = useSelector(
    (state: IState) => state?.vehicle?.marketCheckValueRange
  );

  const from = route?.params?.from;
  const payloadFunction = route?.params?.payload;
  const [valuationEstimatedPrice, setvaluationEstimatedPrice] = useState('');
  const [lowerRange, setLowerRange] = useState(' ');
  const [highRange, setHighRange] = useState(' ');
  const [eligibleToReceive, seteligibleToReceive] = useState('');
  const [marketPlaceValue, setMarketPlaceValue] = useState(0);
  const [exceptionCase, setExceptionCase] = useState('');
  const [eligibleAmount, setEligibleAmount]: any = useState(0);
  const garageValuation = useSelector(
    (state: IState) => state?.vehicle?.garageValuation
  );

  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );
  const addVehicleFrom = useSelector(
    (state: IState) => state.vehicle.addVehicleFrom
  );

  useEffect(() => {
    const estmatedPrice =
      from === 'SELL'
        ? payloadFunction?.sellEstimatedPrice ||
          vehicle_Data?.garageValuation?.sellEstimatedPrice + ''
        : from === 'Trade'
        ? payloadFunction?.tradeInEstimatedPrice ||
          vehicle_Data?.garageValuation?.tradeInEstimatedPrice + ''
        : payloadFunction?.consignEstimatedPrice ||
          vehicle_Data?.garageValuation?.consignEstimatedPrice + '';
    setMarketPlaceValue(estmatedPrice);
    const eligiblePrice =
      estmatedPrice - (vehicle_Data?.lienAmount ? vehicle_Data?.lienAmount : 0);
    setEligibleAmount(eligiblePrice);
    if (Math.sign(eligiblePrice) === -1) {
      seteligibleToReceive(`-$${getCommaSeparatedValue(eligiblePrice * -1)}`);
    } else {
      seteligibleToReceive(`$${getCommaSeparatedValue(eligiblePrice)}`);
    }
    setvaluationEstimatedPrice(`$${getCommaSeparatedValue(estmatedPrice)}`);
  }, []);

  useEffect(() => {
    dispatch(VehicleActions.marketCheckValueRangeRequest());
  }, []);

  useEffect(() => {
    if (marketCheckValueRange?.data) {
      if (marketPlaceValue >= 500 && marketPlaceValue <= 5000) {
        setExceptionCase('Not Available');
        return;
      } else {
        marketCheckValueRange?.data.map((item: any) => {
          if (
            marketPlaceValue >= item?.marketcheckValueStart &&
            marketPlaceValue <= item?.marketcheckValueEnd
          ) {
            let PercentageListingPrice =
              (item?.listingPricePercentage / 100) *
              payloadFunction?.consignListingPrice;
            let finalLisitingPrice =
              payloadFunction?.consignListingPrice - PercentageListingPrice;
            setLowerRange(
              `$${getCommaSeparatedValue(Math.ceil(finalLisitingPrice))}`
            );
            setHighRange(
              `$${getCommaSeparatedValue(
                Math.ceil(payloadFunction?.consignListingPrice)
              )}`
            );
          }
        });
      }
    }
  }, [marketCheckValueRange?.data]);

  const goTONextScreen = () => {
    if (addVehicleFrom?.data === ROUTE.TRADEPURCHASE) {
      let getGarageData = {
        garageId: vehicle_Data?.garageId ? vehicle_Data?.garageId : 0,
        Status: 'myVehicleForTrade',
      };
      const newpayload = payloadFunction && payloadFunction;
      dispatch(
        VehicleActions.addGarageValuationRequest(
          newpayload,
          ROUTE.TRADEPURCHASE,
          ROUTE.TRADEPURCHASE,
          getGarageData
        )
      );
      return;
    } else {
      if (from === 'SELL') {
        let data = cloneDeep(vehicle_Data);
        data.garageValuation = payloadFunction && payloadFunction;
        const newpayload = payloadFunction && payloadFunction;
        dispatch(
          VehicleActions.addGarageValuationRequest(
            newpayload,
            ROUTE.DELIVERYPREFERENCE,
            ROUTE.FunnelsBillOfSale //from screen
          )
        );
        setTimeout(() => {
          dispatch(VehicleActions.addVehicleField(data));
        }, 1);
        return;
      }
      if (from === 'Trade') {
        const newpayload = payloadFunction && payloadFunction;
        let getGarageData = {
          garageId: vehicle_Data?.garageId ? vehicle_Data?.garageId : 0,
          Status: 'myVehicleForTrade',
        };

        dispatch(
          VehicleActions.addGarageValuationRequest(
            newpayload,
            ROUTE.TRADEPURCHASE,
            '',
            // ROUTE.ValuationStep2Confirmation //from screen
            getGarageData
          )
        );

        return;
      } else {
        let data = cloneDeep(vehicle_Data);
        data.garageValuation = payloadFunction && payloadFunction;
        const payload = payloadFunction && payloadFunction;
        dispatch(VehicleActions.addVehicleField(data));

        if (!isEmptyObject(funnelMuver)) {
          dispatch(
            VehicleActions.addGarageValuationRequest(
              payload,
              ROUTE.DELIVERYPREFERENCE, //go to screen
              ROUTE.CONSIGNFUNNEL // from screen
            )
          );

          return;
        } else {
          dispatch(
            VehicleActions.addGarageValuationRequest(
              payloadFunction,
              ROUTE.VALUATIONSCREEN,
              ROUTE.ValuationStep2Confirmation
            )
          );
          return;
        }
      }
    }
  };
  return (
    <View style={styles.container}>
      <Header
        onBackPress={navigation.goBack}
        title={from + ''}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
      />
      <Loader
        fullScreen
        type="positionAbsolute"
        loading={marketCheckValueRange?.loading}
      />
      <ScrollView
        contentContainerStyle={LISTPADDINGBOTTOM}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles?.mainView}>
          <ValuationVehicleCard
            exceptionCase={exceptionCase}
            lowerRange={lowerRange}
            highRange={highRange}
            from={from}
            title={'Vehicle Valuation'}
            price={valuationEstimatedPrice}
            description={
              from === 'SELL'
                ? 'This represents the value that has been attributed to your vehicle.\n\nSelling directly to Vendde is the fastest way to secure this valuation. Payment will be processed once you’ve successfully sold your vehicle.'
                : from === 'Trade'
                ? 'This represents the value that has been attributed to your vehicle.\n\nYou will benefit from a further reduction of provincial sales tax towards the vehicle that you’ve chosen to purchase.'
                : `This represents the value that has been attributed to your vehicle.`
            }
          />
          <ValuationVehicleCard
            title={'Amount Owing'}
            price={
              vehicle_Data?.lienAmount
                ? `$${getCommaSeparatedValue(vehicle_Data?.lienAmount)}`
                : 0
            }
            description={`This represents the current outstanding balance owing on your vehicle.\n\nTo get your most accurate up-to-date balance, you can request your lien payout documentation from the lender responsible for your auto loan.`}
          />
          <ValuationVehicleCard
            title={
              eligibleAmount < 0 ? 'Necessary to Pay' : 'Eligible to Receive'
            }
            price={eligibleToReceive + ' '}
            description={
              from === 'Trade' && eligibleAmount > 0
                ? 'This represents the proceeds of your transaction.\n\nWe’ll use this equity towards your next loan. This will help reduce your payment.'
                : from === 'Trade' && eligibleAmount < 0
                ? 'This represents the proceeds of your transaction. You’ll be asked to cover negative balances.'
                : eligibleAmount < 0
                ? 'This represents the proceeds of your transaction. You’ll be asked to cover negative balances.'
                : 'This represents the proceeds of your transaction.\n\nOnce your vehicle is sold, these proceeds will be deposited into your bank account.'
            }
          />
        </View>
        {/* {from === 'Consign' && (
          <ImageBackground
            source={Images?.EstimatedPrice}
            style={styles.estimatedPriceImageStyle}>
            <View style={styles?.estimatedTextView}>
              <Text style={styles?.estimatedPriceTextStyle}>
                Est. Listing Price
              </Text>
            </View>
            <View style={styles?.priceView}>
              <Text style={styles?.priceStyle}>
                {exceptionCase
                  ? exceptionCase
                  : lowerRange + '  -  ' + highRange}
              </Text>
            </View>

            <View style={styles?.percentageView}>
              <Text style={styles?.percentageStyle}>75%</Text>
              <Text style={styles?.changesStyle}>chance to sell in under</Text>
              <Text style={styles?.daysStyle}>30 Days</Text>
            </View>
          </ImageBackground>
        )} */}

        <GradientButton
          style={styles?.buttonStyle}
          title={
            from === 'SELL'
              ? 'Sell vehicle'
              : from === 'Trade'
              ? 'Trade vehicle'
              : 'Consign vehicle'
          }
          onPress={goTONextScreen}
          iconSize={responsiveFontSize(3)}
          titleStyle={styles.drawerText}
        />
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.black,
  },
  longtextstyle: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.8),
    paddingHorizontal: responsiveWidth(5),
    fontFamily: Fonts.light,
    textAlign: 'justify',
    marginTop: responsiveFontSize(5),
  },

  estimatedPriceImageStyle: {
    marginTop: responsiveFontSize(4),
    width: responsiveWidth(95),
    height: responsiveFontSize(43),
    alignSelf: 'center',
    backgroundColor: Colors.black,
  },
  percentageView: {
    width: responsiveWidth(95),
    alignSelf: 'center',
    paddingVertical: '5%',
    flex: 1.5,
    justifyContent: 'center',
  },
  mainView: {
    marginTop: responsiveFontSize(5),
  },
  estimatedTextView: {
    width: IOS ? '95%' : responsiveWidth(90),
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Colors?.statusBarLight,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  estimatedPriceTextStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
    paddingVertical: '5%',

    textTransform: 'uppercase',
  },
  priceStyle: {
    color: Colors?.white,
    textAlign: 'center',
    fontSize: FONT_SIZE?.x3Large,
    fontFamily: Fonts?.bold,
  },
  priceView: {
    flex: 2,
    width: responsiveWidth(95),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentageStyle: {
    alignSelf: 'center',
    color: Colors?.white,
    textAlign: 'center',
    fontSize: FONT_SIZE?.x2Large,
    fontFamily: Fonts?.bold,
  },
  changesStyle: {
    alignSelf: 'center',
    color: Colors?.white,
    fontSize: FONT_SIZE?.small,
    fontFamily: Fonts?.bold,
    textTransform: 'uppercase',
    marginTop: '5%',
  },
  daysStyle: {
    alignSelf: 'center',
    color: Colors?.golden,
    fontSize: FONT_SIZE?.small,
    fontFamily: Fonts?.bold,
    textTransform: 'uppercase',
  },
  drawerText: {
    fontSize: FONT_SIZE?.large,

    textTransform: 'none',
  },
  buttonStyle: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    marginTop: responsiveFontSize(10),
  },
  header: {
    backgroundColor: Colors?.black,
  },
});

export default ValuationStep2Confirmation;
