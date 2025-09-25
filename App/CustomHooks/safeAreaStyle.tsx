import {useRef} from 'react';
import {StatusBar, StyleProp, ViewStyle} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {IOS} from '../Constants';
const useSafeAreaStyle = (style?: StyleProp<ViewStyle>) => {
  const customStyle: StyleProp<ViewStyle> = useRef({
    paddingTop: IOS ? useSafeAreaInsets().top : StatusBar.currentHeight,
    ...style,
  }).current;

  return customStyle;
};

export default useSafeAreaStyle;
