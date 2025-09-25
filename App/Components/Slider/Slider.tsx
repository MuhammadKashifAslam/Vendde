import React, {useRef, useState} from 'react';
import {PanResponder, StyleSheet, Text, View} from 'react-native';
import Animated, {Transition, Transitioning} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowView} from '..';
import {Colors, Fonts} from '../../Themes';
import {Image} from '../../Components';

const Slider = ({data, imageNumber, modalType}: any) => {
  const transition = <Transition.Change interpolation="easeIn" />;
  const [isOpen, setisOpen] = useState(false);
  const ref: any = useRef();

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,

    onPanResponderRelease: (evt, gestureState) => {
      if (gestureState.dy > 0) {
        setisOpen(false);
      } else if (gestureState.dy < 0) {
        setisOpen(true);
      } else {
        setisOpen((p) => !p);
      }
      ref.current.animateNextTransition();
    },
  });

  return (
    <Transitioning.View
      style={styles.container}
      ref={ref}
      transition={transition}>
      <Animated.View style={styles.subContainer} {...panResponder.panHandlers}>
        <Animated.View {...panResponder.panHandlers}>
          <ArrowView
            open={isOpen}
            backgroundColor={Colors?.black}
            style={styles?.ArrowViewStyle}
          />
        </Animated.View>

        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.textView,
            {
              height: isOpen ? responsiveWidth(100) : responsiveHeight(12),
              width: isOpen ? responsiveWidth(100) : responsiveHeight(12),
            },
          ]}>
          {isOpen ? (
            <View>
              <Text style={styles.photoNumber}>
                <Text style={[styles.text, styles.openText]}>
                  {`${data.heading}\n\n\n`}
                  <Text style={[styles.text, styles.description]}>
                    {data.text}
                  </Text>
                </Text>
              </Text>
              {data?.angle && (
                <View style={styles?.imageView}>
                  <Image
                    style={styles.selectedImage}
                    resizeMode={'contain'}
                    source={data?.placeHolder}
                  />
                </View>
              )}
            </View>
          ) : (
            <Text style={styles.text}>
              {modalType === 'Documents'
                ? data.sliderText
                : 'Slide to open menu\ntips inside'}
            </Text>
          )}
        </Animated.View>
      </Animated.View>
    </Transitioning.View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    paddingBottom: '7%',
    position: 'absolute',
    bottom: 0,
    borderRadius: responsiveFontSize(4),
    width: responsiveWidth(100),
  },
  subContainer: {},
  textView: {
    alignSelf: 'center',
    justifyContent: 'center',
    height: responsiveHeight(12),
    width: responsiveHeight(12),
    paddingLeft: '2%',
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
    textTransform: 'none',
    color: 'white',
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
  },
  selectedImage: {
    height: responsiveWidth(40),
    width: responsiveHeight(20),
    alignSelf: 'center',
  },
  ArrowViewStyle: {
    width: responsiveWidth(92),
    alignSelf: 'center',
    borderRadius: responsiveFontSize(7),
  },
  imageView: {
    marginTop: responsiveHeight(2),
  },
  description: {
    textAlign: 'left',
  },
});

export default Slider;
