import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {GradientButton, Loader, MiddleText} from '../../../../Components';
import {FONT_SIZE} from '../../../../Constants';
import {
  CategoryActions,
  FunnelActions,
  VehicleActions,
} from '../../../../Constants/ActionNames';
import {IState} from '../../../../Models';
import {ROUTE} from '../../../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../../../Themes';
import {LISTPADDINGBOTTOM} from '../../../../Themes/Helpers';
import ListingCard from './ListingCard';

export default function Garage({
  onpress,
  navigation,
  selectedVehicle,
  vehicle_with_trade,
}) {
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );
  const tradeStep = useSelector((state: IState) => state?.funnel?.tradeStep);
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );

  const toggleFavorite = useSelector(
    (state: IState) => state?.vehicle?.toggleFavorite
  );
  const reloadGarage = useSelector(
    (state: IState) => state?.vehicle?.reloadGarage
  );
  const garageVehicleListForFunnel = useSelector(
    (state: IState) => state?.category?.garageVehicleListForFunnel
  );
  const favouriteVehiclesList = useSelector(
    (state: IState) => state?.category?.favouriteVehiclesList
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const dispatch = useDispatch();
  const [filteredList, setfilteredList] = useState([]);
  const [refresh, setrefresh] = useState(false);
  const isListOnEnd = useRef(false);
  const [step, setstep] = useState(tradeStep.step);
  const [onScreenLoading, setonScreenLoading] = useState(true);
  useEffect(() => {
    setstep(tradeStep.step);
  }, [tradeStep]);
  useEffect(() => {
    setonScreenLoading(true);
    if (tradeStep.step === 'trade-In') {
      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };
      dispatch(
        CategoryActions.garageVehicleListForFunnelRequest(getGaragePayload)
      );
    } else {
      let getFavouritePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 2,
      };

      dispatch(
        CategoryActions.favouriteVehiclesListRequest(getFavouritePayload)
      );
    }
  }, [tradeStep.step, toggleFavorite, reloadGarage]);
  const [SelectedVehicle, setSelectedVehicle] = useState(
    step === 'shop' ? vehicleForTrade?.data : myVehicleForTrade?.data
  );

  useEffect(() => {
    if (tradeStep.step === 'trade-In') {
      if (tradeStep.step === 'trade-In') {
        setfilteredList(garageVehicleListForFunnel?.data);
      } else {
        setfilteredList([]);
      }
    } else {
      if (favouriteVehiclesList) {
        setfilteredList(favouriteVehiclesList?.data);
      } else {
        setfilteredList([]);
      }
    }
  }, [step, garageVehicleListForFunnel, favouriteVehiclesList]);

  const onRefresh = () => {
    getData();
    setrefresh(true);
  };

  const getData = () => {
    // dispatch(CategoryActions.fetchCategoryListRequest());
    if (tradeStep.step === 'trade-In') {
      let getGaragePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 1,
      };
      dispatch(
        CategoryActions.garageVehicleListForFunnelRequest(getGaragePayload)
      );
    } else {
      let getFavouritePayload = {
        pageSize: 10,
        pageNumber: 1,
        vehicleCategory: 2,
      };
      dispatch(
        CategoryActions.favouriteVehiclesListRequest(getFavouritePayload)
      );
    }
    // onScreenLoading = false;
    setrefresh(false);
  };
  const onPressGarageVehicle = (item) => {
    if (SelectedVehicle === item) {
      setSelectedVehicle({garageId: -0});
      dispatch(FunnelActions.setMyVehicleForTrade(null));
    } else {
      let DATA = {
        garageId: item?.garageId,
        addedById: userId,
      };
      onpress(item),
        setSelectedVehicle(item),
        dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA));
      dispatch(FunnelActions.setMyVehicleForTrade(item));
    }
  };
  const onPressSavedVehicle = (item) => {
    if (item?.lockedBy) {
    } else {
      let DATA = {
        garageId: myVehicleForTrade?.data?.garageId,
        addedById: userId,
      };
      onpress(item),
        setSelectedVehicle(item),
        dispatch(
          tradeStep.step === 'shop'
            ? item
              ? FunnelActions.setVehicleForTrade(item)
              : null
            : FunnelActions.setMyVehicleForTrade(item)
        );

      myVehicleForTrade?.data?.garageId
        ? dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA))
        : null;
    }
  };

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}) => {
    return step === 'trade-In' ? (
      <ListingCard
        item={item}
        onPress={(item) => {
          onPressGarageVehicle(item);
        }}
        SelectedVehicle={
          step === 'shop'
            ? vehicleForTrade
            : myVehicleForTrade?.data
            ? myVehicleForTrade.data
            : SelectedVehicle
        }
        vehicle_with_trade={vehicle_with_trade}
        selectedVehicle={selectedVehicle}
        step={step}
        userId={userId}
      />
    ) : (
      <ListingCard
        item={item}
        onPress={(item) => {
          onPressSavedVehicle(item);
        }}
        // newDesign={true}
        SelectedVehicle={
          step === 'shop'
            ? vehicleForTrade?.data
              ? vehicleForTrade.data
              : null
            : SelectedVehicle
        }
        vehicle_with_trade={vehicle_with_trade}
        selectedVehicle={selectedVehicle}
        step={step}
        userId={userId}
      />
    );
  };
  const [dataForSaveOrderFunnel, setdataForSaveOrderFunnel] = useState({});
  const [getGarageData, setgetGarageData] = useState({});
  useEffect(() => {
    setdataForSaveOrderFunnel({
      garageId:
        tradeStep.step === 'trade-In'
          ? vehicleForTrade?.data?.garageId
            ? vehicleForTrade.data.garageId
            : 5
          : myVehicleForTrade?.data?.garageId
          ? myVehicleForTrade.data.garageId
          : 0,
      tradeInGarageId:
        tradeStep.step === 'trade-In'
          ? myVehicleForTrade?.data?.garageId
            ? myVehicleForTrade.data.garageId
            : null
          : vehicleForTrade?.data?.garageId
          ? vehicleForTrade.data.garageId
          : 0,

      orderFunnelTypeId: tradeStep.step === 'trade-In' ? 1 : 4,
      stepNumber: myVehicleForTrade?.data?.garageId ? 3 : 3,
      ListingMuverId: vehicleForTrade?.data?.listedBy
        ? vehicleForTrade?.data?.listedBy
        : vehicleForTrade?.data?.approvedById,
      IsCompleted: false,
    });
    setgetGarageData({
      garageId:
        tradeStep.step === 'trade-In'
          ? vehicleForTrade?.data?.garageId
            ? vehicleForTrade.data.garageId
            : 0
          : myVehicleForTrade?.data?.garageId
          ? myVehicleForTrade.data.garageId
          : vehicleForTrade?.data?.garageId
          ? vehicleForTrade?.data?.garageId
          : 0,
      Status:
        tradeStep.step === 'trade-In'
          ? 'vehicleForTrade'
          : myVehicleForTrade?.data?.garageId
          ? 'myVehicleForTrade'
          : 'vehicleForTrade',
    });
  }, [vehicleForTrade, myVehicleForTrade]);

  const onPressNoTrade = () => {
    let DATA = {
      garageId: vehicleForTrade?.data?.garageId,
      addedById: userId,
    };

    dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA));
    // let notification = setNotificationPayload(
    //   user,
    //   pipeLineDetailInProcess?.data?.member,
    //   item,
    //   type,
    //   true
    // );
    dispatch(
      FunnelActions.saveOrderFunnelRequest({
        dataForSaveOrderFunnel,
        getGarageData,
      })
    );
  };
  const onPressSaveContinue = () => {
    tradeStep.step === 'trade-In'
      ? [
          dispatch(
            FunnelActions.saveOrderFunnelRequest({
              dataForSaveOrderFunnel,
              getGarageData,
            })
          ),
          dispatch(FunnelActions.setMyVehicleForTrade(SelectedVehicle)),
        ]
      : [
          myVehicleForTrade?.data?.garageId
            ? null
            : // dispatch(
              //   FunnelActions.setTradeStep(
              //     myVehicleForTrade?.data?.garageId
              //       ? 'Pick your payment & protection'
              //       : 'trade-In'
              //   )
              // )
              dispatch(
                FunnelActions.setTradeStep(
                  myVehicleForTrade?.data?.garageId
                    ? 'Pick your payment & protection'
                    : 'trade-In'
                )
              ),

          dispatch(FunnelActions.setVehicleForTrade(SelectedVehicle)),
          myVehicleForTrade?.data?.garageId
            ? dispatch(
                FunnelActions.saveOrderFunnelRequest({
                  dataForSaveOrderFunnel,
                  getGarageData,
                })
              )
            : null,
        ];
  };
  const isLoading = () => {
    setTimeout(() => {
      setonScreenLoading(false);
    }, 100);
    return onScreenLoading
      ? onScreenLoading
      : tradeStep.step === 'trade-In'
      ? garageVehicleListForFunnel?.loading
      : favouriteVehiclesList?.loading;
  };
  const onEndReached = (payload) => {
    if (tradeStep.step === 'trade-In') {
      if (
        // distanceFromEnd <= 0 ||
        isListOnEnd.current ||
        garageVehicleListForFunnel.loading ||
        garageVehicleListForFunnel.paginationLoading ||
        garageVehicleListForFunnel?.noMoreData
      )
        return;
      dispatch(CategoryActions.garageVehicleListForFunnel(payload, true));
    } else {
      if (
        // distanceFromEnd <= 0 ||
        isListOnEnd.current ||
        favouriteVehiclesList.loading ||
        favouriteVehiclesList.paginationLoading ||
        favouriteVehiclesList?.noMoreData
      )
        return;
      dispatch(CategoryActions.favouriteVehiclesListRequest(payload, true));
    }

    isListOnEnd.current = true;
  };
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };
  return isLoading() ? (
    <Loader loading={true} />
  ) : (
    <View style={styles.container}>
      <>
        <FlatList
          ListHeaderComponent={
            <>
              {filteredList && filteredList.length > 0 ? null : step ===
                'trade-In' ? (
                <Text style={styles.text}>You have no vehicle in garage</Text>
              ) : (
                <Text style={styles.text}>You have no saved vehicle</Text>
              )}
              {step === 'trade-In' &&
                filteredList &&
                filteredList.length > 0 && (
                  <MiddleText
                    text="Confirm your trade-in or choose another recently valued vehicle from your garage."
                    style={styles.screenDetails}
                  />
                )}
            </>
          }
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              progressBackgroundColor={Colors.tabBarColor}
              refreshing={
                tradeStep.step === 'trade-In'
                  ? garageVehicleListForFunnel.loading
                  : favouriteVehiclesList.loading
              }
              onRefresh={onRefresh}
            />
          }
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          data={filteredList}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListFooterComponent={
            <View style={styles.buttonWrapper}>
              {(filteredList && filteredList.length > 0) || (
                <>
                  <TouchableOpacity
                    style={styles.option}
                    onPress={() => {
                      if (step === 'trade-In') {
                        navigation.navigate(ROUTE.SCANVINSCREEN);
                        dispatch(
                          VehicleActions.addVehicleFromRequest(
                            ROUTE.TRADEPURCHASE
                          )
                        );
                      } else {
                        navigation.navigate(ROUTE.MARKETPLACE);
                      }
                    }}>
                    <Image
                      source={
                        (step === 'shop' && Images.storefront) ||
                        Images.capture_vehicle
                      }
                      style={styles.image}
                    />
                    <Text style={styles.optionsText}>
                      {(step === 'shop' && 'Go the marketplace') ||
                        'Add New Vehicle'}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
              {filteredList && filteredList.length > 0 ? (
                <GradientButton
                  disabled={
                    step === 'trade-In'
                      ? // (SelectedVehicle && SelectedVehicle?.garageId !== 0) ||
                        myVehicleForTrade?.data !== null
                        ? false
                        : true
                      : SelectedVehicle && SelectedVehicle?.garageId !== 0
                      ? false
                      : true
                  }
                  onPress={onPressSaveContinue}
                  title={'Continue'}
                  style={[
                    styles.button,
                    step === 'trade-In'
                      ? // (SelectedVehicle && SelectedVehicle?.garageId !== 0) ||

                        myVehicleForTrade?.data !== null
                        ? styles.saveButton
                        : styles.disabledSaveButton
                      : SelectedVehicle && SelectedVehicle?.garageId !== 0
                      ? styles.saveButton
                      : styles.disabledSaveButton,
                  ]}
                  titleStyle={styles.searchButtonTitle}
                />
              ) : step === 'trade-In' ? null : null}
              {step === 'trade-In' && (
                <GradientButton
                  color={Colors.primaryGradientUnselected}
                  disabled={
                    myVehicleForTrade?.data === null ? false : true
                  }
                  onPress={onPressNoTrade}
                  title={'I have no trade'}
                  style={[
                    styles.button,
                    myVehicleForTrade?.data === null
                      ? styles.TradeButton
                      : styles.disabledSaveButton,
                  ]}
                  titleStyle={styles.searchButtonTitle}
                />
              )}
            </View>
          }
        />
      </>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingHorizontal: '5%',
  },
  screenDetails: {
    textAlign: 'left',
    lineHeight: FONT_SIZE.x3Large,
    marginVertical: responsiveHeight(4),
    textTransform: 'none',
    fontSize: FONT_SIZE.large,
  },
  text: {
    margin: responsiveHeight(2),
    color: Colors.white,
    fontSize: responsiveHeight(2),
    fontFamily: Fonts.light,
  },
  confirmTradeText: {
    margin: responsiveHeight(2),
    color: Colors.white,
    fontSize: responsiveHeight(1.5),
    fontFamily: Fonts.light,
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    marginTop: '3%',
    paddingVertical: '1%',
    marginHorizontal: '5%',
    borderRadius: 5,
  },
  disabledSaveButton: {
    backgroundColor: Colors.primaryLight,
    marginTop: '3%',
    paddingVertical: '1%',
    marginHorizontal: '5%',
    borderRadius: 5,
  },
  TradeButton: {
    backgroundColor: Colors.black,
    marginTop: '3%',
    paddingVertical: '1%',
    marginHorizontal: '5%',
    borderRadius: 5,
  },
  searchButtonTitle: {
    textTransform: 'none',
  },
  buttonWrapper: {
    paddingVertical: '10%',
  },
  option: {
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryButtonDark,

    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingVertical: '3%',
    marginVertical: responsiveHeight(2),
  },
  optionsText: {
    color: Colors.white,
    fontSize: responsiveHeight(2),
    fontFamily: Fonts.light,
  },
  image: {
    width: responsiveFontSize(5),
    height: responsiveFontSize(5),
    resizeMode: 'contain',
    tintColor: 'white',
  },
  confirmationText: {alignItems: 'center', justifyContent: 'center'},

  listContainer: {...LISTPADDINGBOTTOM},

  button: {
    width: '100%',
  },
});
