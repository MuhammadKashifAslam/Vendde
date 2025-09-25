import React from 'react';
import {StyleSheet, View, TouchableOpacity, Text} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, navigation} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {
  EmptyIcon,
  EquiFax,
  EquiMain,
  EquifaxLogo,
} from '../../Images/SVGIcons/SvgIcons';
import {Button} from '../../Components';
import {ROUTE} from '../../Navigation/RouteNames';
import Header from './Header';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import colors from '../../Themes/Colors';
export interface Props {}
const StartEquifax: React.FC<Props> = ({}) => {
  const goToNext = () => {
    navigation.navigate(ROUTE.EQUIFAXSTACK, {
      screen: ROUTE.PERSONALINFO,
    });
  };

  return (
    <View style={styles.container}>
      <Header title={'Prequalification'} />

      <EmptyIcon
        height={responsiveFontSize(40)}
        width={responsiveFontSize(40)}
      />
      <Text style={styles.credit}>Oops!</Text>
      <Text style={styles.detail}>
        It looks like member hasn’t completed the pre-qualification.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryBgColor,
    alignItems: 'center',
    flex: 1,
  },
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
    fontSize: FONT_SIZE.x7Large,
    marginLeft: responsiveHeight(3),
    marginTop: responsiveHeight(5),
    fontFamily: Fonts.bold,
    color: Colors.white,
  },
  detail: {
    fontSize: FONT_SIZE.large,
    color: Colors.white,
    width: responsiveWidth(80),
    lineHeight: responsiveHeight(2.8),
    marginLeft: responsiveHeight(3),
    textAlign: 'center',
    marginTop: responsiveHeight(3),
  },
  button: {
    width: responsiveWidth(40),
    height: responsiveHeight(5),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(3),
  },
});

export default StartEquifax;
