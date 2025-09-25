import React from 'react';
import {View, StyleSheet, Text} from 'react-native';

import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
const Size = responsiveFontSize(3);

const Badge = ({count = 0, type = 'Normal', containerStyle}: any) => {
  return (
    count > 0 && (
      <View
        style={[
          styles.container,
          type === 'Chat'
            ? styles.chatStyle
            : type === 'bottomTab'
            ? styles.bottomTabStyle
            : styles.normalStyle,
          containerStyle,
        ]}>
        <Text style={styles.countText}>{count > 99 ? 99 + '+' : count}</Text>
      </View>
    )
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.notification,
    alignItems: 'center',
    justifyContent: 'center',
    height: Size,
    width: Size,
    borderRadius: Size / 2,
    borderWidth: responsiveFontSize(0.1),
    top: responsiveFontSize(0.2),
    left: -responsiveFontSize(0.5),
  },
  normalStyle: {top: responsiveFontSize(0.2), left: -responsiveFontSize(0.5)},
  chatStyle: {
    backgroundColor: Colors.primaryButton,
    top: responsiveFontSize(1.5),
  },
  bottomTabStyle: {
    height: Size - 3,
    width: Size - 3,
    borderRadius: Size - 3 / 2,
    top: responsiveFontSize(0),
    left: responsiveFontSize(3),
  },

  countText: {
    color: Colors.primary,
    fontSize: Size / 2.2,
    fontFamily: Fonts.bold,
  },
});

export default Badge;
