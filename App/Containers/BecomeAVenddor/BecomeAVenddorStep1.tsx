import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, MiddleText} from '../../Components';
import {Colors, Images} from '../../Themes';
import {BecomeVenddorStep1Data} from './MeteDataBecomeAVenddor';

export interface Props {}

const BecomeAVenddor: React.FC<Props> = () => {
  return (
    <View style={styles.container}>
      <Image
        resizeMode={'contain'}
        style={styles.logoIcon}
        source={Images.BecomeAVenddorsPeople}
      />

      <MiddleText
        size={1.77}
        style={styles.heading}
        text={BecomeVenddorStep1Data.title}
        isBold
        textTransform="none"
        left
      />

      <MiddleText
        size={3}
        text={BecomeVenddorStep1Data.titleDetails}
        isBold
        textTransform="none"
        left
      />
      <MiddleText
        size={2}
        style={[styles.text, styles.description]}
        text={BecomeVenddorStep1Data.description}
        textTransform={'none'}
      />
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    height: responsiveHeight(91),
    paddingHorizontal: '5%',
    paddingTop: '25%',
    backgroundColor: 'rgba(37,35,41, 1)',

    borderRadius: responsiveFontSize(2),
  },
  logoIcon: {
    height: responsiveHeight(22),
    width: responsiveHeight(22),
    alignSelf: 'center',
    marginBottom: '5%',
  },
  heading: {
    marginTop: responsiveHeight(8),
    marginBottom: 0,
  },

  screenName: {
    color: Colors.primaryButtonLight,
    letterSpacing: responsiveWidth(1.5),
  },
  description: {
    lineHeight: responsiveHeight(2.5),
  },

  text: {
    textAlign: 'justify',
  },
  background: {
    backgroundColor: 'grey',
  },
});

export default BecomeAVenddor;
