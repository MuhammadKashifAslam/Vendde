import React, {useEffect, useRef, useState} from 'react';
import {PanResponder, StyleSheet, Text} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import Animated, {Transition, Transitioning} from 'react-native-reanimated';
import {ArrowView} from '../../Components';
import {Colors, Fonts} from '../../Themes';

const SlideToOpen = ({component, showOptions, setshowOptions}) => {
  const [isOpen, setisOpen]: any = useState(showOptions);

  useEffect(() => {
    setisOpen(showOptions);
    ref.current.animateNextTransition();
  }, [showOptions]);

  const transition = <Transition.Change interpolation="easeIn" />;

  const ref = useRef();

  const firstpanResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderRelease: (evt, gestureState) => {
      if (gestureState.dy > 0) {
        setshowOptions(false);
      } else if (gestureState.dy < 0) {
        setshowOptions(true);
      } else {
        setshowOptions((p) => !p);
      }
      ref.current.animateNextTransition();
    },
  });

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onPanResponderRelease: (evt, gestureState) => {
      if (gestureState.dy < 0) {
        setshowOptions(true);
      } else if (gestureState.dy === 0) {
        isOpen ? null : setshowOptions((p) => !p);
      }
      ref.current.animateNextTransition();
    },
  });

  return (
    <Transitioning.View
      style={styles.container}
      ref={ref}
      transition={transition}>
      <Animated.View style={styles.containerBackgroundColor}>
        <Animated.View {...firstpanResponder.panHandlers}>
          <ArrowView
            backgroundColor={Colors.settingHeader}
            open={isOpen}
            animationSpeed={700}
          />
        </Animated.View>

        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.textView,
            {
              width: isOpen ? responsiveWidth(100) : '90%',
              paddingBottom: responsiveHeight(3),
            },
            isOpen ? styles.centered : null,
          ]}>
          {isOpen ? (
            component
          ) : (
            <Text style={styles.text}>Slide to open menu</Text>
          )}
        </Animated.View>
      </Animated.View>
    </Transitioning.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.settingHeader,
    paddingBottom: '7%',
    position: 'absolute',
    bottom: 0,
    width: responsiveWidth(100),
    borderTopLeftRadius: responsiveFontSize(3),
    borderTopRightRadius: responsiveFontSize(3),
    overflow: 'hidden',
  },
  containerBackgroundColor: {},

  textView: {
    alignSelf: 'center',

    justifyContent: 'flex-start',

    flex: 1,
    paddingLeft: '2%',
  },

  centered: {
    justifyContent: 'center',
  },
  rotate: {
    transform: [{rotateZ: '90deg'}],
  },

  openText: {
    textAlign: 'left',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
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
});

export default SlideToOpen;
