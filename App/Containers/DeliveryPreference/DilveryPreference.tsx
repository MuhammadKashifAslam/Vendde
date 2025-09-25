import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  DeliveryType,
  DropOff,
  Flinks,
  FunnelHeader,
  GradientButton,
  Loader,
  PaymentMethod,
  PreferredPickUpAddress,
} from '../../Components';
import PreferredPickUpTime from '../../Components/PreferredPickUpTime/PreferredPickUpTime';
import {
  CONSIGNFUNNELLIST,
  FONT_SIZE,
  SELLFUNNELLIST,
  paymentMethod,
  FunnelTypes,
} from '../../Constants';
import {FunnelActions} from '../../Constants/ActionNames';
import {
  afternoon,
  Dropoff,
  evening,
  morning,
  Pickup,
  Truck,
} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {cloneDeep, getCommaSeparatedValue} from '../../Utilities';

const DeliveryPreference = ({navigation, From, route}: any) => {
  const from = route?.params?.from;
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state?.user?.user);
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );
  const addFunnel = useSelector((state: IState) => state?.funnel?.addFunnel);
  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );

  const [Address, setAddress] = useState([
    {
      id: 1,
      title: 'Home ',
      checked: false,
    },
    {
      id: 2,
      title: 'Work ',
      checked: false,
    },
    {
      id: 3,
      title: 'Alternate ',
      checked: false,
    },
  ]);

  const [price, setprice] = useState('');
  const [selectedAddress, setselectedAddress] = useState({});
  const [selectedItem, setselectedItem] = useState(1);
  const [selectedItemForTime, setselectedItemForTime] = useState(1);
  const [dropoff, setdropoff] = useState(false);
  const [priceValue, setPriceValue] = useState('');

  useState(false);

  const [DropOffCenter, setDropOffCenter]: any = useState([
    {
      id: 1,
      image: Images.kingston,
      title: 'CarOne Kingston',
      name: '775 Gardiners Rd',
      details: 'Kingston, Ontario',
      postalCode: 'K7M7H8',
      distance: '2.3 kms away',
    },

    {
      id: 2,
      image: Images.muve,
      title: 'Vendde Ottawa',
      name: '88 spadina Ave',
      details: 'Ottawa, Ontario',
      postalCode: 'K1Y2C1',
      distance: '7.8 kms away',
    },
  ]);
  const [DeliveryPre, setDeliveryPre]: any = useState([
    {
      id: 1,
      image:
        from === ROUTE.CONSIGNFUNNEL || from === ROUTE.FunnelsBillOfSale
          ? Dropoff
          : Truck,
      title:
        from === ROUTE.CONSIGNFUNNEL || from === ROUTE.FunnelsBillOfSale
          ? 'Drop Off'
          : 'Delivery',
      details:
        from === ROUTE.CONSIGNFUNNEL || from === ROUTE.FunnelsBillOfSale
          ? 'At a fullfilment centre'
          : From === 'TradePurchase'
          ? 'To your driveway'
          : 'At a fullfilment centre',
      pressed: From === 'TradePurchase' ? true : false,
    },

    {
      id: 2,
      image: Pickup,
      details:
        From === 'TradePurchase'
          ? 'At a fullfilment centre'
          : 'From your driveway',
      title: 'Pick Up',
      pressed: From !== 'TradePurchase' ? true : false,
    },
  ]);
  const [selectedDeliveryPreference, setselectedDeliveryPreference] =
    useState(2);
  const [Morning1, setMorning]: any = useState([
    {
      id: 1,
      title: 'MORNING',
      image: morning,
      icon: Images.morning,
      time: '9am-12pm',
    },
    {
      id: 2,
      title: 'AFTERNOON',
      image: afternoon,
      icon: Images.afternoon,
      time: '12pm-3pm',
    },
    {
      id: 3,
      title: 'EVENING',
      image: evening,
      icon: Images.evening,
      time: '3pm-7pm',
    },
  ]);
  const [paymentPreferedNegativeEquity, setPaymentPreferedNegativeEquity]: any =
    useState([
      {
        id: 1,
        Title: 'One-Time Cash Payment',
        description: 'Quick and simple cash transaction.',
        price: '',
      },
      {
        id: 2,
        Title: 'Short Term Loan',
        description: `12-Month Loan`,
        price: '',
        Calculatedprice: '',
      },
    ]);
  const calculateBiWeekly: any = (priceLocal: any) => {
    let amountByWeekly;
    amountByWeekly = Math.round(
      (priceLocal * (0.9 / 26)) / ((1 - (1 + 0.9 / 26)) ^ -(26 * (12 / 12)))
    );
    let newArray = paymentPreferedNegativeEquity;

    newArray[1].Calculatedprice = amountByWeekly;
    setPaymentPreferedNegativeEquity([...newArray]);
  };
  useEffect(() => {
    let lien: any = vehicle_Data?.lienAmount;

    let funnelValues: any =
      from === ROUTE.CONSIGNFUNNEL
        ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
        : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';
    let priceLocal: any =
      from === ROUTE.CONSIGNFUNNEL
        ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
        : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';

    if (lien) {
      setprice(funnelValues);
      priceLocal -= lien;
      if (priceLocal < 0) {
        const newArray = paymentPreferedNegativeEquity.map((item, index) => {
          item.price = `$${getCommaSeparatedValue(priceLocal * -1)}`;
          return item;
        });

        setPaymentPreferedNegativeEquity([...newArray]);

        setPriceValue(`${getCommaSeparatedValue(priceLocal)}`);
        calculateBiWeekly(priceLocal);
      } else {
        const newArray = paymentPrefered.map((item: any) => {
          item.price = `$${getCommaSeparatedValue(priceLocal)}`;
          return item;
        });
        setPaymentPrefered([...newArray]);
        setPriceValue(`${getCommaSeparatedValue(priceLocal)}`);
      }
    } else {
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
      setPriceValue(`${getCommaSeparatedValue(priceLocal)}`);
      if (priceLocal < 0) {
        const newArray = paymentPreferedNegativeEquity.map((item: any) => {
          item.price = `$${getCommaSeparatedValue(priceLocal * -1)}`;
          return item;
        });
        setPaymentPreferedNegativeEquity([...newArray]);
        setPriceValue(`${getCommaSeparatedValue(priceLocal)}`);
      } else {
        const newArray = paymentPrefered.map((item: any) => {
          item.price = `$${getCommaSeparatedValue(priceLocal)}`;
          return item;
        });
        setPaymentPrefered([...newArray]);
      }
    }
  }, [vehicle_Data]);
  useEffect(() => {
    if (user) {
      if (user.userAddresses) {
        const newArr = user.userAddresses.map((item: any, index: any) => {
          for (let index1 = 0; index1 < Address.length; index1++) {
            if (index === index1) {
              return (Address[index1] = {...Address[index1], ...item});
            }
          }
        });
        setAddress([...newArr]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  useEffect(() => {
    if (Address) {
      const newArr = Address.map((item: any) => {
        if (
          item?.street !== '' &&
          item?.province !== '' &&
          item?.postalCode !== ''
        ) {
          if (item?.addressType === 1) {
            item.checked || (item.checked = true);
            setselectedAddress(item);
          } else {
            item.checked = false;
          }
        }
        return item;
      });
      setAddress([...newArr]);
    }
  }, []);

  const onPressHandlerForTick = (color: any) => {
    const newAddress = cloneDeep(Address);
    const newArr = newAddress.map((item: any) => {
      if (item?.addressType === color?.id) {
        item.checked || (item.checked = true);
        setselectedAddress(item);
      } else {
        item.checked = false;
      }
      return item;
    });
    setAddress([...newArr]);
  };

  const onPressForDeliveryPref = (color: any) => {
    setdropoff(!dropoff);
    const newArr = DeliveryPre.map((item: any) => {
      if (item?.id === color?.id) {
        if (color?.id === 1) {
          item.pressed || (item.pressed = false);
          setdropoff(false);
          setselectedDeliveryPreference(1);
        }
        if (color?.id === 2) {
          item.pressed || (item.pressed = true);
          setselectedDeliveryPreference(2);
          setdropoff(false);
        }
      } else {
        item.pressed = false;
      }
      return item;
    });
  };

  let dataForSaveOrderFunnel = {
    orderFunnelId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
          : 0
        : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        : 0,
    garageId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? vehicleForTrade?.data?.garageId
          ? vehicleForTrade?.data?.garageId
          : 0
        : myVehicleForTrade?.data?.garageId
        ? myVehicleForTrade?.data?.garageId
        : 0,
    tradeInGarageId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? myVehicleForTrade?.data?.garageId
          ? myVehicleForTrade?.data?.garageId
          : null
        : vehicleForTrade?.data?.garageId
        ? vehicleForTrade?.data?.garageId
        : null,
    ListingMuverId: vehicleForTrade?.data?.listedBy
      ? vehicleForTrade?.data?.listedBy
      : vehicleForTrade?.data?.approvedById,
    orderFunnelTypeId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
          ? vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
          : 0
        : myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
        : 0,
    stepNumber: 6,
    IsCompleted: false,
    associatedMuverId: funnelMuver?.userId,
    orderDetailUserAddress: [
      selectedDeliveryPreference === 1
        ? {
            street: '88 spadina Ave',
            city: 'Canada',
            province: 'Ottawa, Ontario',
            postalCode: '0000000',
            dropOffCentreType: selectedItem,
            deliveryPreferenceType: selectedDeliveryPreference,
            addressType: selectedDeliveryPreference,
            orderFunnelId:
              vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
              FunnelTypes.Purchase
                ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
                  ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
                  : 0
                : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
                ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
                : 0,
          }
        : {
            street: selectedAddress?.street,
            city: selectedAddress?.city,
            province: selectedAddress?.province,
            postalCode: selectedAddress?.postalCode,
            pickUpTimeType: selectedItemForTime,
            pickUpAddressType: selectedAddress?.id,
            deliveryPreferenceType: selectedDeliveryPreference,
            addressType: selectedDeliveryPreference,
            orderFunnelId:
              vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
              FunnelTypes.Purchase
                ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
                  ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
                  : 0
                : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
                ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
                : 0,
          },
    ],
  };
  let getGarageData = {
    garageId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? !vehicleForTrade?.data?.tradeInGarageId
          ? vehicleForTrade?.data?.garageId
          : vehicleForTrade?.data?.tradeInGarageId
        : myVehicleForTrade?.data?.garageId
        ? myVehicleForTrade?.data?.garageId
        : 0,
    Status:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? !vehicleForTrade?.data?.tradeInGarageId
          ? 'vehicleForTrade'
          : 'myVehicleForTrade'
        : 'myVehicleForTrade',
  };

  const onContinuePressed = () => {
    let sellFunnel = from === ROUTE.FunnelsBillOfSale;
    let payLoad = dataForSaveOrderFunnel;

    payLoad.orderFunnelId = vehicle_Data?.orderFunnel?.orderFunnelId;
    payLoad.garageId = vehicle_Data?.garageId;
    payLoad.orderFunnelTypeId = sellFunnel ? 2 : 3;
    payLoad.isCompleted = false;
    payLoad.stepNumber = 2;

    payLoad.orderDetailUserAddress[0].orderFunnelId =
      vehicle_Data?.orderFunnel?.orderFunnelId;
    let fromScreen = sellFunnel ? ROUTE.FunnelsBillOfSale : ROUTE.CONSIGNFUNNEL;

    dispatch(
      FunnelActions.addFunnelRequest(
        payLoad,
        ROUTE.DOCUMENTSUPLOAD,
        {},
        fromScreen
      )
    );
  };
  const [paymentPrefered, setPaymentPrefered] = useState([
    {
      id: 0,
      Title: 'One-Time Cash Deposit',
      description: 'Quick and simple cash transaction.',
      price: '',
    },
  ]);
  const onContinueTradePresser = () => {
    let payload = {
      detailId: vehicleForTrade?.data?.orderFunnel?.orderFunnelId
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
        : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId,
    };

    dispatch(FunnelActions.orderRequiredDetailRequest(payload));
    dispatch(
      FunnelActions.saveOrderFunnelRequest({
        dataForSaveOrderFunnel,
        getGarageData,
      })
    );
  };

  const goBack = () => {
    navigation.navigate(ROUTE.MYCARS);
  };

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={addFunnel?.loading} />
      {From === 'TradePurchase' || (
        <>
          <FunnelHeader
            goBack={goBack}
            headerTitle={
              from === ROUTE.CONSIGNFUNNEL || from === ROUTE.GetValuationsValue
                ? 'Add to market'
                : 'Sell'
            }
            from={from}
            navigation={navigation}
            price={price}
            firstItem={vehicle_Data}
            step={'Payment & Delivery'}
            stepList={
              from === ROUTE.FunnelsBillOfSale
                ? SELLFUNNELLIST
                : CONSIGNFUNNELLIST
            }
          />
        </>
      )}
      <ScrollView
        keyboardShouldPersistTaps={'handled'}
        contentContainerStyle={styles?.listPaddingBottom}>
        <Text style={styles.confirmTradeText}>
          {From === 'TradePurchase' ? paymentMethod?.TradePurchase : null}
        </Text>
        {From !== 'TradePurchase' && (
          <View style={styles.textView}>
            <Text style={[styles.text, styles.colorChange]}>
              Connect your payment
            </Text>
            <Text style={styles.middleTextStyle}>
              {paymentMethod?.connectPayment}
            </Text>
          </View>
        )}

        {From !== 'TradePurchase' && priceValue !== '' && (
          <PaymentMethod
            paymentPrefered={
              priceValue > '0' ? paymentPrefered : paymentPreferedNegativeEquity
            }
          />
        )}
        {From !== 'TradePurchase' && priceValue !== '' && (
          <Flinks
            isConnected={true}
            style={styles?.flinkStyle}
            flinksContainer={styles?.flinksContainer}
          />
        )}
        {priceValue !== '' && (
          <DeliveryType
            From={from}
            DeliveryPre={DeliveryPre}
            onPressForDeliveryPref={onPressForDeliveryPref}
          />
        )}

        {dropoff && priceValue !== '' ? (
          <DropOff
            from={from}
            DropOffCenter={DropOffCenter}
            selectedItem={selectedItem}
            setselectedItem={setselectedItem}
          />
        ) : (
          priceValue !== '' && (
            <View style={styles.viewOfPickUpAddress}>
              <PreferredPickUpAddress
                from={From}
                user={user}
                Addresses={Address}
                onPressHandlerForTick={onPressHandlerForTick}
                selectedItem={selectedItem}
              />
              <PreferredPickUpTime
                from={From}
                list={Morning1}
                setselectedItemForTime={setselectedItemForTime}
                selectedItemForTime={selectedItemForTime}
              />
            </View>
          )
        )}

        {priceValue !== '' && (
          <View style={styles.savaAndContinuButton}>
            <GradientButton
              onPress={
                From === 'TradePurchase'
                  ? onContinueTradePresser
                  : onContinuePressed
              }
              titleStyle={styles.buttonTitle}
              style={styles.submitButton}
              title={
                From === 'TradePurchase' ? 'Save & Continue' : 'Go to Documents'
              }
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

  buttonTitle: {
    fontFamily: Fonts?.bold,
    fontSize: responsiveFontSize(2),
    color: Colors.white,
    textTransform: 'none',
  },
  confirmTradeText: {
    paddingHorizontal: '5%',
    color: Colors.white,
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts.regular,
    paddingTop: responsiveHeight(2),
  },
  middleTextStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
    color: Colors.InfoStyleNew,
    paddingVertical: responsiveHeight(2.5),
    paddingHorizontal: responsiveWidth(2),
    lineHeight: responsiveFontSize(1.8),
  },
  flinksContainer: {
    width: responsiveWidth(88),
  },

  textView: {
    paddingHorizontal: responsiveWidth(4),
  },
  colorChange: {
    color: Colors.white,
    marginLeft: responsiveWidth(2),
  },
  text: {
    color: Colors.primaryButton,
    fontSize: FONT_SIZE.x2Large,
    fontWeight: 'bold',
  },

  viewOfPickUpAddress: {
    width: '92%',
    alignSelf: 'center',
    paddingTop: responsiveHeight(4),
  },
  savaAndContinuButton: {
    padding: 30,
  },
  flinkStyle: {
    paddingVertical: responsiveHeight(1),
    paddingHorizontal: '0%',
  },

  submitButton: {
    marginTop: responsiveHeight(5),
    backgroundColor: Colors.primaryButton,
    width: responsiveWidth(90),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  listPaddingBottom: {
    paddingBottom: responsiveHeight(4),
  },
});

export default DeliveryPreference;
