import React from 'react';
import {StyleSheet, View, Text, ScrollView} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, IOS, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {Button, NavigationButton} from '../../Components';
import Header from './Header';
import {ROUTE} from '../../Navigation/RouteNames';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {DoneIcon} from '../../Images/SVGIcons/SvgIcons';
export interface Props {}
const Step: React.FC<Props> = ({}) => {
  return (
    <View style={styles.mainContainer}>
      <Header progress={ROUTE.LASTSCREEN} title={'Pre-qualification'} />
      <View style={{marginTop: responsiveHeight(12)}}></View>
      <DoneIcon
        height={responsiveFontSize(30)}
        width={responsiveFontSize(30)}
        fill={colors.white}
      />
      <Text style={styles.haderText}>That’s it. All done!</Text>
      <Text style={styles.detail}>
        Thank you for completing your pre-qualification. This information will
        be saved to your profile and available for your Venddor to view as
        needed when negotiating with banks on your behalf.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: 'center',

    backgroundColor: Colors.primaryBgColor,
  },
  container: {
    marginTop: responsiveHeight(5),
    alignItems: 'center',
    ...BORDERRADIUSNew,
    width: responsiveWidth(95),
    alignSelf: 'center',
    backgroundColor: Colors.grey,
  },
  haderText: {
    textAlign: 'center',
    backgroundColor: 'rgba(89, 88, 93, 0.1)',
    color: colors.white,
    alignSelf: 'center',
    fontSize: FONT_SIZE.x4Large,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(7),
  },
  credit: {
    fontSize: FONT_SIZE.x4Large,
    marginTop: responsiveHeight(2.5),
    fontFamily: Fonts.bold,
    alignSelf: 'center',
    color: Colors.white,
  },
  detail: {
    fontSize: FONT_SIZE.large,
    color: Colors.white,
    width: responsiveWidth(90),
    lineHeight: responsiveHeight(2.8),
    textAlign: 'center',
    marginTop: responsiveHeight(5),
    alignSelf: 'center',
  },
  bottomText: {
    textAlign: 'center',
    lineHeight: responsiveHeight(2),
  },
  button: {
    width: responsiveWidth(85),
    height: responsiveHeight(8),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveHeight(4),
    marginBottom: responsiveHeight(8),
  },
  under: {
    fontSize: FONT_SIZE.x7Large,
    fontWeight: 'bold',
    marginTop: responsiveHeight(1.5),
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  subPrime: {
    fontSize: FONT_SIZE.small,
    color: Colors.lightText,
  },
});

export default Step;
