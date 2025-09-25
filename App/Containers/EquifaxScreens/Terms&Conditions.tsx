import React from 'react';
import {StyleSheet, View, Text, ScrollView} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, IOS, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {Button, NavigationButton} from '../../Components';
import Header from './Header';
import {ROUTE} from '../../Navigation/RouteNames';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
export interface Props {}
const Step: React.FC<Props> = ({}) => {
  return (
    <View style={styles.mainContainer}>
      <Header title={'Pre-qualification'} />
      <Text style={styles.haderText}>Consent To Use Information</Text>
      <ScrollView contentContainerStyle={LISTPADDINGBOTTOM}>
        <View style={styles.container}>
          <Text style={styles.detail}>
            I consent to Vendde obtaining my Equifax “Free Credit Snapshot” and
            “Credit Score Rate” (6.99% - 19.99%) after I verify my identity, and
            accessing the credit snapshot for the purposes of identity
            verification. I agree to receive offers from Vendde and their
            partners. Consent can be withdrawn at any time. The Free Credit
            Snapshot is powered by Equifax Canada Co. (“Equifax”). The Equifax
            Credit Score (http://www.equifax.ca) is based on Equifax’s
            proprietary model and may not be the same score used by third
            parties to assess your creditworthiness. The provision of this score
            to you is intended for your own educational use. Third parties will
            take into consideration other information in addition to a credit
            score when evaluating your creditworthiness. Certain third-party
            service providers, such as payment gateways and other payment
            transaction processors, have their own privacy policies in respect
            to the information we are required to provide to them for your
            purchase-related information. For these providers, we recommend that
            you read their privacy policies so you can understand the manner in
            which your personal information will be handled by these providers.
          </Text>
        </View>
        {/* <Text style={[styles.detail, styles.bottomText]}>
          By continuing, you hereby agree to have your credit pulled at your
          Venddor’s discretion.
        </Text>
        <Button
          title={'START NOW'}
          onPress={() => navigation.navigate(ROUTE.CURRENTADDRESS)}
          style={styles.button}
        /> */}
      </ScrollView>
      <NavigationButton
        buttonType="prev"
        onNextPressed={() => navigation.navigate(ROUTE.LASTSCREEN)}
        onBackPressed={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {flex: 1, backgroundColor: Colors.primaryBgColor},
  container: {
    marginTop: responsiveHeight(2),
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
    width: '100%',
    paddingVertical: responsiveHeight(1.5),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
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
    width: responsiveWidth(86),
    lineHeight: responsiveHeight(2.8),
    paddingVertical: responsiveHeight(3),
    alignSelf: 'center',
    textAlign: 'justify',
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
