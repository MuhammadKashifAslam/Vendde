import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';
import {StyleSheet, ViewStyle, TouchableOpacity} from 'react-native';
import React from 'react';

export enum FlipSide {
  FRONT,
  BACK,
}

export enum RotateAxis {
  Y = 'Y',
  X = 'X',
}

type Props = {
  perspective?: number;
  side: FlipSide;
  rotate?: RotateAxis;
  style?: ViewStyle;
  front: React.ReactElement;
  back: React.ReactElement;
  onPressDocument?(image): void;
  image?: any;
};

const ReanimatedFlip = ({
  perspective = 1200,
  rotate = RotateAxis.Y,
  side,
  front,
  back,
  style,
  image,
  onPressDocument,
}: Props) => {
  const rotatePosition = interpolate(side, [0, 1], [180, 360]);

  const rotateValue = useDerivedValue(() => {
    return withTiming(rotatePosition, {
      duration: 500,
      easing: Easing.inOut(Easing.ease),
    });
  });

  const rotationFlip = useDerivedValue(() => {
    if (rotate === RotateAxis.Y) {
      return {
        rotateY: `${rotateValue.value}deg`,
      };
    }

    return {
      rotateX: `${rotateValue.value}deg`,
    };
  }, [rotate, rotateValue]);

  const rotationFlipBack = useDerivedValue(() => {
    if (rotate === RotateAxis.Y) {
      return {
        rotateY: '180deg',
      };
    }

    return {
      rotateX: '180deg',
    };
  }, [rotate]);

  const opacityFront = useDerivedValue(() => {
    return withTiming(side, {
      duration: 500,
      easing: Easing.inOut(Easing.ease),
    });
  }, [side]);

  const opacityBack = useDerivedValue(() => {
    return withTiming(side === 0 ? 1 : 0, {
      duration: 500,
      easing: Easing.inOut(Easing.ease),
    });
  }, [side]);

  const animatedStyleFront = useAnimatedStyle(() => {
    return {
      opacity: opacityFront.value,
      transform: [{perspective}, {...rotationFlip.value}],
    };
  }, [rotate, side, rotationFlip]);

  const animatedStyleBack = useAnimatedStyle(() => {
    return {
      opacity: opacityBack.value,
      transform: [
        {perspective},
        {...rotationFlipBack.value},
        {...rotationFlip.value},
      ],
    };
  }, [rotate, side]);
  const onPressImage = () => {
    onPressDocument ? onPressDocument(image?.image) : null;
  };
  return (
    <Animated.View style={StyleSheet.flatten([style, styles.container])}>
      <TouchableOpacity
        disabled={onPressDocument && image?.image ? false : true}
        onPress={onPressImage}
        style={[style, styles.container]}>
        <Animated.View style={[styles.side, animatedStyleFront]}>
          {front}
        </Animated.View>
        <Animated.View style={[styles.side, animatedStyleBack]}>
          {back}
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  side: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ReanimatedFlip;
