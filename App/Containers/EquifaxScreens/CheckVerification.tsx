import React, {useEffect} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, GradientButton, Loader, SpeedOMeter} from '../../Components';
import {FONT_SIZE, navigation} from '../../Constants';
import {EquiFaxActions, UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import Header from './Header';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {EquifaxLogo} from '../../Images/SVGIcons/SvgIcons';
export interface Props {}
const Step: React.FC<Props> = ({}) => {
  const payload = useSelector(
    (state: IState) => state?.equifax?.getEquiFaxQuestion?.payload
  );
  const userId = useSelector((state: IState) => state.user.user?.userId);
  const score = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data
  );
  const getUserAttribute = useSelector(
    (state: IState) => state?.user?.getUserAttribute
  );
  const dispatch = useDispatch();
  useEffect(() => {
    let s1 = payload.dobMonth.length === 1 ? '-0' : '-';
    let s2 = payload.dobDay.length === 1 ? '-0' : '-';
    let newPayload = {
      postalCode: payload.postalCode,
      city: payload.city,
      firstName: payload.firstName,
      lastName: payload.lastName,
      provincecode: payload.province,
      streetName: payload.addressLine,
      civicNumber: '150',
      customerReferenceNumber: '2495',
      eCOAInquiryType: 'I',
      jointAccessIndicator: 'N',
      dateOfBirth:
        payload.dobYear + s1 + payload.dobMonth + s2 + payload.dobDay,
    };
    dispatch(UserActions.getUserAttributeRequest(userId));
    dispatch(EquiFaxActions.getScoreRequest(newPayload));
  }, []);
  return (
    <View style={styles.mainContainer}>
      <Header title={'Credit Snapshot'} />
      <Text style={styles.haderText}>Your Results</Text>
      {(score && score?.eqScore === null) || score === null ? (
        <View style={styles.emptyView}>
          <Text style={[styles.text]}>
            Oops! It seems like we are not able to verify you. Please contact
            Vendde Agency from your chat.
          </Text>
          <GradientButton
            title={'PROCEED TO PREQUALIFICATION'}
            onPress={() => navigation.navigate(ROUTE.OWNERORRENTER)}
            style={styles.proceedButton}
          />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            <Loader fullScreen loading={score?.loading} />
            <EquifaxLogo width={responsiveFontSize(15)} fill={colors.white} />
            <View style={{marginTop: responsiveHeight(-6)}}>
              <SpeedOMeter
                size={responsiveFontSize(29)}
                speed={score?.eqScore}
                color={'transparent'}
              />
              <View style={{alignItems: 'center'}}>
                <Text style={styles.subPrime}>
                  Credit Range{' '}
                  <Text style={[styles.subPrime, {color: Colors.white}]}>
                    Prime
                  </Text>
                </Text>
              </View>
            </View>
            <Text style={styles.credit}>
              Thank you for completing {'\n'}your credit snapshot.
            </Text>
            <Text style={styles.detail}>
              The platform has been updated with your estimated financing rate.
            </Text>
            <GradientButton
              title={'Complete your pre-qualification'}
              onPress={() => navigation.navigate(ROUTE.OWNERORRENTER)}
              style={[styles.button, {marginTop: responsiveFontSize(7)}]}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderRadius: responsiveWidth(1),
    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingVertical: responsiveFontSize(5),
  },
  mainContainer: {flex: 1, backgroundColor: Colors.primaryBgColor},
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
  emptyView: {
    height: responsiveFontSize(60),
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    marginTop: responsiveFontSize(10),
    color: colors.white,
    fontSize: FONT_SIZE.large,
    textAlign: 'center',
    fontFamily: Fonts.bold,
  },
  headerEquifax: {
    backgroundColor: Colors.primaryLight,
  },
  proceedButton: {
    width: responsiveWidth(90),
    marginTop: responsiveFontSize(4),
  },
  bottomContainer: {
    backgroundColor: Colors.optionsView,
    paddingVertical: responsiveFontSize(3.6),
    marginTop: responsiveFontSize(0.7),
    marginBottom: responsiveFontSize(8),
  },
  credit: {
    fontSize: FONT_SIZE.x3Large,
    marginTop: responsiveFontSize(8),
    fontFamily: Fonts.bold,
    textAlign: 'center',
    color: Colors.white,
  },
  detail: {
    fontSize: FONT_SIZE.medium,
    color: Colors.white,
    width: responsiveWidth(73),
    textAlign: 'center',
    lineHeight: responsiveFontSize(2.8),
    marginTop: responsiveFontSize(3),
    marginBottom: responsiveFontSize(3),
  },
  button: {
    width: responsiveWidth(80),
    height: responsiveFontSize(6.5),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveFontSize(2),
    ...BORDERRADIUSNew,
  },

  subPrime: {
    fontSize: FONT_SIZE.large,
    color: Colors.lightText,
    marginTop: responsiveHeight(3),
    fontFamily: Fonts.bold,
  },
});

export default Step;
