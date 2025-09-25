import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';

export interface Props {
  items?: number;
}

const MarketPlaceLoader: React.FC<Props> = ({items}) => {
  const skeletonItem = () => {
    return (
      <SkeletonPlaceholder.Item
        height={responsiveHeight(20)}
        width={responsiveWidth(80)}>
        <View style={{flexDirection: 'row'}}>
          <SkeletonPlaceholder.Item
            width={FONT_SIZE.x6Large}
            height={FONT_SIZE.x6Large}
            borderRadius={50}
          />
          <SkeletonPlaceholder.Item
            width={FONT_SIZE.x6Large}
            height={FONT_SIZE.x6Large}
            borderRadius={50}
            position={'absolute'}
            marginLeft={responsiveWidth(-1)}
          />
        </View>
        <SkeletonPlaceholder.Item
          width={responsiveWidth(35)}
          height={20}
          marginTop={responsiveHeight(1)}
        />
        <SkeletonPlaceholder.Item
          width={responsiveWidth(100)}
          height={responsiveHeight(4)}
          marginTop={responsiveHeight(1)}
        />
      </SkeletonPlaceholder.Item>
    );
  };

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {new Array(items).fill(0).map(() => skeletonItem())}
      </SkeletonPlaceholder>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },
});

export default MarketPlaceLoader;
