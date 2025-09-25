import React, {useCallback, useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, Loader, SettingOptionCard} from '../../Components';
import {currentDate, FONT_SIZE} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {Valuation_Type_List} from '../../Constants/MetaData';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {
  cloneDeep,
  getConsignEligiblePrice,
  isConsignAllowed,
  keyExtractor,
} from '../../Utilities';

export const GetValuationsValue = ({navigation}: any) => {
  const dispatch = useDispatch();
  const callApiToGetData = useRef(true);

  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );

  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const GetValuation = useSelector(
    (state: IState) => state?.vehicle?.GetValuation
  );

  const addVehicleFrom = useSelector(
    (state: IState) => state.vehicle.addVehicleFrom
  );

  const [valuationType, setValuationType] = useState(
    cloneDeep(Valuation_Type_List)
  );
  const [valuationTypeFromFunnel, setvaluationTypeFromFunnel] = useState([
    cloneDeep(Valuation_Type_List[1]),
  ]);
  const goToNextScreen = (item: any) => {
    let isDealMessy = item?.price ? false : true;

    if (addVehicleFrom?.data === ROUTE.TRADEPURCHASE) {
      const payload = makePayLoad();
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.ValuationStep2Confirmation,
        params: {
          from: item?.title,
          payload: payload,
        },
      });
      return;
    } else {
      if (item?.id === 1) {
        if (isDealMessy) {
          return;
        }
        const payload = makePayLoad();
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.ValuationStep2Confirmation,
          params: {
            from: item?.title,
            payload: payload,
          },
        });
        return;
      }
      if (item?.id === 2) {
        if (isDealMessy) {
          return;
        }
        const payload = makePayLoad();
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.ValuationStep2Confirmation,
          params: {
            from: item?.title,
            payload: payload,
          },
        });
      }

      if (item?.id === 3) {
        if (isDealMessy) {
          return;
        }
        const payload = makePayLoad();
        navigation.navigate(ROUTE.VehicleModal, {
          screen: ROUTE.ValuationStep2Confirmation,
          params: {
            from: item?.title,
            payload: payload,
          },
        });
      }

      if (item?.id === 4) {
        const payload = makePayLoad();
        dispatch(
          VehicleActions.addGarageValuationRequest(payload, ROUTE.MYCARS)
        );
      }
    }
  };

  const makePayLoad = () => {
    let payload = {
      estimationCalculatedDate: currentDate(),
      garageAssociatedUserId: funnelMuver?.userId,
      consignEligiblePrice: getConsignEligiblePrice(
        vehicle_Data,
        valuationType?.length && valuationType[2].price
      ),
      consignListingPrice: GetValuation?.data?.result?.calculatedEstimatedPrice,
      garageId: vehicle_Data?.garageId,
      tradeInEstimatedPrice: valuationType?.length && valuationType[1].price,
      sellEstimatedPrice: valuationType?.length && valuationType[0].price,
      consignEstimatedPrice: valuationType?.length && valuationType[2].price,
    };
    return payload;
  };

  const renderItem = ({item}: any) => {
    return (
      <SettingOptionCard
        item={item}
        customPriceStyle={styles?.customPriceStyle}
        containerStyle={styles.containerStyle}
        seperatorWidth={styles.seperatorWidth}
        detailStyle={styles.detailStyle}
        titleStyle={styles?.titleStyle}
        onPress={goToNextScreen}
        from={ROUTE.GetValuationScreen}
      />
    );
  };
  useEffect(() => {
    if (!GetValuation?.data?.result) {
      if (callApiToGetData.current) {
        let data = {
          vin: vehicle_Data?.vin?.toUpperCase(),
          color: vehicle_Data?.exteriorColor,
          cylinders: vehicle_Data?.cylinders,
          displacement: vehicle_Data?.displacement,
          makeName: vehicle_Data?.makeName,
          milage: vehicle_Data?.milage,
          milageUnit: vehicle_Data?.milageUnit,
          modelName: vehicle_Data?.modelName,
          year: vehicle_Data?.year,
          garageId: vehicle_Data?.garageId,
          demageEstimatedAmount: vehicle_Data?.estimatedDamageAmount,
          bodyType: vehicle_Data?.bodyType,
          isMember: true,
        };
        dispatch(
          VehicleActions.getValuationRequest(
            data,
            funnelMuver?.userId,
            null,
            vehicle_Data
          )
        );
        callApiToGetData.current = false;
      }

      return;
    }

    if (GetValuation?.data?.result !== 0) {
      if (addVehicleFrom?.data === ROUTE.TRADEPURCHASE) {
        const newArr = valuationTypeFromFunnel.map((item, index) => {
          if (index === 0) {
            item.price = GetValuation?.data?.result?.tradeEstimatedPrice;
          }
          return item;
        });
        setvaluationTypeFromFunnel([...newArr]);
      } else {
        const newArr = valuationType.map((item: any, index: any) => {
          if (addVehicleFrom?.data === ROUTE.TRADEPURCHASE) {
            if (index === 0) {
              item.price = GetValuation?.data?.result?.tradeEstimatedPrice;
            }
          } else {
            // if (item.price === '') {
            // }
            //removed this condition
            if (index === 0) {
              item.price = GetValuation?.data?.result?.sellEstimatedPrice;
              item.disabled = !userManagement?.isSellEnabled;
            } else if (index === 1) {
              item.price = GetValuation?.data?.result?.tradeEstimatedPrice;
              item.disabled = !userManagement?.isTradeEnabled;
            } else if (index === 2) {
              item.price = GetValuation?.data?.result?.consignEstimatedPrice;
              item.disabled =
                !userManagement?.isConsignEnabled ||
                isConsignAllowed(
                  GetValuation?.data?.result?.consignEstimatedPrice
                );
            }
          }

          return item;
        });
        setValuationType([...newArr]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [GetValuation?.data]);

  const removeValuationValue = () => {
    dispatch(VehicleActions.getValuationSuccess(null));
    dispatch(VehicleActions.addVehicleFromRequest(''));
  };
  useEffect(() => {
    //to remove values from redux
    return removeValuationValue;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goBack = useCallback(() => {
    if (addVehicleFrom?.data === ROUTE.TRADEPURCHASE) {
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.TRADEPURCHASE,
      });
    } else {
      // navigation.navigate(ROUTE.TRADEPURCHASE);
      navigation.navigate(ROUTE.MYCARS);
    }
    dispatch(VehicleActions.getValuationSuccess(null));
  }, []);

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={GetValuation?.loading} />
      <Header
        title={'VALUATION'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        onBackPress={goBack}
      />

      <FlatList
        style={styles?.flatListStyle}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={LISTPADDINGBOTTOM}
        data={
          addVehicleFrom?.data === ROUTE.TRADEPURCHASE
            ? valuationTypeFromFunnel
            : valuationType
        }
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },

  detailStyle: {
    lineHeight: responsiveHeight(2),
    color: Colors.halfWhite,
    width: '90%',
    fontSize: responsiveFontSize(1.5),
    textAlign: 'left',
    marginHorizontal: '5%',
    bottom: responsiveHeight(3),
    fontFamily: Fonts.regular,
  },
  longtextstyle: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.8),
    fontFamily: Fonts.light,
    textAlign: 'center',
    marginTop: responsiveHeight(4),
    marginBottom: responsiveHeight(2),
  },
  flatListStyle: {
    marginTop: responsiveHeight(6),
  },
  containerStyle: {
    backgroundColor: 'rgba(82,82,82,0.2)',
    height: responsiveFontSize(16),
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingVertical: '1%',
    margin: '1%',
    ...BORDERRADIUSNew,
  },
  seperatorWidth: {
    height: responsiveHeight(0.3),
    width: '20%',
    ...BORDERRADIUS,
    marginHorizontal: '5%',
    backgroundColor: Colors?.NewPrimaryColor,
    marginTop: responsiveHeight(2),
  },
  titleStyle: {
    color: Colors.white,
    textTransform: 'uppercase',
    textAlign: 'right',
    marginTop: responsiveHeight(1),
  },

  disabledCards: {
    opacity: 0.2,
  },
  headerColor: {
    backgroundColor: '#242227',
  },
  customPriceStyle: {
    fontSize: FONT_SIZE.x2Large,
    textAlign: 'left',
    width: responsiveWidth(86),
  },
});
