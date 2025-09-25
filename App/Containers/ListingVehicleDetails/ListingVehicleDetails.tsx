import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View, Animated} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {DamageDeclaration} from '..';
import {
  Assurances,
  Button,
  Calculator,
  CarFaxComponent,
  Equifax,
  Image,
  IntrestedMemberList,
  ListingVehicleDeliveryInfo,
  Loader,
  MiddleText,
  ProtectionPlans,
  ShareButton,
  ShowFeatures,
  VehicleSpecifications,
} from '../../Components';
import {FONT_SIZE, ICON_SIZE, tradePurchaseInterest} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {
  GetPreQualified,
  InvertedArrow,
  VenddorVerified,
} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {onFavoriteVehicle} from '../../Sagas/VehicleSaga';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUSNew,
  CARDBORDERRADIUS,
  MAINCARDBORDERRADIUS,
} from '../../Themes/Helpers';
import {
  getCommaSeparatedValue,
  isEmptyObject,
  shareVehicle,
} from '../../Utilities';

import colors from '../../Themes/Colors';
import SeeAllImages from '../SeeAllImages/SeeAllImages';

import VDPHeader from './VDPHeader/VDPHeader';

const ListingVehicleDetails = ({navigation, route}: any) => {
  const scrollRef = useRef<ScrollView>(null);
  const imageRef = useRef();

  const deepLinkVehicle = useRef(route?.params?.vehicle || '').current;
  //for notification redirection
  const useGarageId = useRef(route?.params?.vehicle).current;
  //for notification redirection
  const dispatch = useDispatch();
  const user = useSelector((state: IState) => state.user?.user);

  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );

  const [botomLoading, setbotomLoading] = useState(true);
  const saveOrderFunnel = useSelector(
    (state: IState) => state?.funnel?.saveOrderFunnel
  );
  const getMarketPlaceDetailByGarageId = useSelector(
    (state: IState) => state?.vehicle?.getMarketPlaceDetailByGarageId
  );
  const [data, setdata] = useState(route?.params?.data);
  const [From, setFrom] = useState(route?.params?.from);
  const [isFavorite, setisFavorite] = useState(false);
  const [loading, setloading] = useState(false);
  const [featureList, setFeatureList] = useState([]);

  const scrollY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let listingId = '';
    if (deepLinkVehicle) {
      listingId = deepLinkVehicle + '';
      listingId = listingId.split('-')[0];
    }
    let payload = '';
    if ((listingId && useGarageId) || !listingId) {
      payload = `garageId=${useGarageId ? listingId : data?.garageId}`;
    } else {
      payload = `vehicleListingNumber=${listingId}`;
    }
    dispatch(VehicleActions.getMarketPlaceDetailByGarageIdRequest(payload));
    return goBack;
  }, []);

  useEffect(() => {
    if (
      getMarketPlaceDetailByGarageId?.data &&
      !isEmptyObject(getMarketPlaceDetailByGarageId?.data)
    ) {
      setbotomLoading(false);

      // if (deepLinkVehicle) {
      let vehicle = getMarketPlaceDetailByGarageId?.data;
      let newData = {
        garageName: null,
        garageThumbnail: vehicle?.garageImages?.length
          ? vehicle?.garageImages[0]?.path
          : '',
        garageId: null,
        addedById: null,
        listingPrice: null,
        estPayment: null,
        listedBy: null,
        listedByUser: null,
        listedByThumbnail: null,
        isCompleted: null,
        isFavourite: null,
        isMemberGarage: null,
        milage: null,
        milageUnit: null,
        garageVerifiedBy: null,
        totalRecords: null,
        totalPages: null,
        trimName: null,
        filters: null,
        vehicleStatus: null,
      };

      newData = {
        ...newData,
        ...vehicle,
      };

      setdata(newData);
      // }
      dispatch(FunnelActions.setVehicleForTrade(data));

      let itemList: any = (
        getMarketPlaceDetailByGarageId?.data?.comfort +
        ',' +
        getMarketPlaceDetailByGarageId?.data?.tech +
        ',' +
        getMarketPlaceDetailByGarageId?.data?.safety +
        ',' +
        getMarketPlaceDetailByGarageId?.data?.entertainment +
        ',' +
        getMarketPlaceDetailByGarageId?.data?.utility
      ).split(',');
      itemList = itemList.filter((item: any) => item);
      setFeatureList(itemList);
    }
    setisFavorite(data?.isFavourite);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getMarketPlaceDetailByGarageId?.data]);

  const onFavoritePress = async (getStarted: any) => {
    let payload = {
      garageVehicleId: data?.garageId,
    };
    setloading(true);
    const response =
      getStarted === 'getStarted'
        ? !isFavorite
          ? await onFavoriteVehicle(payload)
          : null
        : await onFavoriteVehicle(payload);

    if (response && response?.result) {
      if (getStarted === 'getStarted') {
        if (isFavorite === false) {
          setisFavorite((p: any) => true);

          dispatch(VehicleActions.onToggleFavorite());
        }
      } else {
        setisFavorite((p) => !p);
        dispatch(VehicleActions.onToggleFavorite());
      }
    }

    setloading(false);
  };

  const onPressToNavigateTestDrive = () => {
    if (getMarketPlaceDetailByGarageId?.data) {
      navigation.navigate(ROUTE?.TestDriveLocationStep1, {
        data: getMarketPlaceDetailByGarageId?.data || data,
      });
    }
  };

  let dataForSaveOrderFunnel = {
    garageId: myVehicleForTrade?.data?.garageId
      ? myVehicleForTrade?.data?.garageId
      : 0,
    tradeInGarageId: data?.garageId ? data?.garageId : 0,
    orderFunnelTypeId: 4,
    stepNumber: 3,
    IsCompleted: false,
  };
  let getGarageData = {
    garageId: myVehicleForTrade?.data?.garageId
      ? myVehicleForTrade?.data?.garageId
      : 0,
    Status: 'myVehicleForTrade',
  };

  const buttonComponent = (item: any, index: any) => {
    let Icon = item?.icon;

    if (item?.disable) {
      return null;
    }
    return (
      <View style={styles.buttonComponentContainer}>
        <MiddleText
          isBold
          size={2.3}
          style={styles.buttonComponentTitle}
          left
          text={item?.title}
        />

        <View style={styles.iconWrapper}>
          <Text style={styles.buttonComponentText}>{item?.details}</Text>
        </View>
        {item?.Equifax ? (
          <Equifax
            type={'hideDetails'}
            from={'marketPlace'}
            bgColor={Colors.primaryLight}
            navigation={navigation}
          />
        ) : (
          <Button
            onPress={item?.onPress}
            style={styles.buttonInComponent}
            title={item?.buttonText}
            titleStyle={styles.buttonInComponentTitle}
          />
        )}
      </View>
    );
  };
  const buttonComponentList = () => {
    return (
      <View style={styles.buttonComponentList}>
        {List?.map((item, index) => buttonComponent(item, index))}
      </View>
    );
  };
  const onBuyThisCarPress = async () => {
    let dataForDocument = {
      garageId: myVehicleForTrade?.data?.garageId,
      addedById: user?.userId,
    };

    if (myVehicleForTrade?.data?.garageId) {
      await onFavoritePress('getStarted');
      dispatch(FunnelActions.getDocumentByGarageIdRequest(dataForDocument));
      dispatch(FunnelActions.setVehicleForTrade(data));

      dispatch(
        FunnelActions.saveOrderFunnelRequest({
          dataForSaveOrderFunnel,
          getGarageData,
        })
      );
    } else {
      await onFavoritePress('getStarted');
      dispatch(FunnelActions.setVehicleForTrade(data));
      dispatch(FunnelActions.setTradeStep('trade-In'));
    }
  };

  const onGetTradeInValuePressed = () => {
    navigation.navigate(ROUTE?.MYCARS, {
      screen: ROUTE.Garage,
    });
    onFavoritePress('getStarted');
  };

  const goBack = () => {
    dispatch(VehicleActions.getMarketPlaceDetailByGarageIdSuccess({}));
  };

  const onShare = () => {
    shareVehicle(getMarketPlaceDetailByGarageId?.data);
  };

  const List = [
    {
      id: 0,
      title: 'Get Pre-Qualified Now',
      buttonText: 'Equifax',
      details:
        'Apply for a loan in 2 minutes. No impact to your credit score! 🤑',
      icon: GetPreQualified,
      onPress: null,
      Equifax: true,
      iconSize: 6,
    },
    {
      id: 1,
      title: 'Apply a Trade-In Value',
      buttonText: 'Get trade-in value',
      details:
        'Answer a few questions about your car and get an instant value. This only takes a few minutes! 🚗💨',
      icon: InvertedArrow,
      onPress: onGetTradeInValuePressed,
      Equifax: false,
      iconSize: 4.5,
      disable: From === 'TradePurchase',
    },
  ];

  //  videoPlayerRef?.current?.openModal();

  const viewFullImage = () => {
    imageRef?.current?.showFullImage();
  };
  const closeFullImage = () => {
    imageRef?.current?.hideFullImage();
  };
  return (
    <View style={styles.container}>
      <VDPHeader
        scrollAnimation={scrollY}
        user={user}
        navigation={navigation}
        loading={loading}
        From={From}
        vehicle={data}
        onFavoritePress={onFavoritePress}
        isFavorite={isFavorite}
        viewFullImage={viewFullImage}
        closeFullImage={closeFullImage}
      />

      <Animated.ScrollView
        overScrollMode="never"
        ref={scrollRef}
        contentContainerStyle={styles.contentContainerStyle}
        disableScrollViewPanResponder={true}
        bounces={false}
        keyboardShouldPersistTaps={'handled'}
        style={styles.scrollView}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [
            {
              nativeEvent: {contentOffset: {y: scrollY}},
            },
          ],
          {
            useNativeDriver: false,
          }
        )}>
        <SeeAllImages
          ref={imageRef}
          loading={loading}
          isFavorite={isFavorite}
          user={user}
          vehicle={data}
          From={From}
          onFavoritePress={onFavoritePress}
          isVerified={
            getMarketPlaceDetailByGarageId?.data?.garageVerifiedBy
              ? true
              : false
          }
        />

        <View style={styles.topRow}>
          <View style={styles.leftView}>
            <Text style={styles.headerTitleStyle}>
              {data?.garageName ||
                getMarketPlaceDetailByGarageId?.data?.garageName}
            </Text>
            <Text style={styles.trimStyle}>
              {data?.trimName || getMarketPlaceDetailByGarageId?.data?.trimName}
            </Text>
          </View>
          <View style={styles?.nestedTitleView}>
            <Text style={styles.text1}>
              $
              {getCommaSeparatedValue(
                Number.parseInt(data?.listingPrice) ||
                  Number.parseInt(data?.listedVehicle?.listingPrice) ||
                  ''
              ) || 0}
            </Text>
            <Text style={styles.text2}>
              {getCommaSeparatedValue(data?.milage || '') || 0} Km
            </Text>
          </View>
        </View>

        <View style={styles.dataContainer}>
          <ListingVehicleDeliveryInfo
            data={data?.estPayment}
            getMarketPlaceDetailByGarageId={getMarketPlaceDetailByGarageId}
            user={user}
          />

          {!getMarketPlaceDetailByGarageId?.loading &&
          getMarketPlaceDetailByGarageId?.data ? (
            <Button
              title="Book a Test Drive"
              onPress={onPressToNavigateTestDrive}
              style={styles?.testDriveStyle}
              titleStyle={styles?.titleTestDrive}
            />
          ) : null}

          {getMarketPlaceDetailByGarageId?.data?.vin ? (
            <ShareButton
              style={styles.shareButton}
              titleStyle={styles.shareButtonTitle}
              iconSize={ICON_SIZE.sm}
              title={'Share listing'}
              onPress={onShare}
            />
          ) : (
            <View />
          )}
          {!getMarketPlaceDetailByGarageId?.loading ? (
            data?.isAttachCarFaxReport ? (
              <CarFaxComponent
                vin={getMarketPlaceDetailByGarageId?.data?.vin}
              />
            ) : null
          ) : null}

          {getMarketPlaceDetailByGarageId?.data?.garageVerifiedBy ? (
            <View style={styles.verifiedView}>
              <Image
                circular
                placeHolderType={'User'}
                style={styles.userImage}
                loaderType={'ActivityIndicator'}
                source={{
                  uri: getMarketPlaceDetailByGarageId?.data?.listedByUser
                    ?.imageUrl,
                }}
              />
              <VenddorVerified
                height={responsiveFontSize(2.5)}
                width={responsiveFontSize(2.5)}
                fill={colors.white}
                style={styles.verifiedIcon}
              />
              <Text style={styles?.vehicleVerifiedTest}>
                {'This vehicle is verified by ' +
                  getMarketPlaceDetailByGarageId?.data?.listedByUser?.firstName}
              </Text>
            </View>
          ) : null}
          {data ? (
            <IntrestedMemberList
              vehicle={data}
              style={[styles.optionsRow, styles.alignLeft]}
            />
          ) : null}
        </View>
        {getMarketPlaceDetailByGarageId?.loading ||
        saveOrderFunnel?.loading ||
        botomLoading ? (
          <Loader loading={true} />
        ) : (
          <>
            <View style={styles.featuresContainer}>
              <MiddleText text={'Vehicle details'} style={styles?.middleText} />
              <Text style={styles?.features}>Features</Text>

              <VehicleSpecifications
                city={getMarketPlaceDetailByGarageId?.data?.ownerLocation}
                showListingNumber={true}
                showVin={false}
                from={'Marketplace'}
                style={styles.vehicleSpecification}
                itemStyle={styles.vehicleSpecificationItem}
                vehicleDetails={getMarketPlaceDetailByGarageId?.data}
              />
              <ShowFeatures
                titleSize={2.5}
                withVehicleStory
                withShowMore
                vehicle={getMarketPlaceDetailByGarageId?.data}
                containerStyle={styles.showMoreContainer}
              />
            </View>
            {buttonComponentList()}

            <Assurances vin={getMarketPlaceDetailByGarageId?.data?.vin} />

            {From === 'TradePurchase' ? (
              <View style={styles.tradePurchase}>
                <Button
                  disabled={
                    user?.userId !== data?.addedById &&
                    !getMarketPlaceDetailByGarageId?.data?.orderFunnel
                      ? false
                      : true
                  }
                  onPress={onBuyThisCarPress}
                  title={'BUY THIS CAR'}
                  style={
                    user?.userId !== data?.addedById &&
                    !getMarketPlaceDetailByGarageId?.data?.orderFunnel
                      ? styles.BuyButton
                      : styles.BuyButtonDisable
                  }
                  titleStyle={styles.BuyButtonTitle}
                />
                <Text style={styles.tradePurchaseIntrestText}>
                  {tradePurchaseInterest?.detail}
                </Text>
              </View>
            ) : (
              <>
                <DamageDeclaration
                  navigation={navigation}
                  vehicle_Data={data}
                  type={'OnlySpots'}
                  isMarketPlace={true}
                  isReadOnly={true}
                  fixable
                />
                <ProtectionPlans
                  navigation={navigation}
                  orderFunnelId={null}
                  garageId={getMarketPlaceDetailByGarageId?.data?.garageId}
                  from={'MarketPlace'}
                />
                <Calculator
                  From={'MarketPlace'}
                  navigation={navigation}
                  favorite={onFavoritePress}
                  item={getMarketPlaceDetailByGarageId?.data}
                />
              </>
            )}
          </>
        )}
      </Animated.ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
    flex: 1,
  },
  scrollView: {
    width: responsiveWidth(100),
  },
  verifiedView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: responsiveWidth(5),
    marginTop: '5%',
  },
  verifiedIcon: {
    top: responsiveHeight(-1.7),
    left: responsiveWidth(-2.5),
  },
  featuresContainer: {
    alignSelf: 'center',
    marginVertical: responsiveHeight(2),
    width: responsiveWidth(95),
    ...MAINCARDBORDERRADIUS,
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
    marginTop: responsiveHeight(7),
  },
  userImage: {
    marginBottom: responsiveHeight(1),
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  middleText: {
    fontSize: FONT_SIZE.x1Large,
    paddingTop: responsiveHeight(1),
    marginBottom: '3%',
    fontFamily: Fonts.bold,
    marginTop: '10%',
  },
  features: {
    color: Colors?.lightGrey,
    textAlign: 'center',
    fontSize: FONT_SIZE.large,
  },
  separatorStyle: {
    backgroundColor: Colors.greyText,
    width: responsiveWidth(80),
    alignSelf: 'center',
    marginBottom: responsiveHeight(5),
  },
  buttonComponentList: {
    width: responsiveWidth(95),

    paddingTop: '15%',
    paddingBottom: '2%',
    alignSelf: 'center',
    ...CARDBORDERRADIUS,
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
  },
  vehicleSpecification: {
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  vehicleSpecificationItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    width: responsiveWidth(27),
    marginRight: responsiveWidth(2),
  },

  item: {marginTop: responsiveHeight(6)},

  textTransform: {
    textTransform: 'uppercase',
  },

  text1: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    textAlign: 'right',
    width: responsiveWidth(18),
  },
  text2: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    textAlign: 'right',
    width: responsiveWidth(18),
  },

  dataContainer: {},
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '2%',
    marginTop: '5%',
    paddingLeft: '5%',
  },
  header: {
    height: responsiveHeight(10),
  },
  showMoreContainer: {
    padding: '5%',
  },
  alignLeft: {
    justifyContent: 'flex-start',
  },
  optionsRowButton: {padding: '2%'},

  BuyButton: {
    backgroundColor: Colors.primaryButton,
    marginVertical: '5%',
    borderRadius: 5,
  },

  BuyButtonDisable: {
    backgroundColor: Colors.dimWhite,
    marginVertical: '5%',
    borderRadius: 5,
  },
  BuyButtonTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(2.5),
  },

  contentContainerStyle: {
    paddingBottom: responsiveHeight(5),
  },

  buttonComponentContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    width: responsiveWidth(95),
    marginBottom: '15%',
  },
  iconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '7%',
  },

  buttonComponentTitle: {
    textAlign: 'center',
    marginTop: responsiveHeight(-1),
    marginBottom: responsiveHeight(6),
    textTransform: 'none',
  },
  animatedViewsPositioner: {
    position: 'relative',
  },
  buttonComponentText: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.large,
    width: responsiveWidth(80),

    textAlign: 'center',
  },
  red: {
    height: 300,
    width: '100%',
    backgroundColor: 'red',
  },
  buttonInComponent: {
    marginVertical: '7%',
    width: responsiveWidth(85),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    height: responsiveHeight(7),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  buttonInComponentTitle: {
    textTransform: 'none',
  },

  tradePurchase: {paddingVertical: '10%', marginHorizontal: '10%'},
  icon: {height: responsiveFontSize(2.5), width: responsiveFontSize(2.5)},

  tradePurchaseIntrestText: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    marginVertical: '5%',
  },

  headerStyle: {
    padding: responsiveHeight(1),
  },
  titleStyle: {
    fontSize: FONT_SIZE.large,
  },
  testDriveStyle: {
    width: '90%',
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    ...BORDERRADIUSNew,
  },

  topRow: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(5),
    alignItems: 'center',
  },
  leftView: {
    width: responsiveWidth(70),
    height: responsiveHeight(9),
    justifyContent: 'center',
  },
  headerTitleStyle: {
    color: colors.white,
    fontSize: FONT_SIZE.x1Large,
    fontFamily: Fonts.bold,
  },
  trimStyle: {
    color: colors.white,
    fontSize: FONT_SIZE.x1Large,
  },
  nestedTitleView: {
    width: responsiveWidth(20),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '30%',
  },
  vehicleVerifiedTest: {
    color: colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.light,
  },
  shareButton: {
    width: '90%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    borderWidth: 0,
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    height: responsiveHeight(7),
    marginVertical: '3%',
  },
  shareButtonTitle: {
    fontSize: FONT_SIZE.large,
    // marginLeft: '8%',
  },
  titleTestDrive: {
    textTransform: 'none',
    textAlign: 'center',
    fontSize: FONT_SIZE.large,
  },
});

export default ListingVehicleDetails;
