import React, {useEffect, useRef} from 'react';
import {Animated} from 'react-native';

import {responsiveHeight} from 'react-native-responsive-dimensions';
export interface Props {
  index?: number;
}
const HEIGHT = responsiveHeight(100);
const AnimatedComponent: React.FC<Props> = ({index, children}) => {
  // const opacity = useRef(new Animated.Value(0)).current;

  // useEffect(() => {
  //   Animated.timing(opacity, {
  //     toValue: 1,
  //     duration: 500,
  //     easing: Easing.inOut(Easing.ease),
  //   }).start();
  // }, []);

  const y = useRef(new Animated.Value(0)).current;
  const width = useRef(new Animated.Value(0)).current;
  const height = useRef(new Animated.Value(0)).current;

  const opacityValue = useRef(new Animated.Value(0)).current;

  const translateY = y.interpolate({
    inputRange: [0, 1],
    outputRange: [HEIGHT, 0],
  });

  const opacity = opacityValue.interpolate({
    inputRange: [0, 0.67, 1],
    outputRange: [1, 0.5, 1],
  });

  const scaleX = width.interpolate({
    inputRange: [0, 0.67, 1],
    outputRange: [1, 0.5, 1],
  });

  const scaleY = height.interpolate({
    inputRange: [0, 0.67, 1],
    outputRange: [1, 0.5, 1],
  });

  const itemStyles = [
    {
      opacity: opacity,
      transform: [{translateY}, {scaleX}, {scaleY}],
    },
  ];

  useEffect(() => {
    Animated.parallel([
      Animated.spring(y, {
        toValue: 1,
        delay: index * 10,
        useNativeDriver: true,
      }),
      Animated.spring(width, {
        toValue: 1,
        delay: index * 10,
        useNativeDriver: true,
      }),
      Animated.spring(height, {
        toValue: 1,
        delay: index * 10,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  return <Animated.View style={itemStyles}>{children}</Animated.View>;
};

export default AnimatedComponent;
