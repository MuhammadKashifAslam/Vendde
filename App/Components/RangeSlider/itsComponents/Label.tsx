import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';

const Label = ({size, text}: any) => {
  return (
    <Text style={[styles.text, size ? {fontSize: size} : {}]}>{text}</Text>
  );
};

export default Label;

const styles = StyleSheet.create({
  text: {
    fontSize: responsiveFontSize(2),
    backgroundColor: 'red',
    height: responsiveHeight(10),
  },
});
