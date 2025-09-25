import React, {useEffect, useState} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ShareButton, ToolTipComponent} from '../../Components';
import {currentDate, FONT_SIZE, toolTipTypes} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {shareVehicle} from '../../Utilities';

export interface Props {
  monthlyPrice?: any;
  Type?: any;
  listingDate?: any;
  vehicle?: any;
}

const MyCarAdditionalInfo: React.FC<Props> = ({
  monthlyPrice,
  Type,
  listingDate,
  vehicle,
}) => {
  const [listedDaysAgo, setlistedDaysAgo] = useState(0);
  const [listedDaysleft, setlistedDaysleft] = useState(0);

  const onShare = () => {
    shareVehicle(vehicle);
  };

  useEffect(() => {
    setlistedDaysAgo(currentDate().diff(currentDate(listingDate), 'days'));
    setlistedDaysleft(30 - listedDaysAgo);
  }, [listingDate]);
  //listedDaysAgo
  return (
    <View style={styles.shareButtonWrapper}>
      {Type === 'Favourite' ? null : <ShareButton onPress={onShare} />}
      {Type === 'Favourite' ? (
        <View>
          <ToolTipComponent
            style={styles.listingDetailWrapper}
            type={toolTipTypes?.estimatedPaymentMarketPlace}
            title={` Est. payment - $ ${monthlyPrice}/mth`}
          />

          <ToolTipComponent
            style={styles.listingDetailWrapper}
            type={toolTipTypes?.costOfDelivery}
            title={` Est. time of delivery - 2 weeks`}
          />
        </View>
      ) : listedDaysleft !== null ? (
        <View style={styles.listingDetailWrapperListed}>
          <Text style={styles.ListingDetailtext}>
            {`Listed ${listedDaysAgo}  Days Ago `}
          </Text>
          <Text style={styles.ListingDetailDaystext}>
            {`(${listedDaysleft < 0 ? 0 : listedDaysleft} days left )`}
          </Text>
        </View>
      ) : (
        <ActivityIndicator
          style={styles.activityIndicator}
          size={responsiveFontSize(3)}
          color={Colors.favorite}
        />
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  shareButtonWrapper: {
    width: responsiveWidth(95),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: '5%',
    paddingVertical: '5%',
  },
  activityIndicator: {width: '10%', marginLeft: '9%'},
  infoWrapper: {
    marginHorizontal: responsiveFontSize(1),
  },
  toolTipTextWithPadding: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingTop: responsiveFontSize(2),
    lineHeight: responsiveFontSize(2.5),
  },

  toolTipContainer: {paddingHorizontal: '2%'},
  toolTipText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveFontSize(2.5),
  },
  toolTipHeaderText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,

    lineHeight: responsiveFontSize(3),
  },
  toolTipContainerColor: {
    backgroundColor: Colors.primaryBorderColor,
    // marginBottom: responsiveHeight(6),
    padding: responsiveFontSize(2),
    borderRadius: 4,
  },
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
  listingDetailWrapper: {
    flexDirection: 'row-reverse',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  listingDetailWrapperListed: {
    width: responsiveWidth(30),
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
});

export default MyCarAdditionalInfo;
