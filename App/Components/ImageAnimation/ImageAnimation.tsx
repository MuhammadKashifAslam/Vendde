import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, TouchableOpacity, View} from 'react-native';
import FastImage from 'react-native-fast-image';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {ImagePlaceHolder} from '../../Constants';
import {FillFavorite} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';

export interface Props {
  image: any;
  onPress?(): void;
  onPressFavourite?(): void;
  heartDisabled?: boolean;
  usedIn?: any;
}

const AnimatedImage = Animated.createAnimatedComponent(FastImage);

const ImageAnimation: React.FC<Props> = ({
  image,
  onPress,
  heartDisabled,
  onPressFavourite,
  usedIn,
}) => {
  const opacityValue = useRef(new Animated.Value(0)).current;

  const opacity = opacityValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [0.1, 0.8, 1],
    extrapolate: 'clamp',
  });
  const handleAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacityValue, {
          toValue: 1.0,
          delay: 0,
          useNativeDriver: true,
        }),
      ]),
      {iterations: 1}
    ).start();
  };

  useEffect(() => {
    handleAnimation();
  }, [image]);

  return (
    <TouchableOpacity disabled={!onPress} onPress={onPress}>
      <AnimatedImage
        style={[styles.image, {opacity: opacity}]}
        resizeMode={'cover'}
        source={{
          uri:
            image?.replace(/^\s+|\s+$/g, '') === ''
              ? ImagePlaceHolder.placeHolderVehicle
              : image,
          priority: 'high',
        }}>
        {usedIn === ROUTE.FAVOURITEVEHICLES ? (
          <View style={styles.heartContainer}>
            <TouchableOpacity
              disabled={heartDisabled}
              onPress={onPressFavourite}
              style={styles.heartWrapper}>
              <FillFavorite
                color={Colors.favorite}
                height={responsiveFontSize(4)}
                width={responsiveFontSize(4)}
              />
            </TouchableOpacity>
          </View>
        ) : null}
      </AnimatedImage>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  image: {
    width: '95%',
    height: responsiveHeight(30),
    borderRadius: responsiveFontSize(2),
    alignSelf: 'center',
    // marginHorizontal: responsiveFontSize(2),
  },
  heartContainer: {alignItems: 'flex-end'},
  heartWrapper: {
    width: '15%',
    // marginTop: '9%',
    // justifyContent: 'flex-end',
    paddingTop: responsiveFontSize(1),
    // paddingRight: responsiveFontSize(2),
    // justifyContent: 'center',
    alignItems: 'flex-end',
  },
});

export default ImageAnimation;
