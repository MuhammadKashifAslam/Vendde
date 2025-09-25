import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

const IntrestedMemberLoader = (props) => {
  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        <View style={styles.boxRow}>
          <View style={styles.circle} />
          <View style={styles.text1} />
        </View>
      </SkeletonPlaceholder>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    padding: '5%',
  },

  boxRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  text1: {
    height: responsiveHeight(1.5),
    width: responsiveWidth(50),
    marginLeft: responsiveWidth(2),
  },
  text2: {
    height: responsiveHeight(0.8),
    width: responsiveWidth(15),
  },
  circle: {
    height: responsiveHeight(7),
    width: responsiveHeight(7),
    borderRadius: responsiveHeight(7) / 2,
  },
  parentView: {
    marginRight: '5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default IntrestedMemberLoader;
