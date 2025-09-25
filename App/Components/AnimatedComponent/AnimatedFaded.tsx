import React, {useEffect, useRef} from 'react';
import {
  Animated,
  Easing,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ListRenderItem,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  SectionListRenderItem,
} from 'react-native';

interface Props {
  renderItem: ListRenderItem<any> | SectionListRenderItem<object>;
  args: any;
  focused?: boolean;
  index: any;
}

const AnimatedFaded: React.FC<Props> = ({index, children}) => {
  const opacity = useRef(new Animated.Value(0.5)).current;

  const opacityValue = opacity.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  const itemStyles = [
    {
      opacity: opacityValue,
    },
  ];

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      delay: index * 10,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  });
  return <Animated.View style={itemStyles}>{children}</Animated.View>;
};

export default AnimatedFaded;
