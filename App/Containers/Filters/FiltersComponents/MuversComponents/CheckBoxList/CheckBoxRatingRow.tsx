import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, ICON_SIZE} from '../../../../../Constants';
import {Star, Tick} from '../../../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts, Images} from '../../../../../Themes';

const CheckBoxRatingRow = ({onPress, title, checked, index}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <LinearGradient
        colors={checked ? ['#9F78F4', '#7700ED'] : ['#111014', '#111014']}
        start={{x: 0, y: 0}}
        style={styles.checkWrapper}
        end={{x: 0.01, y: 0.9}}>
        {checked ? (
          <Tick
            color={'white'}
            width={responsiveFontSize(2)}
            height={responsiveFontSize(2)}
          />
        ) : null}
      </LinearGradient>
      {new Array(index + 1).fill(0).map((item, index) => {
        return (
          <Star
            style={{marginLeft: '2%'}}
            height={ICON_SIZE.m}
            width={ICON_SIZE.m}
            color={Colors.white}
          />
        );
      })}

      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: responsiveHeight(2),
  },

  checkWrapper: {
    height: responsiveFontSize(3.5),
    width: responsiveFontSize(3.5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors?.darkBlack,
    borderWidth: responsiveFontSize(0.1),
    borderRadius: responsiveFontSize(0.2),
    borderColor: Colors.optionsView,
    marginRight: '3%',
  },
  isChecked: {
    // borderWidth: responsiveFontSize(0.2),
    // borderColor: Colors.primaryButton,
    backgroundColor: Colors.transparent,
  },
  check: {height: '60%', width: '60%', tintColor: Colors.white},
  title: {
    color: Colors?.white,
    marginLeft: '3%',
    fontFamily: Fonts.light,
    alignSelf: 'center',
    fontSize: FONT_SIZE?.medium,
    textTransform: 'none',
  },
});

export default CheckBoxRatingRow;
