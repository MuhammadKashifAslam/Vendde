import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  Button,
  GradientButton,
  Initial,
  ListingAgreementCard,
} from '../../Components';
import {FONT_SIZE, TermsAndConditions, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import Header from './Header';
import {ROUTE} from '../../Navigation/RouteNames';
import {useSelector} from 'react-redux';
import {getInitials, openLink} from '../../Utilities';

export interface Props {}
const Step: React.FC<Props> = ({route}) => {
  const preAddress = route?.params?.isPrevious;
  const [init1, setInit1]: any = useState(false);
  const [init2, setInit2]: any = useState(false);
  const [initials, setInitials]: any = useState();
  const user = useSelector((state: IState) => state?.user?.user);

  useEffect(() => {
    setInitials(getInitials(user?.firstName, user?.lastName));
  }, []);
  return (
    <View style={styles.container}>
      <Header
        title={'Pre-qualification'}
        type={'step1'}
        progress={preAddress ? 35 : 90}
        subTitle={'Consent'}
      />

      <Text style={styles.text}>
        One final step before we have lenders competing for your business.
      </Text>
      <View style={styles.topBox}>
        <Text style={styles.innerText}>Please initial below</Text>
        <View style={styles.tap}>
          <Text style={styles.textStyle}>
            I have read the{' '}
            {
              <Text
                onPress={() => {
                  navigation.navigate(ROUTE.TERMSANDCONDITIONS);
                }}
                style={styles.underLine}>
                Consent to Use Information{' '}
              </Text>
            }
            form and I acknowledge and agree to the terms.
          </Text>
          <Initial
            tapName={'SIGN'}
            onTap={() => setInit1(true)}
            nameInitial={initials}
            showInitial={init1}
            iconStyle={styles.tapIcon}
            seperatorStyle={styles.seperatorStyle}
            initialStyle={styles.initialStyle}
            innerColor={'#7700ED'}
          />
        </View>
        <View style={styles.tap}>
          <Text style={styles.textStyle}>
            I have read Vendde’s{' '}
            <Text
              onPress={() => openLink(TermsAndConditions)}
              style={styles.underLine}>
              Terms of Service
            </Text>{' '}
            <Text
              onPress={() => openLink(TermsAndConditions)}
              style={styles.underLine}>
              Privacy Policy
            </Text>{' '}
            and I acknowledge and agree to the terms.
          </Text>
          <Initial
            onTap={() => setInit2(true)}
            tapName={'SIGN'}
            nameInitial={initials}
            showInitial={init2}
            iconStyle={styles.tapIcon}
            seperatorStyle={styles.seperatorStyle}
            initialStyle={styles.initialStyle}
            innerColor={'#7700ED'}
          />
        </View>
      </View>

      <GradientButton
        disabled={!init1 || !init2}
        title={'Submit Pre-qualification'}
        onPress={() => navigation.navigate(ROUTE.LASTSCREEN)}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryLight,

    alignItems: 'center',
  },
  seperatorStyle: {marginTop: responsiveHeight(2)},
  initialStyle: {
    marginBottom: responsiveHeight(3),
  },
  textStyle: {
    color: Colors.white,
    marginLeft: responsiveWidth(6),
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(55),
    marginTop: responsiveHeight(4),
    lineHeight: responsiveFontSize(2.5),
  },
  underLine: {textDecorationLine: 'underline'},
  tapIcon: {
    width: responsiveFontSize(6.6),
    height: responsiveFontSize(6.6),
    borderRadius: responsiveFontSize(6.6) / 2,
    alignItems: 'center',
    backgroundColor: '#9F78F4',
    borderColor: '#9F78F4',
    borderWidth: 0,
    justifyContent: 'center',
  },
  contentWrapper: {flexDirection: 'row'},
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
  btnView: {
    marginTop: responsiveHeight(1),
  },
  button: {
    width: responsiveWidth(88),
    height: responsiveFontSize(8),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveFontSize(2),
    ...BORDERRADIUSNew,
    marginTop: responsiveFontSize(7),
  },
  btn: {
    width: responsiveWidth(90),
    backgroundColor: 'rgba(89, 88, 93, 0.2)',
    margin: responsiveWidth(1.5),
    height: responsiveHeight(6.5),
    ...BORDERRADIUSNew,
  },
  text: {
    textAlign: 'center',
    color: colors.white,
    alignSelf: 'center',
    width: '90%',
    paddingVertical: responsiveHeight(4),
    fontSize: FONT_SIZE.large,
  },
  topBox: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    height: responsiveHeight(45),
    ...BORDERRADIUSNew,
    width: responsiveWidth(95),
  },
  innerText: {
    marginVertical: responsiveHeight(3),
    textAlign: 'center',
    color: colors.white,
    fontSize: FONT_SIZE.x2Large,
    fontFamily: Fonts.bold,
  },
  tap: {flexDirection: 'row', alignSelf: 'center'},
});

export default Step;
