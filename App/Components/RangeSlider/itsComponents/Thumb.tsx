import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {Colors} from '../../../Themes';

const Thumb = ({size, linearGradient, color}: any) => {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.thumb,
          linearGradient ? styles.gradientThumb : null,
          size
            ? {
                height: size * 1,
                width: size * 1,
                borderRadius: (size * 1) / 2,
              }
            : {},
          color && {backgroundColor: color},
        ]}
      />
    </View>
  );
};

export default Thumb;

const styles = StyleSheet.create({
  container: {
    padding: responsiveHeight(1),
  },

  thumb: {
    height: responsiveHeight(3.5),
    width: responsiveHeight(3.5),
    borderRadius: responsiveHeight(3.5) / 2,
    backgroundColor: Colors.white,

    borderColor: Colors?.white,
    borderWidth: responsiveHeight(0.1),
  },

  gradientThumb: {
    backgroundColor: Colors?.white,
    borderColor: Colors?.greyText,
  },
});
