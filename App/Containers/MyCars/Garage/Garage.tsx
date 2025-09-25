import {useFocusEffect} from '@react-navigation/native';
import cloneDeep from 'lodash/cloneDeep';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {BackHandler, StyleSheet, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {GarageVehiclesDetail, MyCarsListCard} from '../';
import {MyCarsVehicleList} from '../../../Components';
import {ASYNC_VAR, FONT_SIZE, navigation} from '../../../Constants';
import {CategoryActions, VehicleActions} from '../../../Constants/ActionNames';
import {EventNames} from '../../../Constants/Enumerations';
import GarageContext from '../../../Context/GarageContext/GarageContext';
import {useRecieveListner} from '../../../CustomHooks';
import {Plus} from '../../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {getFromAsyncStorage} from '../../../Utilities';

const Garage = () => {
  const GarageVehicleContext = useContext(GarageContext);

  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const garageVehiclesList = useSelector(
    (state: IState) => state?.category?.garageVehiclesList
  );
  const garageVehiclesListPayload = useSelector(
    (state: IState) => state?.category?.garageVehiclesListPayload
  );

  const addVehicleDataChanged = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.addVehicleDataChanged
  );
  const reloadGarage = useSelector(
    (state: IState) => state?.vehicle?.reloadGarage
  );

  const addGaragePayment = useSelector(
    (state: IState) => state?.vehicle?.addGaragePayment
  );
  const CarDetailShow = useSelector(
    (state: IState) => state?.vehicle?.CarDetailShow
  );

  const blur = useRef(true);

  const dispatch = useDispatch();

  const isListOnEnd = useRef(false);
  const [showDetail, setshowDetail] = useState(false);
  const [showRemoveVehicleCheckBox, setshowRemoveVehicleCheckBox] =
    useState(false);
  const [showRemoveVehicleSheet, setshowRemoveVehicleSheet] = useState(true);

  const changeView = () => {
    setshowDetail((p) => !p);
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.showDetail);
  useEffect(() => {
    const tabInfo = async () => {
      const info = await getFromAsyncStorage(
        ASYNC_VAR.SHOW_REMOVE_VEHICLE_MODAL
      );
      if (info.success) {
        if (info.value === 'false') {
          setshowRemoveVehicleSheet(false);
        } else {
          setshowRemoveVehicleSheet(true);
        }
      }
    };

    tabInfo();
  }, [showRemoveVehicleCheckBox]);
  useEffect(() => {
    let payload = cloneDeep(garageVehiclesListPayload);
    payload.pageNumber = 1;
    dispatch(CategoryActions.garageVehiclesListRequest(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadGarage]);
  useEffect(() => {
    GarageVehicleContext?.setindex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addVehicleDataChanged, addGaragePayment]);

  const getData = () => {
    GarageVehicleContext?.setindex(0);
    let payload = cloneDeep(garageVehiclesListPayload);
    payload.pageNumber = 1;
    dispatch(CategoryActions.garageVehiclesListRequest(payload));
  };
  const onPress = (CurrentIndex: any) => {
    GarageVehicleContext?.setindex(CurrentIndex);
    // dispatch(VehicleActions.CarDetailShow(payload));
    changeView();
  };
  const handleBackButtonClick = () => {
    if (blur.current) {
      if (CarDetailShow?.GarageCarDetailShow) {
        changeView();
      } else {
        navigation.goBack();
      }
      return true;
    } else {
      return false;
    }
  };

  useFocusEffect(() => {
    blur.current = true;
    const BackHandle = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButtonClick
    );
    return () => {
      BackHandle.remove();
    };
  });

  const renderItem = ({item, index}: any) => {
    return (
      <MyCarsListCard
        onPress={() => onPress(index)}
        item={item}
        userManagement={userManagement}
      />
    );
  };

  const onEndReached = (payload: any) => {
    if (
      isListOnEnd.current ||
      garageVehiclesList?.loading ||
      garageVehiclesList?.paginationLoading ||
      garageVehiclesList?.noMoreData
    )
      return;
    dispatch(CategoryActions.garageVehiclesListRequest(payload, true));
    isListOnEnd.current = true;
  };
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  const addNewVehicle = () => {
    navigation.navigate(ROUTE.SCANVINSCREEN);
    dispatch(VehicleActions.addVehicleFromRequest(ROUTE.MYCARS));
  };
  const onListingSearch = async (text: any) => {
    // setSearchText(text);
    let payLoad = cloneDeep(garageVehiclesListPayload);
    payLoad.pageNumber = 1;
    payLoad.searchText = text;
    // if (text.replace(/^\s+|\s+$/g, '') === '') {
    // dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    dispatch(CategoryActions.garageVehiclesListRequest(payLoad));
    // }
  };
  return (
    <View style={styles.container}>
      <>
        {showDetail &&
        garageVehiclesList?.data &&
        garageVehiclesList?.data.length > 0 ? (
          <GarageVehiclesDetail
            item={garageVehiclesList?.data[GarageVehicleContext?.index]}
            index={GarageVehicleContext?.index}
            internet={true}
            ListPayload={garageVehiclesListPayload}
          />
        ) : (
          <MyCarsVehicleList
            onEndReached={onEndReached}
            index={GarageVehicleContext?.index}
            onScrollBegin={onScrollBegin}
            data={garageVehiclesList}
            renderItem={renderItem}
            getData={getData}
            navigation={navigation}
            userManagement={userManagement}
            dataPayload={garageVehiclesListPayload}
            usedIn={ROUTE.Garage}
            onSearch={onListingSearch}
          />
        )}
      </>

      {/* garageVehiclesList?.data?.length>0&& */}
      {userManagement?.isAddGarageEnable ? (
        <LinearGradient
          style={styles.animatedView}
          colors={Colors.primaryGradient}
          start={{x: 0.01, y: 0.5}}
          end={{x: 1, y: 0.5}}>
          <TouchableOpacity style={styles.addButton} onPress={addNewVehicle}>
            <Plus
              height={responsiveHeight(3.5)}
              width={responsiveHeight(3.5)}
              fill={Colors.white}
            />
          </TouchableOpacity>
        </LinearGradient>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  toolTipTextWithPadding: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingTop: responsiveFontSize(2),
    lineHeight: responsiveFontSize(2.5),
  },
  toolTipHeaderText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    lineHeight: responsiveFontSize(3),
  },
  toolTipTextWithPadding: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingTop: responsiveFontSize(2),
    lineHeight: responsiveFontSize(2.5),
  },
  animatedView: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: responsiveHeight(2),
    right: responsiveHeight(2),
    height: responsiveHeight(7.5),
    width: responsiveHeight(7.5),
    borderRadius: responsiveHeight(7.5) / 2,
  },
  listingDetailWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  toolTipContainer: {paddingHorizontal: '3%'},
  // addButton: {
  //   height: responsiveHeight(7.5),
  //   width: responsiveHeight(7.5),
  //   borderRadius: responsiveHeight(7.5) / 2,
  // },

  addButton: {
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rbsheetdraggableIcon: {
    backgroundColor: Colors.primaryBorderColor,
  },
  rbsheetcontainer: {
    backgroundColor: Colors.primaryBorderColor,
    padding: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {
    backgroundColor: 'transparent',
  },
  toolTipContainerColor: {
    backgroundColor: Colors.primaryBorderColor,
    // marginBottom: responsiveHeight(6),
    padding: responsiveFontSize(2),
    paddingLeft: responsiveWidth(4),
    borderRadius: 4,
  },
  toolTipText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveFontSize(2.5),
  },
  descriptionText: {
    marginTop: responsiveHeight(2),
  },
});

export default Garage;
