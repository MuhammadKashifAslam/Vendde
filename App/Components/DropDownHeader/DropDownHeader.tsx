import React from 'react';
import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {IOS} from '../../Constants';
import {Colors} from '../../Themes';
import {STATUSBARHEIGHT} from '../../Themes/Helpers';
import ArrowButton from '../ArrowButton/ArrowButton';

export default function ButtonComponent(props) {
  const {
    title = 'Enter',
    value = ' ',
    style,
    isOnTop,
    arrowDown,
    textStyle,
    onPress,
    disabled,
  } = props;

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.button,
        isOnTop ? (IOS ? {...STATUSBARHEIGHT} : null) : null,
      ]}>
      <Text style={[styles.text, textStyle]}>{title}</Text>
      <View
        style={[
          styles.filterdIconStyle,
          {transform: [{rotateZ: arrowDown ? '-90deg' : '90deg'}]},
        ]}>
        <ArrowButton size={responsiveFontSize(3)} type={'left'} />
      </View>
      <Text style={[styles.value]}>{value}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: responsiveHeight(8),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1BA2FC',
    flexDirection: 'row',
    borderRadius: 0,
    marginVertical: 0,
    alignSelf: 'center',
    backgroundColor: Colors.primaryBorderColor,
    width: responsiveWidth(100),
  },

  text: {
    fontSize: responsiveScreenFontSize(1.7),
    width: responsiveWidth(30),
    fontWeight: 'bold',
    color: Colors.white,
  },
  value: {
    fontSize: responsiveScreenFontSize(1.7),
    textAlign: 'right',
    color: Colors.white,
    width: responsiveWidth(30),
  },
  filterdIconStyle: {
    width: responsiveWidth(25),
    alignItems: 'center',
  },
});
