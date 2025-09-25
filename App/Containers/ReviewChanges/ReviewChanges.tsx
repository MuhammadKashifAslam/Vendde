import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  FunnelHeader,
  GradientButton,
  Loader,
  ReviewNeededComp,
} from '../../Components';
import {
  CONSIGNFUNNELLIST,
  FONT_SIZE,
  SELLFUNNELLIST,
  TRADEFUNNELLIST,
} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

const ListingAgreement = ({navigation, route}) => {
  const isTradePurchse = useRef(
    route?.params?.from === ROUTE.TRADEPURCHASE
  ).current;

  const dispatch = useDispatch();
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade?.data
  );

  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade?.data
  );
  const garageDataAgreement = useSelector(
    (state: IState) => state?.vehicle?.GetOrderFunnelByGarageAndFunnelType?.data
  );
  const tradeOrderFunnelData = useSelector(
    (state: IState) => state?.vehicle?.getOrderFunnelDetailById
  );

  const userPaymentData = useSelector(
    (state: IState) =>
      state?.vehicle?.getOrderFunnelDetailById?.data?.agreement
        ?.orderPaymentDetail
  );

  const agreement = useSelector(
    (state: IState) => state?.vehicle?.getOrderFunnelDetailById?.data
  );

  const [resubmitData, setresubmitData] = useState({});

  const originalPaymentData = useSelector(
    (state: IState) =>
      state?.vehicle?.getOrderFunnelDetailById?.data?.paymentDetail
  );

  const approvedPaymentData = useSelector(
    (state: IState) =>
      state?.vehicle?.getOrderFunnelDetailById?.data?.agreement
        ?.approvalOrderPaymentDetail
  );

  const isLoading = useSelector(
    (state: IState) =>
      state?.vehicle?.GetOrderFunnelByGarageAndFunnelType?.loading
  );
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const [isCompeleted, setIsCompleleted] = useState(route?.params?.isCompleted);
  const [price, setprice] = useState('');
  const helpingData = useRef({
    isSellFunnel: route?.params?.from === ROUTE.FunnelsBillOfSale,
    stepList:
      route?.params?.from === ROUTE.FunnelsBillOfSale
        ? SELLFUNNELLIST
        : CONSIGNFUNNELLIST,
    from: route?.params?.from,
  }).current;

  useEffect(() => {
    setresubmitData(isTradePurchse ? originalPaymentData : userPaymentData);
  }, [originalPaymentData, userPaymentData]);

  useEffect(() => {
    let payload = {
      funnelTypeId: vehicle_Data?.orderFunnel?.orderFunnelTypeId,
      garageId: vehicle_Data?.garageId,
    };
    let newPayload = {
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
      // garageId: vehicle_Data?.garageId,
    };
    let tradePurchasePayload = {
      orderFunnelId: vehicleForTrade
        ? vehicleForTrade?.orderFunnel?.orderFunnelId
        : myVehicleForTrade?.orderFunnel?.orderFunnelId,
    };
    if (isTradePurchse) {
      dispatch(
        VehicleActions.getOrderFunnelDetailByIdRequest(tradePurchasePayload)
      );
    } else {
      // dispatch(VehicleActions.getOrderFunnelDetailByIdRequest(newPayload));
      dispatch(
        VehicleActions.GetOrderFunnelByGarageAndFunnelTypeRequest(
          isTradePurchse ? tradePurchasePayload : payload
        )
      );
    }
  }, []);

  useEffect(() => {
    let sellerEstimatedPrice = isCompeleted
      ? garageDataAgreement?.agreement?.dealerEstimatedPrice
      : helpingData.isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    setprice(`${getCommaSeparatedValue(sellerEstimatedPrice)}`);
  }, [garageDataAgreement?.agreement?.dealerEstimatedPrice]);

  const onTradePurchasePress = () => {
    dispatch(FunnelActions.setTradeStep('Bill of Sale'));
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: ROUTE.TRADEPURCHASE,
      params: {
        from: ROUTE.REVIEWCHANGES,
        isCompleted: true,
        ...(isTradePurchse && approvedPaymentData?.estimatedTradinInPrice
          ? {price: approvedPaymentData?.estimatedTradinInPrice}
          : null),
      },
    });
  };

  const onConfirmContinuePressed = () => {
    let type = vehicle_Data?.orderFunnel?.orderFunnelTypeId;
    type === 2
      ? navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.FunnelsBillOfSale,
          params: {
            from: helpingData.from,
            isCompleted: true,
          },
        })
      : type === 3
      ? navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.ListingAgreement,
          params: {
            from: helpingData.from,
            isCompleted: true,
          },
        })
      : '';
  };

  return (
    <View style={styles.container}>
      {isTradePurchse ? (
        <FunnelHeader
          isTrade
          goBack={navigation.goBack}
          navigation={navigation}
          price={approvedPaymentData?.estimatedTradinInPrice}
          from={ROUTE.REVIEWCHANGES}
          headerTitle={'Purchase order'}
          firstItem={myVehicleForTrade}
          firstItemLoader={myVehicleForTrade?.loading}
          secondItemLoader={vehicleForTrade?.loading}
          secondItem={vehicleForTrade}
          step={'Review Changes'}
          stepList={TRADEFUNNELLIST}
        />
      ) : (
        <FunnelHeader
          goBack={navigation.goBack}
          navigation={navigation}
          headerTitle={
            isTradePurchse
              ? 'Purchase Order'
              : helpingData?.isSellFunnel
              ? 'Sell'
              : 'Consign'
          }
          price={price}
          firstItem={vehicle_Data}
          step={'Review Changes'}
          stepList={helpingData.stepList}
        />
      )}
      <ScrollView contentContainerStyle={LISTPADDINGBOTTOM}>
        <Text style={styles.note}>
          Please review the changes made to your deal.
        </Text>
        {isLoading || tradeOrderFunnelData.loading ? (
          <Loader loading={isLoading || tradeOrderFunnelData.loading} />
        ) : (
          <View style={styles.dataWrapper}>
            <ReviewNeededComp
              isTradePurchse={isTradePurchse}
              from={route?.params?.from}
              title={'Original'}
              oldjust={true}
            />
            <ReviewNeededComp
              isTradePurchse={isTradePurchse}
              from={route?.params?.from}
              title={'Vendde Approved at'}
              oldjust={false}
            />

            <GradientButton
              titleStyle={styles?.buttonText}
              title={'Accept Changes'}
              onPress={
                isTradePurchse ? onTradePurchasePress : onConfirmContinuePressed
              }
              style={styles.button}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  containerSmall: {
    alignItems: 'center',
    paddingTop: '5%',
    flexDirection: 'row',
    alignSelf: 'center',
    width: responsiveWidth(90),
  },
  linearGradient: {
    marginBottom: '7%',
  },
  headerContainerSmall: {
    paddingVertical: '2%',
    flexDirection: 'row',
    height: responsiveFontSize(4.5),
    justifyContent: 'flex-end',
    width: responsiveWidth(60),
    alignSelf: 'flex-end',
  },
  headerRowText: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    alignSelf: 'center',
  },
  button: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginTop: responsiveFontSize(8),
    ...BORDERRADIUSNew,
  },
  note: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    marginHorizontal: responsiveWidth(5),
    marginVertical: '9%',
  },
  dataWrapper: {},
  data: {
    backgroundColor: Colors.optionsView,
    width: '98%',
    alignSelf: 'center',
    overFlow: 'hidden',
    paddingBottom: '8%',
    ...BORDERRADIUS,
    // height: responsiveFontSize(24),
  },
  heading: {
    width: responsiveWidth(37),

    fontSize: FONT_SIZE.small,
    color: Colors.white,
  },
  textContainer: {
    justifyContent: 'space-between',
    width: responsiveWidth(50),
    marginRight: responsiveWidth(2.5),
    flexDirection: 'row',
  },
  original: {
    width: responsiveWidth(25),
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    marginLeft: responsiveWidth(1),
    color: Colors.white,
  },
  new: {
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    color: Colors.lightOrange,
    width: responsiveWidth(30),
  },
  mainHeaderView: {
    height: responsiveFontSize(5),
    backgroundColor: Colors?.primaryBorderColor,
    borderTopRightRadius: responsiveFontSize(1),
    borderTopLeftRadius: responsiveFontSize(1),
  },
  buttonText: {
    textTransform: 'capitalize',
  },
});

export default ListingAgreement;
