import React, {useEffect, useRef} from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {ListRenderItem, SectionListRenderItem} from 'react-native';
import Animated, {EasingNode} from 'react-native-reanimated';
import {responsiveWidth} from 'react-native-responsive-dimensions';

interface Props {
  renderItem: ListRenderItem<any> | SectionListRenderItem<object>;
  args: any;
  focused?: boolean;
}

const AnimatedFromRightComp: React.FC<Props> = ({children}) => {
  const x = useRef(new Animated.Value(0)).current;

  const translateX = x.interpolate({
    inputRange: [0, 1],
    outputRange: [responsiveWidth(100), 0],
  });

  const opacity = x.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0, 0.1, 1],
  });

  const itemStyles = [
    {
      opacity,
      transform: [
        {
          translateX,
        },
      ],
    },
  ];

  useEffect(() => {
    Animated.timing(x, {
      toValue: 1,
      duration: 300,
      easing: EasingNode.inOut(EasingNode.ease),
    }).start();
  }, []);
  return <Animated.View style={itemStyles}>{children}</Animated.View>;
};

export default AnimatedFromRightComp;
