import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {ArrowButton} from '..';

const ArrowView = ({
  open,
  backgroundColor,
  style,
  size,
  animationSpeed,
}: any) => {
  return (
    <View
      style={[
        styles.container,
        open && styles.openArrow,
        backgroundColor && {backgroundColor: backgroundColor},
        style,
      ]}>
      <ArrowButton
        type={open ? 'down' : 'up'}
        size={size ? size : responsiveFontSize(3.5)}
        animationSpeed={animationSpeed}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'black',
    paddingVertical: '1.5%',
  },
  openArrow: {backgroundColor: '#111014'},
});

export default ArrowView;
