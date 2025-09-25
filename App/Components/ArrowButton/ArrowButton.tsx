/* eslint-disable react-hooks/exhaustive-deps */
 import React, {useEffect, useRef} from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {StyleProp, StyleSheet, ViewStyle, TouchableOpacity} from 'react-native';

import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Arrow} from '../../Images/SVGIcons/SvgIcons';
import Animated, {
  useSharedValue,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import {Colors} from '../../Themes';

export interface Props {
  type?: 'up' | 'down' | 'left' | 'right';
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  onPress?(): void;
  animationSpeed?: any;
  withBackGround?: any;
}

const ArrowButton: React.FC<Props> = ({
  type,
  size,
  color,
  style,
  onPress,
  animationSpeed,
  withBackGround,
}) => {
  const animation = useSharedValue(
    type === 'up'
      ? 270
      : type === 'down'
      ? 90
      : type === 'left'
      ? 180
      : type === 'right'
      ? 0
      : 0
  );
  const rotation = useDerivedValue(() => {
    return interpolate(animation.value, [0, 360], [0, 360]);
  });
  const animationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotateZ: rotation.value + 'deg',
        },
      ],
    };
  });
  const startAnimation = () => {
    animation.value = withTiming(
      type === 'up'
        ? 270
        : type === 'down'
        ? 90
        : type === 'left'
        ? 180
        : type === 'right'
        ? 0
        : 0,
      {
        duration: animationSpeed ? animationSpeed : 300,
      }
    );
  };

  const firstTime = useRef(true);
  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
    } else {
      startAnimation();
    }
  }, [type]);
  const onArrowPress = () => {
    onPress();
  };

  return (
    <Animated.View style={[animationStyle]}>
      <TouchableOpacity
        onPress={onArrowPress}
        disabled={!onPress}
        style={[
          withBackGround ? styles.container : null,
          withBackGround
            ? {padding: size ? size / 4 : responsiveFontSize(0.5)}
            : null,
          style,
        ]}>
        <Arrow
          color={color}
          height={size ? size : responsiveFontSize(3)}
          width={size ? size : responsiveFontSize(3)}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};

ArrowButton.defaultProps = {
  // type: 'left',
  color: Colors.white,
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.optionsView,
    borderRadius: 50,
  },
});

export default ArrowButton;
