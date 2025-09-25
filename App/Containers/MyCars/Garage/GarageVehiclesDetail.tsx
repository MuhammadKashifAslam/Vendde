import cloneDeep from 'lodash/cloneDeep';
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ActivityIndicator,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Listing} from '../';
import {
  GarageVehicleChanger,
  Loader,
  MyCarsButtonsRow,
  ShareButton,
  ShareDocuments,
  ShowFeatures,
  Vehicle_Spec_History_Payment,
} from '../../../Components';
import {currentDate, FONT_SIZE, PipeLineType} from '../../../Constants';
import {CategoryActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import GarageContext from '../../../Context/GarageContext/GarageContext';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {catchError} from '../../../Utilities';
interface Props {
  navigation?: any;
  item?: any;
  index?: any;
  removeVehicle?: void;
  internet?: any;
  ListPayload?: any;
  getData?: void;
  cancelOrder?(item): void;
  returnRequest?(item): void;
}
export const GarageVehiclesDetail = ({item, index, internet, ListPayload}) => {
  const GarageVehicleContext = useContext(GarageContext);

  const dispatch = useDispatch();
  const scrollRef = useRef<ScrollView>(null);

  const user = useSelector((state: IState) => state?.user?.user);

  const garageVehiclesList = useSelector(
    (state: IState) => state?.category?.garageVehiclesList
  );
  // const myReturnFun = () => {
  //   returnRequest(item);
  // };
  const [listedDaysAgo, setlistedDaysAgo] = useState(0);
  const [listedDaysleft, setlistedDaysleft] = useState(0);
  const [currentItem, setcurrentItem] = useState(item);
  const [itemsIndex, setItemIndex] = useState(0);

  const [buttonList, setbuttonList] = useState([]);

  useEffect(() => {
    let date1 = currentDate(currentItem?.listingDate);
    let date2 = currentDate();
    setlistedDaysAgo(date2.diff(date1, 'days'));
    setlistedDaysleft(30 - listedDaysAgo);
  }, [currentItem, listedDaysleft, listedDaysAgo]);
  const share = async () => {
    try {
      const result = await Share.share({
        title: 'VENDDE',
        message:
          'Hi, I am using this awesome app you should also try this app. ',
        url: 'google.com',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {}
  };

  const scrollToTop = useCallback(() => {
    scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
  }, []);

  useEffect(() => {
    setcurrentItem(item);
  }, [item]);
  useEffect(() => {
    setbuttonList(GarageVehicleContext?.getGaragrButtonList(currentItem));
  }, [currentItem]);

  const getCurrentIndex = useCallback(
    (index) => {
      setItemIndex(index);
      setcurrentItem(garageVehiclesList.data[index]);

      if (index === garageVehiclesList?.data?.length - 2) {
        if (internet) {
          let payload = cloneDeep(ListPayload);
          payload.pageNumber = payload.pageNumber + 1;
          dispatch(CategoryActions.garageVehiclesListRequest(payload, true));
        } else {
          catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
        }
      }
    },
    [garageVehiclesList.data]
  );
  return (
    <ScrollView
      stickyHeaderIndices={[1]}
      disableScrollViewPanResponder={true}
      // bounces={false}
      ref={scrollRef}
      // refreshControl={
      //   <RefreshControl
      //     tintColor={Colors.white}
      //     colors={[Colors.white]}
      //     progressBackgroundColor={Colors.tabBarColor}
      //     refreshing={garageVehiclesList?.loading}
      //     onRefresh={getData}
      //   />
      // }
      contentContainerStyle={styles.contentContainerStyle}
      keyboardShouldPersistTaps={'handled'}>
      <Loader loading={garageVehiclesList.loading} fullScreen />

      <GarageVehicleChanger
        type={'memberGarage'}
        index={index}
        price
        list={garageVehiclesList?.data}
        internet={internet}
        listPayload={ListPayload}
        getCurrentIndex={getCurrentIndex}
        LoadingValue={garageVehiclesList?.loading}
      />

      <Listing
        item={currentItem}
        // scrollToTop={scrollToTop}
        type={PipeLineType.Garage}
        getCurrentIndex={itemsIndex}
      />
      <Vehicle_Spec_History_Payment item={currentItem} Tabs={3} />
      <>
        <MyCarsButtonsRow
          data={buttonList}
          type={'vertical'}
          newDesign={true}
        />

        {currentItem?.isActive && (
          <View style={styles.shareButtonWrapper}>
            <ShareButton onPress={share} />

            {listedDaysleft ? (
              <View style={styles.listingDetailWrapper}>
                {currentItem?.garageStatusId != 8 ? (
                  <>
                    <Text style={styles.ListingDetailtext}>
                      {`Listed ${listedDaysAgo} Days Ago `}
                    </Text>

                    <Text style={styles.ListingDetailDaystext}>
                      {`(${listedDaysleft < 0 ? 0 : listedDaysleft} days left)`}
                    </Text>
                  </>
                ) : null}
              </View>
            ) : (
              <ActivityIndicator
                style={styles.activityIndicator}
                size={responsiveFontSize(3)}
                color={Colors.favorite}
              />
            )}
          </View>
        )}

        <ShareDocuments item={currentItem} usedIn={ROUTE.MYCARS} />
        <ShowFeatures
          titleSize={2.75}
          vehicle={currentItem}
          containerStyle={styles.containerStyle}
          withVehicleStory={true}
        />
      </>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  containerStyle: {padding: '5%'},
  contentContainerStyle: {
    paddingBottom: responsiveHeight(4),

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
  // changerContainer: {backgroundColor: Colors.primary},
  headingIconWrapper: {
    flexDirection: 'row',
    marginVertical: '5%',
    alignItems: 'center',
  },

  activityIndicator: {width: '10%', marginLeft: '9%'},
  shareButtonWrapper: {
    // flex:1,
    width: responsiveWidth(95),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '5%',
    paddingVertical: '5%',
  },
  listingDetailWrapper: {
    // flex: 2,
    width: responsiveWidth(40),
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',

    marginRight: '5%',
  },

  textTransform: {textTransform: 'uppercase'},

  ListingDetailtext: {
    color: Colors.white,
    fontSize: 13,
  },
  ListingDetailDaystext: {
    color: Colors.golden,
    fontSize: 13,
    paddingLeft: 5,
    textTransform: 'uppercase',
  },

  headingStyle: {
    color: Colors.white,
    marginLeft: '9%',
    marginRight: '2%',

    textTransform: 'uppercase',
    fontSize: 22,
    fontFamily: Fonts.bold,
  },
});
