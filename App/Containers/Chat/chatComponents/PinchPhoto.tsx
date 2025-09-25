import React, {useRef, useState} from 'react';
import {
  View,
  Image,
  PanResponder,
  Animated,
  TouchableWithoutFeedback,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const DoubleTabZoom = ({uri}) => {
  const [scaleValue, setScaleValue] = useState(new Animated.Value(1));
  const [lastTap, setLastTap] = useState(null);
  const [pan, setPan] = useState(new Animated.ValueXY());
  const [scaleLocalValue, setscaleLocalValue] = useState(0);
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return Math.abs(gestureState.dx) > 5 || Math.abs(gestureState.dy) > 5;
    },
    onPanResponderGrant: (evt, gestureState) => {
      pan.setOffset({
        x: pan.x._value,
        y: pan.y._value,
      });
      pan.setValue({x: 0, y: 0});
    },
    onPanResponderMove: Animated.event([null, {dx: pan.x, dy: pan.y}]),
    onPanResponderRelease: () => {
      pan.flattenOffset();
    },
    onPanResponderTerminationRequest: (evt, gestureState) => true,
    onPanResponderTerminate: (evt, gestureState) => {},
    onShouldBlockNativeResponder: (evt, gestureState) => {
      return true;
    },
  });

  const onDoubleTap = () => {
    const now = new Date().getTime();
    const DOUBLE_TAP_DELAY = 300;

    if (lastTap && now - lastTap < DOUBLE_TAP_DELAY) {
      if (scaleLocalValue === 1) {
        setscaleLocalValue(0);
        Animated.spring(scaleValue, {
          toValue: 1,
          friction: 3,
          useNativeDriver: true,
        }).start();
      } else {
        Animated.spring(scaleValue, {
          toValue: 2,
          friction: 3,
          useNativeDriver: true,
        }).start();
        setscaleLocalValue(1);
      }
    } else {
      setLastTap(now);
    }
  };
  const zoomTransform = [{scale: scaleValue}];
  const panTransform = [{translateX: pan.x}, {translateY: pan.y}];
  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        {transform: [{translateX: pan.x}, {translateY: pan.y}]},
        {flex: 1, alignItems: 'center', justifyContent: 'center'},
      ]}>
      <TouchableWithoutFeedback onPress={onDoubleTap}>
        <Animated.View
          {...panResponder.panHandlers}
          style={{transform: [...zoomTransform, ...panTransform]}}>
          <Image
            style={{width: responsiveWidth(95), height: responsiveHeight(40)}}
            source={{uri: uri}}
          />
        </Animated.View>
      </TouchableWithoutFeedback>
    </Animated.View>
  );
};

export default DoubleTabZoom;
