import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, Share, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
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
// eslint-disable-next-line

import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';

export const SoldPurchaseDetail = ({item, index}: any) => {
  const scrollRef = useRef<ScrollView>(null);

  const soldPurchaseList = useSelector(
    (state: IState) => state?.category?.soldPurchaseList
  );

  const [listedDaysAgo, setlistedDaysAgo] = useState(0);
  const [listedDaysleft, setlistedDaysleft] = useState(0);
  const [currentItem, setcurrentItem] = useState(item);
  const [itemsIndex, setItemIndex] = useState(0);

  const [buttonList, setbuttonList]: any = useState([]);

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
  useEffect(() => {
    setcurrentItem(item);
  }, [item]);
  useEffect(() => {
    let list: any[] = [];
    if (currentItem?.garageStatusId === 5) {
      if (currentItem?.tradeGarage) {
        list = [
          {
            id: 0,
            title: 'TRADED',
            disable: true,
            selected: true,
          },
        ];
      } else {
        list = [
          {
            id: 0,
            title: 'SOLD',
            disable: true,
            selected: true,
          },
        ];
      }
    } else if (currentItem?.garageStatusId === 6) {
      if (currentItem?.tradeGarage) {
        list = [
          {
            id: 0,
            title: 'TRADED',
            disable: true,
            selected: true,
          },
        ];
      } else {
        list = [
          {
            id: 0,
            title: 'PURCHASED',
            disable: true,
            selected: true,
          },
        ];
      }
    }

    setbuttonList(list);
  }, [currentItem]);

  const getCurrentIndex = useCallback((index) => {
    setItemIndex(index);
    setcurrentItem(soldPurchaseList?.data[index]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ScrollView
      stickyHeaderIndices={[1]}
      disableScrollViewPanResponder={true}
      bounces={false}
      ref={scrollRef}
      contentContainerStyle={styles.contentContainerStyle}
      keyboardShouldPersistTaps={'handled'}>
      <Loader loading={soldPurchaseList?.loading} fullScreen />

      <GarageVehicleChanger
        // type={'memberGarage'}
        index={index}
        list={soldPurchaseList?.data}
        getCurrentIndex={getCurrentIndex}
        LoadingValue={soldPurchaseList?.loading}
      />

      <Listing item={currentItem} type={PipeLineType.Garage} />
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
          </View>
        )}
        {currentItem?.orderFunnel && currentItem?.orderFunnel?.isCompleted ? (
          <ShareDocuments item={currentItem} usedIn={ROUTE.SOLDPURCHASE} />
        ) : null}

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
  changerContainer: {backgroundColor: Colors.blackLight},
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
