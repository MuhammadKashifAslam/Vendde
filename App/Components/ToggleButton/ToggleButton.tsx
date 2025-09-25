import React, {useRef, useState} from 'react';
import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import Animated, {Transition, Transitioning} from 'react-native-reanimated';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';

export interface Props {
  FirstIcon: any;
  SecondIcon: any;
  onPress(): void;
  style?: StyleProp<ViewStyle>;
  size?: number;
}

const sizeLocal = responsiveFontSize(3);

const ToggleButton: React.FC<Props> = ({
  FirstIcon,
  SecondIcon,
  onPress,
  style,
  size,
}) => {
  const [pressed, setpressed] = useState(false);

  const transition = (
    <Transition.Sequence>
      <Transition.Out type="fade" />
      <Transition.Change interpolation="easeInOut" />
      <Transition.In type="fade" />
    </Transition.Sequence>
  );

  const ref = useRef(null);

  const onIconPressed = () => {
    ref.current.animateNextTransition();
    setpressed((p) => !p);
    onPress && onPress();
  };

  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onIconPressed}>
      <Transitioning.View ref={ref} transition={transition}>
        <Animated.View>
          {pressed ? (
            <FirstIcon height={size} width={size} color={Colors.white} />
          ) : (
            <SecondIcon height={size} width={size} color={Colors.white} />
          )}
        </Animated.View>
      </Transitioning.View>
    </TouchableOpacity>
  );
};

ToggleButton.defaultProps = {
  size: responsiveFontSize(3),
};

// styles
const styles = StyleSheet.create({
  container: {
    height: sizeLocal,
    width: sizeLocal,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ToggleButton;
