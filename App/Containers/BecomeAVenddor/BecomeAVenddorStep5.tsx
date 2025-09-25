import React from 'react';
import {ImageBackground, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {BecomeVenddorList} from '.';
import {Heading, MiddleText, Separator} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import Images from '../../Themes/Images';
import {Step5Row} from './Components';
import {BecomeVenddorStep5Data} from './MeteDataBecomeAVenddor';

export interface Props {}

const BecomeAVenddor: React.FC<Props> = ({}) => {
  return (
    <View style={styles.container}>
      <Heading
        style={styles.title}
        step={'05'}
        title={BecomeVenddorStep5Data.title}
      />

      <MiddleText
        size={2.4}
        style={styles.subTitle}
        text={BecomeVenddorStep5Data.subTitle}
        textTransform={'none'}
        isBold
        left
      />

      <BecomeVenddorList type={'Step5'} list={BecomeVenddorStep5Data.list} />
      <Separator style={styles.seperator} />

      <Step5Row
        strikeThrough
        item={{
          leftText: 'Sub total',
          rightText: BecomeVenddorStep5Data.total,
        }}
      />

      <TriAngle>
        <Text style={styles.triangleText}>Pilot program</Text>
        <Text style={[styles.triangleText, styles.triangleTextPrice]}>
          $ 500
        </Text>
      </TriAngle>
    </View>
  );
};

const TriAngle = ({children}) => {
  return (
    <ImageBackground
      resizeMode="stretch"
      style={styles.triangleContainer}
      source={Images.document2}>
      {children}
    </ImageBackground>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282333',
    paddingHorizontal: '5%',
    paddingBottom: responsiveHeight(10),
  },
  title: {
    marginVertical: responsiveHeight(5),
  },
  subTitle: {
    marginTop: 0,
  },
  seperator: {
    height: responsiveHeight(0.2),
    backgroundColor: Colors.primaryButtonLight,
    marginTop: 0,
    width: responsiveWidth(90),
    marginVertical: '5%',
  },

  ////////////

  triangleContainer: {
    left: -responsiveWidth(15),
    paddingRight: '15%',

    height: responsiveHeight(30),
    width: responsiveWidth(95),
    alignItems: 'center',
    justifyContent: 'center',
  },

  triangleText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x1Large,
  },
  triangleTextPrice: {
    fontSize: responsiveFontSize(6),
  },
  triangle: {
    borderBottomWidth: responsiveHeight(7),
    borderBottomColor: '#6E4AA1',

    borderLeftWidth: responsiveHeight(12),
    borderLeftColor: 'transparent',
    borderRightWidth: responsiveHeight(12),
    borderRightColor: 'transparent',
    height: 0,
    width: 0,
    right: -responsiveWidth(25),
    position: 'absolute',
    transform: [{rotateZ: '90deg'}],
  },
});

export default BecomeAVenddor;
