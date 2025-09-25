import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import Triangle from 'react-native-triangle';
import {FONT_SIZE} from '../../Constants';

let i = 7;
const Status = ({
  type,
  title,
  color,
  size,
  textColor,
  onPress,
  id,
  disabled,
}: any) => {
  i = i - 1;
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      disabled={disabled}
      onPress={() => onPress(id)}
      style={[
        styles.base,
        size === 'small'
          ? styles.baseSmallSell
          : type === 'sell'
          ? styles.baseLarge
          : styles.baseConsignLarge,
        {
          zIndex: i,
          alignItems: 'center',
        },
      ]}>
      <View
        style={[
          styles.baseBottom,
          size === 'small'
            ? styles.baseBottomSmallConsign
            : type === 'sell'
            ? styles.baseBottomLarge
            : styles.baseBottomSmall,
          {
            backgroundColor: color,
          },
        ]}>
        {title && (
          <Text
            style={[
              styles.text,
              {
                color: textColor,
                fontSize:
                  textColor === Colors?.golden
                    ? FONT_SIZE.medium
                    : FONT_SIZE.small,
                fontFamily:
                  textColor === Colors?.golden ? Fonts.bold : Fonts.regular,
              },
            ]}>
            {title}
          </Text>
        )}
      </View>
      <View
        style={{
          position: 'absolute',
          right: responsiveWidth(type === 'sell' ? -3.85 : -3),
        }}>
        <Triangle
          width={responsiveWidth(2.5)}
          height={responsiveFontSize(4)}
          color={color}
          direction={'right'}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
  },
  baseSmallSell: {
    width: responsiveWidth(13.5),
  },

  baseLarge: {
    width: responsiveWidth(15),
  },
  baseConsignLarge: {
    width: responsiveWidth(12.9),
  },

  text: {
    color: Colors.white,
    paddingLeft: '20%',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },

  baseBottom: {
    backgroundColor: Colors.primaryButton,
    borderRadius: responsiveFontSize(0.2),
    alignItems: 'center',
    justifyContent: 'center',
  },

  baseBottomSmallConsign: {
    height: responsiveFontSize(4),
    width: responsiveWidth(17),
  },
  baseBottomLarge: {
    height: responsiveFontSize(4),
    width: responsiveWidth(16.5),
  },
  baseBottomSmall: {
    height: responsiveFontSize(4),
    width: responsiveWidth(13.5),
  },
});

export default Status;
