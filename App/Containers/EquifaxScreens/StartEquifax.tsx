import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {EquiFax} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import Header from './Header';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {PersonalInfo} from '..';

export interface Props {}
const StartEquifax: React.FC<Props> = ({from}) => {
  const goToNext = () => {
    navigation.navigate(ROUTE.EQUIFAXSTACK, {
      screen: ROUTE.PERSONALINFO,
    });
  };

  const isEmpty = () => {
    return from === 'marketplace' || from === 'Member' || from === 'Profile';
  };

  return isEmpty() ? (
    <View style={styles.container}>
      <Header title={'Prequalification'} />
      <Text style={styles.credit}>Get pre-qualified now</Text>
      <Text style={styles.detail}>
        Apply for a loan in 2 minutes, No impact to your credit score 🤑.
      </Text>
      <TouchableOpacity onPress={goToNext} style={[styles.btn]}>
        <EquiFax
          height={responsiveHeight(10)}
          width={responsiveHeight(10)}
          color={'white'}
        />
      </TouchableOpacity>
    </View>
  ) : (
    <PersonalInfo />
  );
};

const styles = StyleSheet.create({
  container: {backgroundColor: Colors.primaryBgColor, flex: 1},
  btn: {
    width: responsiveWidth(88),
    marginTop: responsiveHeight(4),
    height: responsiveHeight(6),
    alignItems: 'center',
    backgroundColor: Colors.secondaryButtonDark,
    ...BORDERRADIUSNew,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  credit: {
    fontSize: FONT_SIZE.x4Large,
    marginLeft: responsiveHeight(3),
    marginTop: responsiveHeight(5),
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  detail: {
    fontSize: FONT_SIZE.medium,
    color: Colors.white,
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.8),
    marginLeft: responsiveHeight(3),
    marginTop: responsiveHeight(1.5),
  },
  button: {
    width: responsiveWidth(40),
    height: responsiveHeight(5),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(3),
  },
});

export default StartEquifax;
