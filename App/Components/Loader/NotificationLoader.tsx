import React, {useCallback} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

const SIZE = responsiveWidth(19.9);

const NotificationLoader = (props) => {
  const row = useCallback((lastOne) => {
    return (
      <View style={styles.box}>
        <SkeletonPlaceholder.Item flexDirection="row" alignItems="center">
          <View style={styles.image} />

          <View style={styles.textWrapper}>
            <View style={styles.text} />
            <View style={styles.text1} />
          </View>
        </SkeletonPlaceholder.Item>
      </View>
    );
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView
        bounces={false}
        contentContainerStyle={styles.contentContainerStyle}>
        <SkeletonPlaceholder
          backgroundColor={Colors.skeletonBackground}
          highlightColor={Colors.skeletonHighlight}>
          {new Array(15).fill(0).map(() => row())}
        </SkeletonPlaceholder>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    flex: 1,
  },
  textWrapper: {
    width: responsiveWidth(90),
    marginLeft: '3%',
  },

  contentContainerStyle: {
    padding: '5%',
  },

  box: {
    alignSelf: 'center',
    marginBottom: responsiveHeight(2),
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  image: {
    height: responsiveFontSize(7),
    width: responsiveFontSize(7),
    borderRadius: responsiveFontSize(7) / 2,
    marginRight: 4,
  },
  text: {height: responsiveHeight(2), width: responsiveWidth(70)},
  text1: {
    height: responsiveHeight(1.5),
    width: responsiveWidth(55),
    marginTop: responsiveHeight(1),
  },
});

export default NotificationLoader;
