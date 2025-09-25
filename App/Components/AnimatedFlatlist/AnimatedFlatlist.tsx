import React from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {FlatList, FlatListProps} from 'react-native';
import Animated, {useAnimatedScrollHandler} from 'react-native-reanimated';
const AnimatedFlatlist = Animated.createAnimatedComponent(FlatList);

export interface Props extends FlatListProps<any> {
  data: any;
  animatedValue: any;
}

const AnimatedFlatList: React.FC<Props> = ({animatedValue, ...restProps}) => {
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      animatedValue.value = event.contentOffset.x;
    },
  });

  return (
    <AnimatedFlatlist
      {...restProps}
      scrollEventThrottle={1}
      onScroll={scrollHandler}
      showsHorizontalScrollIndicator={false}
    />
  );
};

export default AnimatedFlatList;
