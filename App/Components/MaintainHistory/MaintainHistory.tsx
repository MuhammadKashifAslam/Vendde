import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, IOS, newDateFormat} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {getCommaSeparatedValue} from '../../Utilities';
import Separator from '../Separator/Separator';
export interface Props {
  items: any;
}

const HistoryMaintain = ({item}) => {
  return (
    <View style={styles.container}>
      <ScrollView>
        {item?.first_seen_at_date ? (
          <View style={styles.MainView}>
            <Text style={styles.dateStyle}>
              {newDateFormat(item?.first_seen_at_date)}
            </Text>
            {item?.miles && <Separator style={styles.singleLine} />}

            <Text style={styles.mileageStyle}>
              {item?.miles
                ? getCommaSeparatedValue(item?.miles) + ' ' + 'kms'
                : null}
            </Text>
            {item.price && <Separator style={styles.singleLine} />}
            <Text style={styles.priceStyle}>
              {item.price ? `$` + getCommaSeparatedValue(item.price) : null}
            </Text>
          </View>
        ) : item?.createdDate ? (
          <View style={styles.MainView}>
            <Text style={styles.dateStyle}>
              {newDateFormat(item?.createdDate)}
            </Text>
            <Separator style={styles.singleLine} />
            <Text style={styles.descriptionStyle}>{item?.title} </Text>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors.optionsView,
  },
  dateStyle: {
    color: Colors.white,
    paddingHorizontal: responsiveWidth(1),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
  },
  descriptionStyle: {
    color: Colors.white,
    flex: 1,
    paddingHorizontal: responsiveWidth(1),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
  },
  mileageStyle: {
    color: Colors.white,
    paddingHorizontal: responsiveWidth(1),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
  },
  priceStyle: {
    color: Colors.white,
    flex: 1,
    paddingHorizontal: responsiveWidth(1),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
  },
  MainView: {
    flexDirection: 'row',
    flex: 2,
    paddingLeft: responsiveWidth(4),
  },
  singleLine: {
    color: Colors.white,
    fontWeight: 'bold',
    width: responsiveWidth(2),
    marginTop: IOS ? responsiveHeight(0.8) : responsiveHeight(1.1),
    height: responsiveHeight(0.2),
    borderRadius: responsiveFontSize(1),
    backgroundColor: Colors.white,
  },
});

export default HistoryMaintain;
