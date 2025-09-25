import React, {useEffect} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';

const width = responsiveWidth(100);

const backgroundColor = Colors.primaryLight;
const highlightColor = '#3d3d3d';

const colorList = [
  backgroundColor,
  backgroundColor,
  highlightColor,
  highlightColor,
  backgroundColor,
  backgroundColor,
];

const AnimatedLG = Animated.createAnimatedComponent(LinearGradient);

const SkeletonItem = () => {
  const animatedValue = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear.inOut,
        useNativeDriver: true,
      })
    ).start();
  });

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-width, width * 2],
  });

  return (
    <View
      style={{
        backgroundColor: backgroundColor,
      }}>
      <AnimatedLG
        colors={colorList}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 1}}
        style={{
          height: responsiveHeight(10),
          transform: [{translateX: translateX}],
        }}
      />
    </View>
  );
};
export default SkeletonItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
