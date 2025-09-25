import React from 'react';
import {Text, TouchableOpacity, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

const Button = ({
  disabled = true,
  selected,
  pending,
  Icon,
  color,
  onPress,
  title,
  bottomText,
  value,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={() => onPress(title)}
      style={[
        styles.container,
        {backgroundColor: color, flexDirection: Icon ? 'row' : 'column'},
      ]}>
      <View
        style={[
          styles.innerRow,
          {
            marginVertical: bottomText
              ? responsiveHeight(1.9)
              : responsiveHeight(2.4),
          },
        ]}>
        <View style={styles.bottomText}>
          <Text
            style={[
              styles.heading,
              {color: selected ? Colors.lightText : Colors.white},
            ]}>
            {title}
            {'\t'}
          </Text>
          <Text
            style={[
              styles.value,
              {color: selected ? Colors.lightText : Colors.white},
            ]}>
            {selected ? '' : value}
          </Text>
        </View>
        {bottomText && <Text style={[styles.text]}>{bottomText}</Text>}
      </View>
      {Icon ? (
        <View style={styles.iconView}>
          {pending && <Text style={styles.pending}>{'PENDING'}</Text>}
          <Icon
            height={responsiveFontSize(3.5)}
            width={responsiveFontSize(3.5)}
          />
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryButtonDark,
    alignItems: 'center',
    borderWidth: 1,
    borderTopColor: Colors.primaryBgColor,
    justifyContent: 'space-between',
    flexDirection: 'row',

    paddingHorizontal: responsiveWidth(5),
    paddingVertical: responsiveHeight(0.5),
    borderColor: Colors.primary,
  },
  innerRow: {},
  iconView: {flexDirection: 'row', alignItems: 'center'},
  bottomText: {flexDirection: 'row'},
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
  },
  value: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
  },
  text: {
    color: Colors.primaryButton,
    fontSize: FONT_SIZE.extraSmall,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(0.7),
    fontWeight: 'bold',
  },
  pending: {
    color: Colors.white,
    marginRight: responsiveWidth(2),
    fontSize: FONT_SIZE.medium,
  },
});

export default Button;
