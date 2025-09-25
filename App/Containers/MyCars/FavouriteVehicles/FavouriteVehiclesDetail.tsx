import cloneDeep from 'lodash/cloneDeep';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Listing} from '../';
import {
  GarageVehicleChanger,
  Loader,
  MyCarAdditionalInfo,
  MyCarsButtonsRow,
  ShowFeatures,
  Vehicle_Spec_History_Payment,
} from '../../../Components';
import {FONT_SIZE, PipeLineType} from '../../../Constants';
import {CategoryActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {confirmationSheetTypes} from '../../../Constants/Enumerations';
import FavouriteGrageContext from '../../../Context/FavouriteGarageContext/FavouriteGarageContext';
import {FillFavorite} from '../../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {catchError} from '../../../Utilities';

export const FavouriteVehiclesDetail = ({item, internet, ListPayload}: any) => {
  const dispatch = useDispatch();
  const favouriteVehicleContext = useContext(FavouriteGrageContext);

  const [currentItem, setcurrentItem] = useState(item);
  const [buttonList, setbuttonList] = useState([]);

  const favouriteVehiclesList = useSelector(
    (state: IState) => state?.category?.favouriteVehiclesList
  );
  const addGaragePayment = useSelector(
    (state: IState) => state?.vehicle?.addGaragePayment
  );

  const userId = useSelector((state: IState) => state?.user?.user.userId);

  const scrollRef: any = useRef<ScrollView>(null);

  const scrollToTop = () => {
    scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
  };

  const getCurrentIndex = useCallback(
    (index) => {
      setcurrentItem(favouriteVehiclesList?.data[index]);
      if (index === favouriteVehiclesList?.data?.length - 2) {
        if (internet) {
          let payload = cloneDeep(ListPayload);
          payload.pageNumber = payload.pageNumber + 1;

          dispatch(CategoryActions.favouriteVehiclesListRequest(payload, true));
        } else {
          catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [favouriteVehiclesList?.data]
  );

  useEffect(() => {
    setcurrentItem(item);
  }, [item]);

  useEffect(() => {
    setbuttonList(favouriteVehicleContext?.getFavouriteButtonList(currentItem));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentItem]);
  const onPressFav = () => {
    favouriteVehicleContext?.openConfirmationSheet(
      item,
      confirmationSheetTypes?.forSave
    );
  };
  return (
    <ScrollView
      ref={scrollRef}
      stickyHeaderIndices={[1]}
      bounces={false}
      disableScrollViewPanResponder={true}
      contentContainerStyle={styles.contentContainerStyle}
      keyboardShouldPersistTaps={'handled'}>
      <Loader loading={addGaragePayment?.loading} />

      <GarageVehicleChanger
        index={favouriteVehicleContext?.index}
        LoadingValue={favouriteVehiclesList?.loading}
        price
        list={favouriteVehiclesList?.data}
        internet={internet}
        listPayload={ListPayload}
        getCurrentIndex={getCurrentIndex}
        vehicleStatus={
          currentItem?.vehicleStatus === 4
            ? 'DeListed'
            : currentItem?.vehicleStatus === 2 &&
              currentItem?.lockedBy !== userId
            ? 'LOCKED'
            : 'Active'
        }
      />

      <Listing
        item={currentItem}
        type={PipeLineType.Garage}
        onPressFavourite={onPressFav}
        usedIn={ROUTE.FAVOURITEVEHICLES}
      />
      <Vehicle_Spec_History_Payment item={currentItem} Tabs={1} />
      <>
        <MyCarAdditionalInfo
          vehicle={currentItem}
          monthlyPrice={Math.ceil(currentItem?.estPayment)}
          Type={'Favourite'}
        />

        <MyCarsButtonsRow
          data={buttonList}
          type={'vertical'}
          newDesign={true}
        />

        <ShowFeatures
          titleSize={2.75}
          vehicle={currentItem}
          withVehicleStory={true}
          containerStyle={styles.containerStyle}
        />
      </>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  contentContainerStyle: {
    paddingBottom: responsiveHeight(10),
    backgroundColor: Colors.blackLight,
  },
  bioContainer: {padding: responsiveFontSize(2)},
  bioHeading: {
    color: Colors.white,
    fontSize: FONT_SIZE.x4Large,
    fontFamily: Fonts.bold,
    paddingBottom: responsiveHeight(1),
  },
  bioDescription: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveHeight(2.5),
  },
  containerStyle: {padding: '5%'},

  activityIndicator: {width: '10%', marginLeft: '9%'},
  textTransform: {textTransform: 'uppercase'},
  headingStyle: {
    color: Colors.white,
    marginHorizontal: '9%',
    marginVertical: '5%',
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.x3Large,
    fontFamily: Fonts.bold,
  },

  textStyle: {
    color: Colors.white,
    marginHorizontal: '9%',
    marginVertical: '2%',
    textTransform: 'lowercase',
    fontSize: FONT_SIZE.large,
    lineHeight: 25,
  },
});
