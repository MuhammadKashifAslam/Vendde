import cloneDeep from 'lodash/cloneDeep';
import React, {useContext, useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {FavouriteVehiclesDetail, MyCarsListCard} from '../';
import {MyCarsVehicleList} from '../../../Components';
import {navigation} from '../../../Constants';
import {CategoryActions} from '../../../Constants/ActionNames';
import {
  confirmationSheetTypes,
  EventNames,
} from '../../../Constants/Enumerations';
import FavouriteGrageContext from '../../../Context/FavouriteGarageContext/FavouriteGarageContext';
import {useRecieveListner} from '../../../CustomHooks';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';

const MyFavouriteVehicles = () => {
  const favouriteVehicleContext = useContext(FavouriteGrageContext);
  const favouriteVehiclesList = useSelector(
    (state: IState) => state?.category?.favouriteVehiclesList
  );
  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const favouriteVehiclesListPayload = useSelector(
    (state: IState) => state?.category?.favouriteVehiclesListPayload
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const toggleFavorite = useSelector(
    (state: IState) => state?.vehicle?.toggleFavorite
  );

  const dispatch = useDispatch();
  const isListOnEnd = useRef(false);
  const showDetailRef = useRef(false);
  const firstTime = useRef(true);
  const [showDetail, setshowDetail] = useState(false);

  const changeView = () => {
    showDetailRef.current = !showDetailRef.current;

    setshowDetail(showDetailRef.current);
  };
  const useRecieve = useRecieveListner(changeView, EventNames?.showDetail);

  useEffect(() => {
    let payload = cloneDeep(favouriteVehiclesListPayload);
    payload.pageNumber = 1;

    dispatch(CategoryActions.favouriteVehiclesListRequest(payload));

    if (firstTime.current) {
      firstTime.current = false;
    } else {
      if (showDetailRef.current) {
        changeView();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toggleFavorite]);

  const getData = () => {
    let payload = cloneDeep(favouriteVehiclesListPayload);
    payload.pageNumber = 1;

    dispatch(CategoryActions.favouriteVehiclesListRequest(payload));
  };

  const onPress = (index: any) => {
    favouriteVehicleContext?.setindex(index);
    changeView();
  };

  const renderItem = ({item, index}: any) => {
    return (
      <MyCarsListCard
        navigation={navigation}
        item={item}
        usedIn={ROUTE.FAVOURITEVEHICLES}
        onPress={() => {
          onPress(index);
        }}
        userManagement={userManagement}
        unSave={() =>
          favouriteVehicleContext?.openConfirmationSheet(
            item,
            confirmationSheetTypes?.forSave
          )
        }
        userId={userId}
      />
    );
  };

  const onEndReached = (payload: any) => {
    if (
      // distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      favouriteVehiclesList?.loading ||
      favouriteVehiclesList?.paginationLoading ||
      favouriteVehiclesList?.noMoreData
    )
      return;

    dispatch(CategoryActions.favouriteVehiclesListRequest(payload, true));

    isListOnEnd.current = true;
  };
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };
  const onListingSearch = async (text: any) => {
    // setSearchText(text);
    let payLoad = cloneDeep(favouriteVehiclesListPayload);
    payLoad.pageNumber = 1;
    payLoad.searchText = text;
    // if (text.replace(/^\s+|\s+$/g, '') === '') {
    // dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    dispatch(CategoryActions.favouriteVehiclesListRequest(payLoad));
    // }
  };
  return (
    <View style={styles.container}>
      {showDetail &&
      favouriteVehiclesList?.data &&
      favouriteVehiclesList?.data.length > 0 ? (
        <FavouriteVehiclesDetail
          item={favouriteVehiclesList?.data[favouriteVehicleContext?.index]}
          index={favouriteVehicleContext?.index}
          internet={true}
          ListPayload={favouriteVehiclesListPayload}
        />
      ) : (
        <MyCarsVehicleList
          index={favouriteVehicleContext?.index}
          onEndReached={onEndReached}
          userManagement={userManagement}
          onScrollBegin={onScrollBegin}
          data={favouriteVehiclesList}
          renderItem={renderItem}
          getData={getData}
          navigation={navigation}
          dataPayload={favouriteVehiclesListPayload}
          usedIn={ROUTE.MyFavouriteVehicles}
          onSearch={onListingSearch}
        />
      )}
    </View>
  );
};
export default MyFavouriteVehicles;
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.blackLight},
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
