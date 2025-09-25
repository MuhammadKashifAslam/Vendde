import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Button, GradientButton, Header} from '../../Components';
import {Flow_Type, FONT_SIZE} from '../../Constants';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {checkUserData, getValuationText} from '../../Utilities';

export const GetValuationScreen = ({navigation}: any) => {
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const goToNextScreen = async () => {
    if (await checkUserData()) {
      checkUserData();
    } else {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.VALUESTARTSCREEN,
        params: {flowType: Flow_Type.editVehice},
      });
    }
  };

  const onAnotherTimePressed = useCallback(() => {
    navigation.navigate(ROUTE.MYCARS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      <Header
        title={'VALUATION'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        onBackPress={navigation.goBack}
      />
      <ScrollView>
        <Text style={styles.longtextstyle}>{getValuationText?.text1}</Text>

        <Text style={styles.validValuationStyle}>
          {'The valuation will be valid for the next 14 days.'}
        </Text>

        <GradientButton
          onPress={goToNextScreen}
          title={'Get Valuation'}
          style={styles.getValuation}
          titleStyle={styles.getValuationTitle}
        />

        <Button
          onPress={onAnotherTimePressed}
          title={'Decide Later'}
          style={styles.anotherTime}
          titleStyle={styles.anotherTimeTitle}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  headerColor: {
    backgroundColor: Colors.primary,
  },

  longtextstyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    padding: responsiveWidth(4),
    fontFamily: Fonts.regular,

    marginTop: responsiveFontSize(4),
  },
  valuationText: {
    marginTop: 0,
    bottom: responsiveFontSize(2),
  },

  getValuation: {
    backgroundColor: Colors.primaryButton,
    marginHorizontal: responsiveWidth(4),
    marginTop: responsiveFontSize(10),
    width: responsiveWidth(92),
    ...BORDERRADIUSNew,
  },
  getValuationTitle: {
    color: Colors.white,
    fontSize: FONT_SIZE?.large,
  },

  anotherTime: {
    backgroundColor: Colors?.newNotSelectedPrimary,
    borderWidth: 1,
    borderColor: '#2C2C2C',
    marginTop: responsiveFontSize(2),
    width: responsiveWidth(92),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  anotherTimeTitle: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
  },
  validValuationStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    padding: responsiveWidth(4),
    fontFamily: Fonts.regular,
    flex: 1,
  },
});
