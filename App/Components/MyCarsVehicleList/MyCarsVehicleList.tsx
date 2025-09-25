import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import {EventRegister} from 'react-native-event-listeners';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {cloneDeep, keyExtractor} from '../../Utilities';

import {useDispatch} from 'react-redux';
import {
  Button,
  FooterComponent,
  GarageListingLoader,
  GradientButton,
  MyCarsEmptyList,
  SearchBar,
} from '../';
import {FONT_SIZE, PlaceHolders, SIZE} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesStyle,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {
  getEmptyMyCarsHeadingText,
  getEmptyMyCarsScreenText,
  getLength,
} from '../../Utilities';
import {useRecieveListner} from '../../CustomHooks';
import {EventNames} from '../../Constants/Enumerations';
export interface Props {
  onEndReached(payload: any): void;
  onSearch(searchvalue: any): void;
  onScrollBegin(): void;
  data: any;
  renderItem({item, index}: any): void;
  getData(): any;
  navigation: any;
  dataPayload: any;
  usedIn: any;
  userManagement: any;
  contentContainerStyle?: StyleProp<ViewStyle>;
  index: any;
}

const MyCarsVehicleList: React.FC<Props> = ({
  onEndReached,
  onScrollBegin,
  data,
  renderItem,
  getData,
  navigation,
  dataPayload,
  usedIn,
  userManagement,
  onSearch,
  contentContainerStyle,
  index,
}) => {
  const dispatch = useDispatch();
  const ref = useRef(null);
  const [searchString, setsearchString] = useState('');
  const changeView = () => {
    if (ref.current) {
      ref.current.scrollToOffset({y: 0, animated: true});
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  const addNewVehicle = () => {
    const onPress = () => {
      if (usedIn === ROUTE.Garage) {
        navigation.navigate(ROUTE.SCANVINSCREEN);
        dispatch(VehicleActions.addVehicleFromRequest(ROUTE.MYCARS));
      } else {
        navigation.navigate(ROUTE.MARKETPLACE);
      }
    };

    if (usedIn === ROUTE.MyFavouriteVehicles || usedIn === ROUTE.SOLDPURCHASE) {
      onPress();
      return;
    }

    allowedModulesOnPress(userManagement?.isAddGarageEnable, onPress);
  };
  const getDataCheck = () => {
    return (
      !searchString &&
      (data?.data === null ||
        data?.data === undefined ||
        data?.data?.length === 0)
    );
  };
  const getChecked = () => {
    return (
      data.loading &&
      (data?.data === null ||
        data?.data === undefined ||
        data?.data?.length === 0)
    );
  };
  const onEndReach = () => {
    if (data.loading || data.paginationLoading || data?.noMoreData) {
      return;
    } else {
      let payload = cloneDeep(dataPayload);
      payload.pageNumber = payload.pageNumber + 1;
      usedIn === ROUTE.SOLDPURCHASE ? null : onEndReached(payload);
    }
  };

  const getButtonTitle = () => {
    if (usedIn === ROUTE.Garage) {
      return allowedModulesTitle(
        userManagement?.isAddGarageEnable,
        'Add New Vehicle'
      );
    } else {
      return (
        (usedIn === ROUTE.MyFavouriteVehicles ||
          usedIn === ROUTE.SOLDPURCHASE) &&
        'Shop the marketplace'
      );
    }
  };
  const getItemLayout = (data: any, index: number) => ({
    length: SIZE.small2 + responsiveHeight(17.5),
    offset: (SIZE.small2 + responsiveHeight(17.5)) * index,
    index,
  });
  const isButtonDisabled = () => {
    if (usedIn === ROUTE.MyFavouriteVehicles || usedIn === ROUTE.SOLDPURCHASE) {
      return false;
    }
    return allowedModulesDisabled(userManagement?.isAddGarageEnable, false);
  };

  const getButtonStyle = () => {
    if (usedIn === ROUTE.MyFavouriteVehicles || usedIn === ROUTE.SOLDPURCHASE) {
      return styles.option;
    }
    return allowedModulesStyle(
      userManagement?.isAddGarageEnable,
      styles.option
    );
  };
  const onChangeTextValue = (value) => {
    // __DEV__ && console.log(JSON.stringify(searchString, null, 8));
    if (value === '') {
      setsearchString(null);
    } else {
      setsearchString(value);
    }
  };

  useEffect(() => {
    if (searchString === '') {
    } else if (searchString !== '') {
      const timeoutId = setTimeout(
        () => onSearch && onSearch(searchString),
        100
      );
      return () => clearTimeout(timeoutId);
    } else if (searchString === null) {
      onSearch('');
    }
  }, [searchString]);
  const freshData = () => {
    setsearchString(null);

    getData();
  };
  return (
    <>
      {getDataCheck() ? null : usedIn === ROUTE.SOLDPURCHASE ||
        usedIn === ROUTE.MyListedVehicles ? null : (
        <SearchBar
          style={styles.searchBar}
          textInputStyle={styles.textInput}
          textInputContainer={styles.textInputContainer}
          value={searchString}
          withIcon
          // placeholderTextColor={Colors.searchBarPlaceholder}
          onChangeText={onChangeTextValue}
          placeholder={PlaceHolders?.searchVehicle}
          // searchIconColor={Colors.searchBarPlaceholder}
        />
      )}
      {getChecked() ? (
        <GarageListingLoader />
      ) : (
        <>
          <FlatList
            initialScrollIndex={
              index && getLength(data?.data) > index ? index : 0
            }
            ref={ref}
            maxToRenderPerBatch={60}
            onEndReached={onEndReach}
            onEndReachedThreshold={0.9}
            onMomentumScrollBegin={onScrollBegin}
            getItemLayout={getItemLayout}
            contentContainerStyle={
              getLength(data?.data)
                ? [LISTPADDINGBOTTOM, contentContainerStyle]
                : styles.contentContainer
            }
            refreshControl={
              <RefreshControl
                tintColor={Colors.white}
                colors={[Colors.white]}
                progressBackgroundColor={Colors.tabBarColor}
                refreshing={data?.loading}
                onRefresh={freshData}
              />
            }
            showsVerticalScrollIndicator={false}
            data={data?.data}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            // ListHeaderComponent={
            //   <SearchBar
            //     style={styles.searchBar}
            //     textInputStyle={styles.textInput}
            //     textInputContainer={styles.textInputContainer}
            //     value={searchString}
            //     withIcon
            //     placeholderTextColor={Colors.searchBarPlaceholder}
            //     onChangeText={onChangeTextValue}
            //     placeholder={'Search make and modal'}
            //     searchIconColor={Colors.searchBarPlaceholder}
            //   />
            // }
            ListEmptyComponent={
              <MyCarsEmptyList
                type={usedIn}
                text={getEmptyMyCarsScreenText(usedIn)}
                headingText={
                  searchString
                    ? 'Oops! No Vehicle available'
                    : getEmptyMyCarsHeadingText(usedIn)
                }
              />
            }
            ListFooterComponent={
              data.paginationLoading ? (
                <GarageListingLoader />
              ) : (
                <>
                  {data?.data && usedIn === ROUTE.SOLDPURCHASE ? (
                    <GradientButton
                      style={styles.option}
                      title={
                        usedIn === ROUTE.SOLDPURCHASE && 'Shop the marketplace'
                      }
                      onPress={addNewVehicle}
                    />
                  ) : !data?.data &&
                    usedIn !== ROUTE.MyListedVehicles ? null : (
                    <FooterComponent
                      loading={data.paginationLoading}
                      loaderComponent={<GarageListingLoader />}
                      haveNoMoreData={data?.noMoreData}
                      text={'No More Vehicles'}
                      dataSize={data?.data?.length}
                      lessItemThanPageSize={dataPayload?.pageNumber > 1}
                    />
                  )}
                </>
              )
            }
          />
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    // paddingTop: responsiveHeight(5),
  },
  searchBar: {
    // borderWidth: responsiveHeight(0.2),
    // borderColor: Colors.grey,
    backgroundColor: Colors.searchbarBackground,
    // width: responsiveWidth(88),
    height: responsiveFontSize(7.2),
    marginBottom: responsiveFontSize(2),
    // borderRadius: responsiveFontSize(8),
    width: responsiveWidth(100),
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 0,
  },
  textInput: {
    color: Colors.white,
    // fontSize: FONT_SIZE.x1Large,
    paddingLeft: responsiveWidth(0.4),
  },
  textInputContainer: {
    flex: 1,
  },
  option: {
    width: responsiveWidth(90),
    alignSelf: 'center',

    height: responsiveHeight(9),
    marginVertical: responsiveHeight(5),
  },
  optionsText: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.light,
  },
});

export default MyCarsVehicleList;
