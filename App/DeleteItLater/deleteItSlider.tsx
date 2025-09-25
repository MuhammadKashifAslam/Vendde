import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {ArrowView} from '../Components';
import Animator from '../Components/Animator/Animator';
import {Fonts} from './../Themes';

let start = responsiveHeight(80);
let end = responsiveHeight(40);
const Slider = ({data, imageNumber, modalType}) => {
  const _deltaY = useRef(new Animated.Value(start)).current;

  const animatedHeight = _deltaY.interpolate({
    inputRange: [responsiveHeight(10), responsiveHeight(20)],
    outputRange: [responsiveHeight(12), responsiveWidth(100)],
    extrapolateRight: 'clamp',
  });

  const zIndex2 = _deltaY.interpolate({
    inputRange: [end, start],
    outputRange: [1, 0],
    extrapolateRight: 'clamp',
  });

  const zIndex = _deltaY.interpolate({
    inputRange: [end, start],
    outputRange: [0, 1],
    extrapolateRight: 'clamp',
  });

  return (
    <View
      style={[styles.panelContainer, {zIndex: 10}]}
      pointerEvents={'box-none'}>
      <Animator.View
        verticalOnly={true}
        snapPoints={[{y: end}, {y: start}]}
        boundaries={{top: responsiveHeight(30), bottom: responsiveHeight(90)}}
        initialPosition={{y: start}}
        animatedValueY={_deltaY}>
        <GestureHandlerRootView
          shouldRasterizeIOS
          style={{backgroundColor: 'red', flex: 1}}>
          <View style={styles.panel}>
            <Animated.View>
              <View>
                <ArrowView open={false} />
              </View>

              <Animated.View
                style={[
                  {
                    height: animatedHeight,
                  },
                ]}>
                <Animated.View
                  style={[
                    styles.positionAbsolute,
                    {zIndex: zIndex, backgroundColor: 'grey'},
                  ]}
                />

                <Animated.View
                  style={[
                    styles.positionAbsolute,
                    {zIndex: zIndex2, backgroundColor: 'green'},
                  ]}
                />
              </Animated.View>
            </Animated.View>
          </View>
        </GestureHandlerRootView>
      </Animator.View>
    </View>
  );
};

const styles = StyleSheet.create({
  textView: {
    alignSelf: 'center',
    justifyContent: 'center',

    height: responsiveHeight(12),

    width: responsiveHeight(12),

    paddingLeft: '2%',
    // transform: [{rotateZ: '90deg'}],
  },

  openText: {
    textAlign: 'left',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
  },
  panelContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  },
  panel: {
    height: responsiveHeight(130),
    backgroundColor: 'black',
  },
  photoNumber: {
    color: Colors.lightYellow,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(2),
  },
  text: {
    textTransform: 'uppercase',
    color: 'white',
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
  },

  positionAbsolute: {
    position: 'absolute',
    backgroundColor: 'black',
    height: responsiveHeight(10),
    width: responsiveWidth(70),
  },
});

export default Slider;
