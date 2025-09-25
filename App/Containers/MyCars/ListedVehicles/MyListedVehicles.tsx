import cloneDeep from 'lodash/cloneDeep';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {MyCarsVehicleList} from '../../../Components';
import {CategoryActions, VehicleActions} from '../../../Constants/ActionNames';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {ListedVehiclesDetail, MyCarsListCard} from '../';
import {IState} from '../../../Models';
import {useFocusEffect} from '@react-navigation/native';
import {EventRegister} from 'react-native-event-listeners';
import {useRecieveListner} from '../../../CustomHooks';
import {EventNames} from '../../../Constants/Enumerations';
import {responsiveHeight} from 'react-native-responsive-dimensions';

export const MyListedVehicles = ({navigation}) => {
  const listedVehiclesList = useSelector(
    (state: IState) => state?.category?.listedVehiclesList
  );
  const listedVehiclesListPayload = useSelector(
    (state: IState) => state?.category?.listedVehiclesListPayload
  );
  const CarDetailShow = useSelector(
    (state: IState) => state?.vehicle?.CarDetailShow
  );

  const dispatch = useDispatch();
  const isListOnEnd = useRef(false);
  const showDetailRef = useRef(false);
  const showDetailListnerReciever = useRef();
  const [showDetail, setshowDetail] = useState(false);
  const [index, setindex] = useState(0);

  const changeView = () => {
    showDetailRef.current = !showDetailRef.current;
    setshowDetail(showDetailRef.current);
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.showDetail);

  useEffect(() => {
    let payload = cloneDeep(listedVehiclesListPayload);
    payload.pageNumber = 1;
    dispatch(CategoryActions.listedVehiclesListRequest(payload));
  }, []);

  // useEffect(() => {
  //   if (listedVehiclesList.data) {
  //     if (CarDetailShow?.ListedCarDetailShow === true) {
  //       let payload = {value: !CarDetailShow?.ListedCarDetailShow, type: 2};
  //       dispatch(VehicleActions.CarDetailShow(payload));
  //     }
  //   }
  // }, [listedVehiclesList.data]);

  const getData = () => {
    let payload = cloneDeep(listedVehiclesListPayload);
    payload.pageNumber = 1;
    dispatch(CategoryActions.listedVehiclesListRequest(payload));
  };

  const onPress = (index) => {
    setindex(index);

    let payload = {value: !CarDetailShow?.ListedCarDetailShow, type: 2};
    // dispatch(VehicleActions.CarDetailShow(payload));
    changeView();
  };
  const renderItem = ({item, index}) => {
    return (
      <MyCarsListCard
        navigation={navigation}
        item={item}
        onPress={() => onPress(index)}
        usedIn={ROUTE.MyListedVehicles}
      />
    );
  };

  const onEndReached = (payload) => {
    if (
      // distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      listedVehiclesList?.loading ||
      listedVehiclesList?.paginationLoading ||
      listedVehiclesList?.noMoreData
    )
      return;

    // let payload = cloneDeep(listedVehiclesListPayload);
    // payload.pageNumber = payload.pageNumber + 1;

    dispatch(CategoryActions.listedVehiclesListRequest(payload, true));

    isListOnEnd.current = true;
  };
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };
  const onListingSearch = async (text: any) => {
    // setSearchText(text);
    let payLoad = cloneDeep(listedVehiclesListPayload);
    payLoad.pageNumber = 1;
    payLoad.searchText = text;
    // if (text.replace(/^\s+|\s+$/g, '') === '') {
    // dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    dispatch(CategoryActions.listedVehiclesListRequest(payLoad));
    // }
  };
  return (
    <View style={styles.container}>
      {showDetail &&
      listedVehiclesList?.data &&
      listedVehiclesList?.data.length > 0 ? (
        <ListedVehiclesDetail
          item={listedVehiclesList?.data[index]}
          index={index}
          internet={true}
          ListPayload={listedVehiclesListPayload}
          navigation={navigation}
        />
      ) : (
        <MyCarsVehicleList
          onEndReached={onEndReached}
          contentContainerStyle={styles.flatList}
          onScrollBegin={onScrollBegin}
          data={listedVehiclesList}
          renderItem={renderItem}
          getData={getData}
          navigation={navigation}
          dataPayload={listedVehiclesListPayload}
          usedIn={ROUTE.MyListedVehicles}
          onSearch={onListingSearch}
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.blackLight},
  flatList: {
    paddingTop: responsiveHeight(2),
  },
});
