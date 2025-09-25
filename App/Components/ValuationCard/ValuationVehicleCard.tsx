import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, CARDBORDERRADIUS} from '../../Themes/Helpers';
import colors from '../../Themes/Colors';

export interface Props {
  title: any;
  price: any;
  description: any;
  exceptionCase: any;
  lowerRange: any;
  highRange: any;
}

const ValuationVehicleCard: React.FC<Props> = ({
  title,
  price,
  description,
  exceptionCase,
  lowerRange,
  highRange,
  from,
}) => {
  return (
    <View style={styles?.mainViewStyle}>
      <View style={styles?.titleView}>
        <Text style={styles?.textStyle}>{title}</Text>
        <Text
          style={[
            styles?.priceTextStyle,
            title === 'Eligible to receive' && styles?.eligiblePrice,
          ]}>
          {price}
        </Text>
      </View>
      <Text style={styles?.descriptionStyle}>{description}</Text>
      {from === 'Consign' && (
        <>
          <View style={styles.bottomCard}>
            <View style={styles.topRow}>
              <Text style={styles.heading}>{'Est. Listing Price'}</Text>
            </View>
            <View style={styles.bottomRow}>
              <Text style={styles.range}>
                {exceptionCase
                  ? exceptionCase
                  : lowerRange + '   -   ' + highRange}
              </Text>
            </View>
          </View>
        </>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainViewStyle: {
    backgroundColor: 'rgba(82,82,82,0.2)',
    marginTop: responsiveFontSize(1.5),
    width: '93%',
    alignSelf: 'center',
    color: Colors?.optionsView,
    ...CARDBORDERRADIUS,
    paddingBottom: responsiveHeight(2),
  },
  range: {
    fontSize: FONT_SIZE.x5Large,
    color: Colors.white,
    alignSelf: 'center',
    width: '100%',
    textAlign: 'center',
    fontFamily: Fonts.bold,
  },
  textStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(5),
    flexDirection: 'row',
  },
  titleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: responsiveHeight(4),
    paddingBottom: responsiveHeight(2),

    width: '95%',
    alignSelf: 'center',
  },
  priceTextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    marginRight: responsiveWidth(5),
  },
  triangle: {
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: responsiveFontSize(1),
    borderRightWidth: responsiveFontSize(1),
    borderBottomWidth: responsiveFontSize(1),
    alignSelf: 'flex-end',
    marginRight: responsiveWidth(14),
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgb(71,54,99)',

    transform: [{rotate: '180deg'}],
  },
  descriptionStyle: {
    color: Colors?.halfWhite,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.regular,
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.5),
    marginLeft: responsiveWidth(7),
  },
  bar: {
    width: '92%',
    ...BORDERRADIUSNew,
    backgroundColor: 'rgb(71,54,99)',
    height: responsiveHeight(4.5),
    marginTop: responsiveHeight(2),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomCard: {
    width: '92%',
    ...BORDERRADIUSNew,
    backgroundColor: colors.primaryBgColor,
    height: responsiveHeight(16.5),
    marginTop: responsiveHeight(7.5),
    alignSelf: 'center',
  },
  topRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    justifyContent: 'space-between',
    width: '85%',
    borderBottomWidth: 0.3,
    paddingBottom: responsiveHeight(1),
    borderBottomColor: colors.white,
  },
  bottomRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    justifyContent: 'space-between',
    width: '85%',
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
  eligiblePrice: {
    color: Colors?.editTextFunnel,
  },
  learnMoreStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  learnMoreView: {
    height: responsiveHeight(6.5),
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(88),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    backgroundColor: Colors?.newNotSelectedPrimary,
    marginTop: responsiveHeight(1),
    marginBottom: responsiveHeight(2),
  },
});

export default ValuationVehicleCard;
