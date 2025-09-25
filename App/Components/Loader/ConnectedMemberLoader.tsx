import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

const ConnectedMemberLoader = (props) => {
  const row = useCallback((item, index) => {
    return (
      <View style={styles.parentView} key={index}>
        <View style={styles.circle} />
        <View style={styles.text1} />
        <View style={styles.text2} />
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        <View style={styles.boxRow}>{new Array(5).fill(0).map(row)}</View>
      </SkeletonPlaceholder>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
  },

  boxRow: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  text1: {
    height: responsiveHeight(0.8),
    width: responsiveWidth(10),
    marginTop: responsiveHeight(1),
  },
  text2: {
    height: responsiveHeight(0.8),
    width: responsiveWidth(15),
    marginTop: responsiveHeight(0.5),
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

export default ConnectedMemberLoader;
