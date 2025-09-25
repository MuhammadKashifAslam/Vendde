import {useFocusEffect} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {BackHandler, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {MyCarsListCard, SoldPurchaseDetail} from '../';
import {MyCarsVehicleList} from '../../../Components';
import {CategoryActions} from '../../../Constants/ActionNames';
import {EventNames} from '../../../Constants/Enumerations';
import {useRecieveListner} from '../../../CustomHooks';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {ELEVATION} from '../../../Themes/Helpers';
import {cloneDeep} from '../../../Utilities';

export const SoldPurchase = ({navigation}: any) => {
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);

  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );

  const soldPurchaseList = useSelector(
    (state: IState) => state?.category?.soldPurchaseList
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

  const showDetailRef = useRef(false);
  const [index, setindex] = useState(0);
  const [showDetail, setshowDetail] = useState(false);
  const changeView = () => {
    showDetailRef.current = !showDetailRef.current;

    setshowDetail(showDetailRef.current);
  };
  const useRecieve = useRecieveListner(changeView, EventNames?.showDetail);

  useEffect(() => {
    dispatch(CategoryActions.soldPurchaseListRequest());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadGarage]);
  useEffect(() => {
    setindex(0);
  }, [addVehicleDataChanged, addGaragePayment]);
  const getData = () => {
    dispatch(CategoryActions.soldPurchaseListRequest());
  };
  const onPress = (CurrentIndex: any) => {
    setindex(CurrentIndex);
    changeView();
  };
  const handleBackButtonClick = () => {
    if (blur.current) {
      if (CarDetailShow?.SoldPurchaseCarDetailShow) {
        changeView();
      } else {
        navigation.goBack();
      }
      return true;
    } else {
      return false;
    }
  };

  const onBlur = () => {
    blur.current = false;
  };

  useEffect(() => {
    const unsubscribeBlur = navigation.addListener('blur', () => {
      onBlur();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        navigation={navigation}
        item={item}
        roleId={roleId}
        connectedMuver={connectedMuver}
        usedIn={ROUTE.SOLDPURCHASE}
      />
    );
  };
  const onListingSearch = async (text: any) => {
    // setSearchText(text);
    let payLoad = cloneDeep(garageVehiclesListPayload);
    payLoad.pageNumber = 1;
    payLoad.searchText = text;
    // if (text.replace(/^\s+|\s+$/g, '') === '') {
    // dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    dispatch(CategoryActions.soldPurchaseListRequest(payLoad));
    // }
  };
  return (
    <View style={styles.container}>
      <>
        {showDetail &&
        soldPurchaseList?.data &&
        soldPurchaseList?.data.length > 0 ? (
          <SoldPurchaseDetail
            navigation={navigation}
            item={soldPurchaseList?.data[index]}
            index={index}
            internet={true}
            ListPayload={garageVehiclesListPayload}
            getData={getData}
          />
        ) : (
          <MyCarsVehicleList
            contentContainerStyle={styles.flatList}
            data={soldPurchaseList}
            renderItem={renderItem}
            getData={getData}
            navigation={navigation}
            dataPayload={garageVehiclesListPayload}
            usedIn={ROUTE.SOLDPURCHASE}
            onSearch={onListingSearch}
          />
        )}
      </>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  flatList: {
    paddingTop: responsiveHeight(2),
  },

  animatedView: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: responsiveFontSize(2),
    right: responsiveFontSize(2),
    height: responsiveFontSize(6.5),
    width: responsiveFontSize(6.5),
  },
  addButton: {
    height: responsiveFontSize(6.5),
    width: responsiveFontSize(6.5),
    borderRadius: responsiveFontSize(6.5) / 2,
    alignItems: 'center',
    justifyContent: 'center',

    ...ELEVATION,
    backgroundColor: Colors.blackLight,
  },
  rbsheetdraggableIcon: {
    backgroundColor: Colors.blackLight,
  },
  rbsheetcontainer: {
    backgroundColor: Colors.blackLight,
    padding: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {
    backgroundColor: 'transparent',
  },
});
