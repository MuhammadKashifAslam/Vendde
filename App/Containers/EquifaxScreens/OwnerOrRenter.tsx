import React, {useState, useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button} from '../../Components';
import {FONT_SIZE, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import Header from './Header';
import {ROUTE} from '../../Navigation/RouteNames';
import {useSelector} from 'react-redux';

export interface Props {}
const Step: React.FC<Props> = ({route}) => {
  const preAddress = route?.params?.isPrevious;

  const preQualification = useSelector(
    (state: IState) => state?.equifax?.getPreQualification?.data
  );

  const [personalDetail, setpersonalDetail]: any = useState(
    preQualification?.pQPersonalDetail &&
      preQualification?.pQPersonalDetail?.length > 1 &&
      preQualification?.pQPersonalDetail
  );
  const [renterSelected, setRenterSelected]: any = useState(
    preAddress
      ? personalDetail && personalDetail[1].residenceType === 'renter'
      : personalDetail && personalDetail[0].residenceType === 'renter'
  );
  useEffect(() => {
    setRenterSelected(
      preAddress
        ? personalDetail && personalDetail[1].residenceType === 'renter'
        : personalDetail && personalDetail[0].residenceType === 'renter'
    );
  }, [preAddress]);

  return (
    <View style={styles.container}>
      <Header
        title={'Pre-qualification'}
        type={'step1'}
        progress={preAddress ? 35 : 0}
      />

      <Text style={styles.text}>
        {preAddress
          ? 'At your previous address, were you a home owner or renter?'
          : 'Are you a home owner or renter?'}
      </Text>
      <View style={styles.btnView}>
        <Button
          onPress={() => {
            setRenterSelected(true);
            navigation.navigate(
              preAddress ? ROUTE.PREVIOUSADDRESS : ROUTE.CURRENTADDRESS,
              {type: 'Renter'}
            );
          }}
          title={'Renter'}
          titleStyle={{fontSize: FONT_SIZE.large}}
          style={[
            styles.btn,
            // renterSelected && {backgroundColor: Colors.primaryButton},
          ]}
        />
        <Button
          onPress={() => {
            setRenterSelected(false);
            navigation.navigate(
              preAddress ? ROUTE.PREVIOUSADDRESS : ROUTE.CURRENTADDRESS,
              {type: 'Owner'}
            );
          }}
          title={'Owner'}
          titleStyle={{fontSize: FONT_SIZE.large}}
          style={[
            styles.btn,
            // !renterSelected && {backgroundColor: Colors.primaryButton},
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',

    backgroundColor: '#242227',
    height: responsiveHeight(90),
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
  btnView: {
    marginTop: responsiveHeight(1),
  },

  btn: {
    width: responsiveWidth(90),
    backgroundColor: 'rgba(89, 88, 93, 0.2)',
    margin: responsiveWidth(1.5),
    height: responsiveHeight(6.5),
    ...BORDERRADIUSNew,
  },
  text: {
    marginTop: responsiveHeight(25),
    textAlign: 'center',
    color: colors.white,
    alignSelf: 'center',
    width: '90%',
    paddingVertical: responsiveHeight(1.5),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
});

export default Step;
