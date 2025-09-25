import React from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

import {Colors} from '../../Themes';
import {ELEVATION} from '../../Themes/Helpers';

const MarketPlaceLoader = () => {
  const skeletonItem = () => {
    return (
      <View style={styles.item}>
        <View style={styles.carView} />
        <View style={styles.carDetails}>
          <View style={styles.leftCarDetailsView}>
            <View style={styles.name} />
            <View style={styles.preffered} />

            <View style={styles.favorite} />
          </View>
          <View style={styles.rightCarDetailsView}>
            <SkeletonPlaceholder.Item
              height={responsiveHeight(7)}
              width={responsiveFontSize(7)}
              top={-responsiveHeight(5)}
              borderRadius={responsiveFontSize(7) / 2}
              borderWidth={responsiveFontSize(0.1)}
              borderColor={Colors.dimWhite}
            />
            <View style={styles.milage} />
            <View style={styles.smallText} />
            <View style={styles.preffered} />
            <View style={styles.price} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {new Array(3).fill(0).map(() => skeletonItem())}
      </SkeletonPlaceholder>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
  },

  item: {
    width: '100%',
    marginBottom: responsiveHeight(4),
  },
  carView: {
    height: responsiveHeight(20),
  },
  carDetails: {
    flexDirection: 'row',

    justifyContent: 'space-between',
    paddingHorizontal: '3%',
  },
  leftCarDetailsView: {paddingTop: responsiveHeight(2)},
  rightCarDetailsView: {
    alignItems: 'flex-end',
  },
  userImage: {
    height: responsiveFontSize(7),
    width: responsiveFontSize(7),
    borderRadius: responsiveFontSize(7) / 2,
    top: -responsiveHeight(4),
    zIndex: 1,
    borderWidth: responsiveFontSize(2),
    ...ELEVATION,
  },
  name: {
    height: responsiveHeight(2),
    width: responsiveWidth(30),
  },
  milage: {
    height: responsiveHeight(2),
    width: responsiveWidth(30),
  },
  preffered: {
    height: responsiveHeight(1.5),
    width: responsiveWidth(20),
    marginTop: responsiveHeight(1.5),
  },
  smallText: {
    height: responsiveHeight(1.5),
    width: responsiveWidth(35),
    marginTop: responsiveHeight(1.5),
  },
  favorite: {
    height: responsiveFontSize(5),
    width: responsiveFontSize(5),
    marginTop: responsiveHeight(5),
  },
  price: {
    height: responsiveHeight(3.5),
    width: responsiveWidth(30),
    marginTop: responsiveHeight(3),
  },
  paddingTop: {
    paddingTop: responsiveHeight(2),
  },
});

export default MarketPlaceLoader;
