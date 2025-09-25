import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import FastImage, {
  FastImageProps,
  ImageStyle,
  Priority,
} from 'react-native-fast-image';
import {
  GestureHandlerRootView,
  PinchGestureHandler,
  PinchGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {PinchPhoto} from '.';
import {Header, CrossButton, Modal} from '../../../Components';
import {IOS} from '../../../Constants';
import useSafeAreaStyle from '../../../CustomHooks/safeAreaStyle';
import {Colors} from '../../../Themes';

export interface Props {
  imageSource?: string;
  closeModal?(): void;
  visible?: boolean;
  type?: any;
  style?: any;
  rotate?: boolean;
}
const AnimatedImage = Animated.createAnimatedComponent(FastImage);

const width = responsiveWidth(100);
const height = responsiveHeight(100);

const rotatedValues = {
  width: responsiveHeight(100),
  height: responsiveWidth(100),
};

const FUllScreenImageView: React.FC<Props> = ({
  imageSource,
  closeModal,
  visible,
  type,
  style,
  rotate,
}: any) => {
  const safeAreaStyle = useSafeAreaStyle({
    paddingBottom: useSafeAreaInsets().bottom,
  });

  const scale = useSharedValue(1);
  const focalX = useSharedValue(0);
  const focalY = useSharedValue(0);
  const pinchHandler =
    useAnimatedGestureHandler<PinchGestureHandlerGestureEvent>({
      onActive: (event) => {
        scale.value = event.scale;
        focalX.value = event.focalX;
        focalY.value = event.focalY;
      },
      // onEnd: () => {
      //   scale.value = withTiming(1);
      // },
    });

  const rStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {translateX: focalX.value},
        {translateY: focalY.value},
        {translateX: -(rotate ? rotatedValues.width : width) / 2},
        {translateY: -(rotate ? rotatedValues.height : height) / 2},
        {scale: scale.value},
        {translateX: -focalX.value},
        {translateY: -focalY.value},
        {translateX: (rotate ? rotatedValues.width : width) / 2},
        {translateY: (rotate ? rotatedValues.height : height) / 2},
        {rotateZ: rotate ? '90deg' : '0deg'},
      ],
    };
  });

  const focalPointStyle = useAnimatedStyle(() => {
    return {
      transform: [{translateX: focalX.value}, {translateY: focalY.value}],
    };
  });

  useEffect(() => {
    scale.value = 1;
    focalX.value = 0;
    focalY.value = 0;
  }, [visible]);

  return type === 'MarketPlace' ? (
    <View style={[styles.animationContainer, style]}>
      <GestureHandlerRootView>
        <PinchGestureHandler onGestureEvent={pinchHandler}>
          <Animated.View style={[{flex: 1}]}>
            <AnimatedImage
              resizeMode={'cover'}
              style={[styles.tinyLogo, rStyle]}
              source={{uri: imageSource ? imageSource : ''}}
            />
            <Animated.View style={[styles.focalPoint, focalPointStyle]} />
          </Animated.View>
        </PinchGestureHandler>
      </GestureHandlerRootView>
    </View>
  ) : (
    <Modal closeModal={closeModal} visible={visible}>
      <PinchPhoto uri={imageSource ? imageSource : ''} />
    </Modal>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.black,
    width: responsiveWidth(100),
    flex: 1,
    alignSelf: 'center',
    alignItems: 'flex-start',
    paddingBottom: 0,
    marginTop: 0,
  },
  animationContainer: {overflow: 'hidden'},
  tinyLogo: {
    width: responsiveWidth(100),
    height: responsiveHeight(90),
    borderRadius: 2,
  },
  imageView: {
    width: responsiveWidth(100),
    height: responsiveHeight(90),
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  rotateImage: {
    height: responsiveWidth(95),
    width: responsiveHeight(90),
    transform: [{rotateZ: '90deg'}],
  },
  focalPoint: {
    ...StyleSheet.absoluteFillObject,
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  crossButtonStyle: {
    ...(IOS ? {marginTop: responsiveHeight(5)} : null),
    position: 'absolute',
    marginRight: 0,
    top: 0,
    right: 0,
    zIndex: 1,
  },
});

export default FUllScreenImageView;
