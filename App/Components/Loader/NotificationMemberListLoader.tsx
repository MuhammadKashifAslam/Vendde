import React, {useCallback} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

const NotificationMemberListLoader = (props) => {
  const row = useCallback((lastOne) => {
    return (
      <View style={styles.boxRow}>
        <View style={styles.parentView}>
          <View style={styles.circle} />
          <View style={styles.box} />
        </View>
        <View style={styles.parentView}>
          <View style={styles.circle} />
          <View style={styles.box} />
        </View>
        <View style={styles.parentView}>
          <View style={styles.circle} />
          <View style={styles.box} />
        </View>
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {row()}
      </SkeletonPlaceholder>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: 'center',

    paddingStart: responsiveFontSize(11),
    width: '100%',
  },
  parentView: {paddingHorizontal: responsiveFontSize(1.5)},
  boxRow: {
    flexDirection: 'row',

    alignItems: 'center',

    marginBottom: responsiveWidth(1),
  },

  box: {
    height: responsiveWidth(5),
    width: responsiveHeight(8.5),
    marginHorizontal: responsiveWidth(0.5),
    marginVertical: responsiveWidth(2),
  },
  circle: {
    marginHorizontal: responsiveWidth(0.5),
    height: responsiveHeight(8.5),
    width: responsiveHeight(8.5),
    borderRadius: responsiveHeight(10) / 2,
  },
});

export default NotificationMemberListLoader;
