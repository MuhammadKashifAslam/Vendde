import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

const GarageListingLoader = () => {
  const skeletonItem = () => {
    return (
      <View style={styles.containerWrapper}>
        <View style={styles.item}>
          <View style={styles.carView} />
          <View style={styles.carDetails}>
            <View style={styles.leftCarDetailsView}>
              <View style={styles.name} />
              <View style={styles.preffered} />
            </View>
            <View style={styles.rightCarDetailsView}>
              <View style={styles.milage} />
            </View>
          </View>
        </View>
        <View style={styles.buttonWrapper}>
          <View style={styles.button} />
          <View style={styles.button} />
          <View style={styles.button} />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {new Array(5).fill(0).map(() => skeletonItem())}
      </SkeletonPlaceholder>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
    marginHorizontal: responsiveHeight(2),
  },
  containerWrapper: {marginBottom: responsiveHeight(2)},
  button: {
    height: responsiveHeight(3),
    width: responsiveWidth(33),
    marginHorizontal: responsiveHeight(0.1),
  },
  buttonWrapper: {flexDirection: 'row'},
  item: {
    width: '100%',

    flexDirection: 'row',
    height: responsiveHeight(12.5),
  },
  carView: {
    width: '36.5%',
    height: responsiveHeight(12),
    paddingVertical: responsiveHeight(5),
    paddingHorizontal: responsiveHeight(8.5),
  },
  carDetails: {
    width: '66%',
    paddingHorizontal: '3%',
    flexDirection: 'row',
    justifyContent: 'space-between',

    height: responsiveHeight(12),
  },
  leftCarDetailsView: {
    paddingTop: responsiveHeight(2),
  },
  rightCarDetailsView: {
    alignItems: 'flex-end',

    paddingTop: responsiveHeight(2),
  },

  name: {
    height: responsiveHeight(2),
    width: responsiveWidth(30),
  },
  milage: {
    height: responsiveHeight(2),
    width: responsiveWidth(20),
  },
  preffered: {
    height: responsiveHeight(2),
    width: responsiveWidth(20),
    marginTop: responsiveHeight(4),
  },

  paddingTop: {
    paddingTop: responsiveHeight(2),
  },
});

export default GarageListingLoader;
