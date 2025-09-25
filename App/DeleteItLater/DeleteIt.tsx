import React, {useEffect, useRef} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Animated from 'react-native-reanimated';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SplashScreen from 'react-native-splash-screen';
import SliderComponent from './deleteItSlider';

const Screen = {
  width: responsiveWidth(100),
  height: responsiveHeight(100) - 75,
};
let data = {
  angle: 11,
  image: null,
  heading: 'rear wheel - driver side',
  text: 'You’ll wanna drop it low for these ones. ',
};

let start = responsiveHeight(80);
let end = responsiveHeight(40);
const Slider = (props) => {
  const _deltaY = useRef(new Animated.Value(start)).current;

  const opacity = _deltaY.interpolate({
    inputRange: [end, start],
    outputRange: [0.5, 0],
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

  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        pointerEvents={'box-none'}
        style={[
          styles.panelContainer,
          {
            zIndex: zIndex,
            opacity: zIndex,
          },
          {
            backgroundColor: 'grey',
          },
        ]}>
        <Text>close</Text>
      </Animated.View>

      <Animated.View
        pointerEvents={'box-none'}
        style={[
          styles.panelContainer,
          {
            zIndex: zIndex2,
            opacity: zIndex2,
          },
          {
            backgroundColor: 'blue',
          },
        ]}>
        <Text>open</Text>
      </Animated.View>

      <SliderComponent
        animatedValue={_deltaY}
        modalType={'simpleImages'}
        imageNumber={0 + 1}
        data={data}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#efefef',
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
  panelHeader: {
    alignItems: 'center',
  },
  panelHandle: {
    width: 40,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00000040',
    marginBottom: 10,
  },
  panelTitle: {
    fontSize: 27,
    height: 35,
  },
  panelSubtitle: {
    fontSize: 14,
    color: 'gray',
    height: 30,
    marginBottom: 10,
  },
  panelButton: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: '#318bfb',
    alignItems: 'center',
    marginVertical: 10,
  },
  panelButtonTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: 'white',
  },
  photo: {
    width: Screen.width - 40,
    height: 225,
    marginTop: 30,
  },
  map: {
    height: Screen.height,
    width: Screen.width,
  },
});
export default Slider;
