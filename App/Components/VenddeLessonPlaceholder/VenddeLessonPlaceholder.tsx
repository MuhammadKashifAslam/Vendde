import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import {Colors} from '../../Themes';

export interface Props {
  type: any;
}

const VenddeLessonPlaceholder: React.FC<Props> = ({type}) => {
  const module = () => {
    return (
      <View style={styles.newItem}>
        <View style={styles.moduleUni} />
      </View>
    );
  };
  const skeletonItem = () => {
    return (
      <View style={styles.containerWrapper}>
        <View style={styles.buttonWrapper}>
          <View style={styles.className} />
        </View>
        <View style={styles.item}>
          <View style={styles.carDetails}>
            <View style={styles.leftCarDetailsView}>
              <View style={styles.name} />
              <View style={styles.preffered} />
              <View style={styles.preffered} />
              <View style={styles.preffered} />
            </View>
          </View>
          <View style={styles.carView} />
        </View>
        <View style={styles.buttonWrapper}>
          <View style={styles.button} />
        </View>
      </View>
    );
  };
  const classesSkeletonItem = () => {
    return (
      <View style={styles.containerWrapper}>
        <View style={styles.buttonWrapper}>
          <View style={styles.button} />
        </View>
        <View style={styles.item}>
          <View style={styles.carDetails}>
            <View style={styles.leftCarDetailsView}>
              <View style={styles.name} />
              <View style={styles.preffered} />
              <View style={styles.preffered} />
              <View style={styles.preffered} />
            </View>
          </View>
          <View style={styles.carView} />
        </View>
      </View>
    );
  };

  return type === 'Module' ? (
    <SkeletonPlaceholder
      backgroundColor={Colors.skeletonBackground}
      highlightColor={Colors.skeletonHighlight}>
      {new Array(5).fill(0).map(() => module())}
    </SkeletonPlaceholder>
  ) : type === 'classes' ? (
    <View style={styles.container}>
      <SkeletonPlaceholder
        backgroundColor={Colors.skeletonBackground}
        highlightColor={Colors.skeletonHighlight}>
        {new Array(5).fill(0).map(() => classesSkeletonItem())}
      </SkeletonPlaceholder>
    </View>
  ) : (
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
  containerWrapper: {marginTop: responsiveHeight(4)},
  button: {
    height: responsiveHeight(3),
    width: responsiveWidth(100),
    marginHorizontal: responsiveHeight(0.1),
  },
  buttonWrapper: {flexDirection: 'row'},
  item: {
    width: '100%',
    flexDirection: 'row',
    height: responsiveHeight(12.5),
    marginTop: responsiveHeight(4),
  },
  className: {
    height: responsiveHeight(3),
    width: responsiveWidth(100),
    marginHorizontal: responsiveHeight(0.1),
  },
  newItem: {
    width: responsiveWidth(90),
    flexDirection: 'row',
    height: responsiveHeight(8),
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(2),
    // backgroundColor: Colors.skeletonBackground,
    backgroundColor: 'red',
  },
  carView: {
    width: '36.5%',
    height: responsiveHeight(10),
    paddingVertical: responsiveHeight(5),
    paddingHorizontal: responsiveHeight(8.5),
  },
  carDetails: {
    width: '66%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: responsiveHeight(12),
  },
  leftCarDetailsView: {
    paddingTop: responsiveHeight(0.5),
  },
  venddeModule: {
    width: '66%',
    paddingHorizontal: '3%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: responsiveHeight(10),
  },
  rightCarDetailsView: {
    alignItems: 'flex-end',

    paddingTop: responsiveHeight(2),
  },

  name: {
    height: responsiveHeight(2),
    width: responsiveWidth(50),
  },
  milage: {
    height: responsiveHeight(2),
    width: responsiveWidth(20),
  },
  preffered: {
    height: responsiveHeight(2),
    width: responsiveWidth(50),
    marginTop: responsiveHeight(1),
  },
  moduleUni: {
    height: responsiveHeight(5),
    width: responsiveWidth(90),
    marginTop: responsiveHeight(0.5),
    alignSelf: 'center',
    alignItems: 'center',
  },

  paddingTop: {
    paddingTop: responsiveHeight(2),
  },
});

export default VenddeLessonPlaceholder;
