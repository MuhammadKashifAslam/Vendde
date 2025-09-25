import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';
export interface Props {
  style: StyleProp<ViewStyle>;
}
const MarketPlaceLoader: React.FC<Props> = ({style}) => {
  const skeletonItem = () => {
    return (
      <SkeletonPlaceholder.Item
        height={responsiveHeight(100)}
        width={responsiveWidth(100)}
        alignItems={'center'}>
        <SkeletonPlaceholder.Item
          width={responsiveWidth(70)}
          height={20}
          alignSelf={'center'}
          marginTop={responsiveHeight(3)}
        />
        <SkeletonPlaceholder.Item
          width={responsiveWidth(50)}
          height={responsiveHeight(2)}
          marginTop={responsiveHeight(1)}
        />
        <SkeletonPlaceholder.Item
          width={responsiveWidth(100)}
          height={responsiveHeight(28)}
          marginTop={responsiveHeight(3)}
        />
        <View style={styles.tabs}>
          <SkeletonPlaceholder.Item
            width={responsiveWidth(49.6)}
            height={responsiveHeight(9)}
          />
          <SkeletonPlaceholder.Item
            width={responsiveWidth(49.6)}
            height={responsiveHeight(9)}
          />
        </View>
        <View style={styles.items}>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
        </View>
        <View style={styles.items}>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
        </View>
        <View style={styles.items}>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
          <View style={styles.row}>
            <SkeletonPlaceholder.Item
              width={responsiveHeight(5)}
              height={responsiveHeight(5)}
            />
            <SkeletonPlaceholder.Item
              marginTop={responsiveHeight(1.5)}
              marginLeft={responsiveHeight(2)}
              width={responsiveWidth(15)}
              height={responsiveHeight(2)}
            />
          </View>
        </View>
      </SkeletonPlaceholder.Item>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {new Array(1).fill(0).map(() => skeletonItem())}
      </SkeletonPlaceholder>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    alignSelf: 'center',
  },
  topTabs: {
    marginTop: 0,
  },
  tabs: {
    width: responsiveWidth(100),
    marginTop: responsiveHeight(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  row: {
    width: responsiveWidth(50),
    marginTop: responsiveHeight(5),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  items: {
    flexDirection: 'row',
  },
});

export default MarketPlaceLoader;
