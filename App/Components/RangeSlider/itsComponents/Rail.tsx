import React from 'react';
import {StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../../Themes';

const Rail = ({selected, size, color, linearGradient}: any) => {
  return linearGradient ? (
    <LinearGradient
      colors={[
        '#155C0F',
        '#208617',
        '#6D822C',
        '#BD653F',
        '#DC5A46',
        '#FF4E4E',
      ]}
      start={{x: 0.2, y: 1}}
      style={{width: responsiveWidth(94)}}
      end={{x: 1, y: 1}}>
      <View style={styles.MainViewOfGradientSlider}>
        {new Array(3).fill(0).map(() => {
          return <View style={styles.stepIndicator} />;
        })}
      </View>
    </LinearGradient>
  ) : (
    <View
      style={[
        styles.container,
        size ? {height: size / 3.5} : {},
        selected ? {backgroundColor: Colors.tabbarIndicator} : {},
        color ? {backgroundColor: color} : null,
      ]}
    />
  );
};

export default Rail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: responsiveFontSize(0.4),
    backgroundColor: 'white',
  },

  MainViewOfGradientSlider: {
    alignSelf: 'center',
    borderBottomColor: 'white',
    width: '100%',
    height: responsiveHeight(1),
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: '15%',
  },

  stepIndicator: {
    width: responsiveWidth(1),
    backgroundColor: 'white',
    alignSelf: 'center',
    height: responsiveHeight(1.7),
    borderTopLeftRadius: responsiveFontSize(1),
    borderTopRightRadius: responsiveFontSize(1),

    borderBottomLeftRadius: responsiveFontSize(1),
    borderBottomRightRadius: responsiveFontSize(1),
  },
});
