import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';
const SIZE = responsiveWidth(19.9);

const ListingVehicleImagesLoader = () => {
  const row = useCallback(() => {
    return (
      <View style={styles.boxRow}>
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <SkeletonPlaceholder
          backgroundColor={Colors.skeletonBackground}
          highlightColor={Colors.skeletonHighlight}>
          {row()}
        </SkeletonPlaceholder>
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',

    width: '100%',
  },
  boxRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: responsiveWidth(1),
  },

  box: {
    height: responsiveHeight(10),
    width: responsiveWidth(29),
    marginHorizontal: responsiveWidth(0.5),
  },
});

export default ListingVehicleImagesLoader;
