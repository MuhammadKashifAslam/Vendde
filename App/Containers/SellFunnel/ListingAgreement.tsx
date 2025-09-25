import {cloneDeep} from '../../Utilities';
import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AggrementSignature,
  AvoideKeyBoard,
  Button,
  DigiSign,
  FunnelHeader,
  GradientButton,
  ListingAgreementCard,
  Loader,
} from '../../Components';
import {
  CONSIGNFUNNELLIST,
  currentDate,
  listingAggrementList,
  SELLFUNNELLIST,
} from '../../Constants';
import {
  FunnelActions,
  UserActions,
  VehicleActions,
} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue, getInitials} from '../../Utilities';

const ListingAgreement = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const from: any = route?.params?.from;
  const isCompleted: any = route?.params?.isCompleted;
  const refRBSheet: any = useRef(null);
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );

  const muverDetails = useSelector(
    (state: IState) => state?.vehicle?.muverDetails
  );
  const checkOnfidoResult = useSelector(
    (state: IState) => state?.user?.checkOnfidoResult
  );
  const getOnfidoStatus = useSelector(
    (state: IState) => state?.user?.getOnfidoStatus
  );
  const [price, setprice]: any = useState('');

  const garageDataAgreement = useSelector(
    (state: IState) =>
      state?.vehicle?.GetOrderFunnelByGarageAndFunnelType?.data?.agreement
  );

  const [Signature, setSignature]: any = useState(null);
  const user = useSelector((state: IState) => state?.user?.user);

  let vehicleData: any = `${vehicle_Data?.vin}, ${vehicle_Data?.year}, ${vehicle_Data?.makeName}, ${vehicle_Data?.modelName}, ${vehicle_Data?.milage} ${vehicle_Data?.milageUnit}`;

  const inputfieldValue: any = useRef(
    getInitials(user?.firstName, user?.lastName)
  ).current;
  const agreement: any = vehicle_Data?.agreement;
  const [List, setList]: any = useState([]);
  const GoToNextScreen = () => {
    let sellFunnel: any = from === ROUTE.FunnelsBillOfSale;
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: ROUTE.FunnelsBillOfSale,
      params: {
        inputfieldValue,
        from: sellFunnel ? ROUTE.FunnelsBillOfSale : ROUTE.CONSIGNFUNNEL,
        isCompleted: isCompleted,
        Signature: Signature,
      },
    });
  };

  useEffect(() => {
    if (agreement) {
      let payload = {
        detailId: vehicle_Data?.orderFunnel?.orderFunnelId,
      };
      dispatch(FunnelActions.orderRequiredDetailRequest(payload));
    } else {
      dispatch(FunnelActions.orderRequiredDetailSuccess([]));
    }
  }, []);

  useEffect(() => {
    dispatch(UserActions.userdetailRequest());
  }, []);
  const keyExtractor = (index: any) => index.toString();

  useEffect(() => {
    let id =
      vehicle_Data?.garageValuation?.garageAssociatedUserId ||
      funnelMuver?.userId;

    if (id) {
      dispatch(VehicleActions.getMuversDetailsByIdRequest(id));
    }
    let reviewChanges = isCompleted;

    let lien = vehicle_Data?.lienAmount;
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;
    let funnelValues = reviewChanges
      ? garageDataAgreement?.dealerEstimatedPrice
      : isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;

    let sellerEstimatedPrice = reviewChanges
      ? garageDataAgreement?.dealerEstimatedPrice
      : isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    if (lien) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      sellerEstimatedPrice -= lien;
      // onNumberChange(sellerEstimatedPrice + '', setIsLienAmount);
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
    } else {
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
    }
  }, []);

  useEffect(() => {
    let deliveryDate = currentDate().add(30, 'days').format('DD/MM/YYYY');
    let deliveryMonth = currentDate().add(30, 'days').format('MMMM');

    let muverName = muverDetails
      ? muverDetails?.data?.firstName + ' ' + muverDetails?.data?.lastName
      : 'Loading ...';
    setList(
      cloneDeep(
        listingAggrementList(
          muverName,
          deliveryDate,
          deliveryMonth,
          vehicleData
        )
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [muverDetails?.data]);

  const getDisabled = () => {
    let value = false;
    List.map((item: any) => {
      if (item?.initialShow === false) {
        value = true;
      }
    });
    return value;
  };
  const openRBSheet = () => {
    if (user?.userSignature) {
      setSignature(user?.userSignature);
    } else {
      refRBSheet.current.open();
    }
  };
  const goBack = () => {
    refRBSheet.current.close();
  };
  const onTap = (item?: any) => {
    const newList = List.map((listItem?: any) => {
      if (listItem.id === item.id) {
        item.initialShow = true;
      }
      return listItem;
    });

    setList([...newList]);
  };
  const onSaveSign = (sign?: any) => {
    if (!user?.userSignature) {
      dispatch(
        UserActions.uploadusersignatureRequest({
          image: sign,
          type: 7,
        })
      );
    }

    setSignature(sign);
    refRBSheet.current.close();
  };

  const renderItem = ({item}: any) => {
    return (
      <ListingAgreementCard
        text={item?.description}
        title={item?.title}
        initial={inputfieldValue}
        showInitial={item.initialShow}
        onTap={() => onTap(item)}
      />
    );
  };

  return (
    <View style={styles.container}>
      <AvoideKeyBoard>
        <Loader fullScreen loading={muverDetails.loading} />
        <>
          <FunnelHeader
            goBack={navigation.goBack}
            navigation={navigation}
            headerTitle={'Add to market'}
            price={price}
            firstItem={vehicle_Data}
            step={
              isCompleted ? 'Review Listing Agreement' : 'Listing Agreement'
            }
            from={from}
            stepList={
              from === ROUTE.FunnelsBillOfSale
                ? SELLFUNNELLIST
                : CONSIGNFUNNELLIST
            }
          />
        </>

        <FlatList
          bounces={false}
          showsVerticalScrollIndicator={false}
          data={List}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.contentContainerStyle}
          renderItem={renderItem}
          ListHeaderComponent={
            <ListingAgreementCard
              newDesign
              text={`THIS AGREEMENT is entered into effective the day of ${currentDate().format(
                'DD/MM/YYYY'
                //changed by sarfraz live debugging cross platform consistant
              )}, by and between Vendde Corp. (the “Company”),  ${
                user.firstName
              } ${user.lastName}  (the “Seller”)

            `}
              title={
                'Exclusive Right to Sell – Listing Agreement & Agency Disclosure'
              }
            />
          }
          ListFooterComponent={
            <>
              <AggrementSignature
                from={'listingAgreement'}
                headerText={
                  'The undersigned seller does hereby agree to the terms of this Listing Agreement.'
                }
                name={user?.firstName + ' ' + user?.lastName}
                adoptSignature={openRBSheet}
                Signature={Signature}
                isButtonShow={true}
                isSignatureAvailable={user?.userSignature}
                onfidoReport={getOnfidoStatus?.data?.isVerified}
                date={true}
                loader={checkOnfidoResult?.loading}
                containerStyle={styles?.containerStyle}
              />
              <GradientButton
                disabled={getDisabled() || Signature === null}
                titleStyle={styles.buttonTitle}
                style={styles.buttonForSaveAndCon}
                title={'Continue'}
                onPress={GoToNextScreen}
              />
            </>
          }
        />
      </AvoideKeyBoard>
      <DigiSign
        title={'Member'}
        ref={refRBSheet}
        onSaveSign={onSaveSign}
        onclose={goBack}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  contentContainerStyle: {
    marginVertical: responsiveFontSize(2),
    paddingBottom: responsiveFontSize(10),
  },
  lightText: {
    color: Colors.lightText,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
    flex: 1,
    paddingTop: responsiveFontSize(1),
  },
  buttonForSaveAndCon: {
    width: responsiveWidth(90),
    marginTop: responsiveFontSize(15),
    marginBottom: responsiveFontSize(5),
    alignSelf: 'center',
    flex: 0,
    ...BORDERRADIUSNew,
    marginVertical: responsiveFontSize(0.1),
  },

  titleStyle: {
    lineHeight: 15,
    textAlign: 'justify',
    fontFamily: Fonts.light,
    width: responsiveWidth(80),
    fontSize: responsiveFontSize(1.5),
  },
  buttonTitle: {
    fontSize: responsiveFontSize(2),
  },
  containerStyle: {
    backgroundColor: Colors?.transparent,
    marginTop: responsiveHeight(7),
  },
});

export default ListingAgreement;
