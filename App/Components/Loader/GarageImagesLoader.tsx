import React, {useCallback} from 'react';
import {View, StyleSheet, Text} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

const SIZE = responsiveWidth(19.9);

const GarageImagesLoader = (props) => {
  const row = useCallback((lastOne) => {
    return (
      <View style={styles.boxRow}>
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        {lastOne ? <Text /> : <View style={styles.box} />}
        {lastOne ? <Text /> : <View style={styles.box} />}
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {row()}
        {/* {row()}
        {row()}
        {row(true)} */}
      </SkeletonPlaceholder>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    alignItems: 'center',
    paddingVertical: responsiveHeight(1),
    width: '90%',
    alignSelf: 'center',
  },
  boxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: responsiveWidth(1),
  },

  box: {
    height: SIZE,
    width: SIZE,
    marginHorizontal: responsiveWidth(0.5),
  },
});

export default GarageImagesLoader;
