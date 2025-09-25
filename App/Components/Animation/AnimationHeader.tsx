import React, {useState} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {IOS} from '../../Constants';

const HEADER_HEIGHT = responsiveHeight(2);
export interface Props {
  From?: any;
  scrollAnim: any;
  offsetAnim: any;
  from?: String;
}

const AnimatedHeader: React.FC<Props> = ({
  children,
  From,
  scrollAnim,
  offsetAnim,
  from,
}) => {
  const [clampedScroll, setClampedScroll] = useState(
    Animated.diffClamp(
      Animated.add(
        scrollAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 1],
          extrapolateLeft: 'clamp',
        }),
        offsetAnim
      ),
      0,
      1
    )
  );
  const navbarTranslate = clampedScroll.interpolate({
    inputRange: [0, 80],
    outputRange: [0, -80],
    extrapolate: 'clamp',
  });

  const miniMarketPlaceSearchBar = clampedScroll.interpolate({
    inputRange: [0, 80 * 3],
    outputRange: [0, -HEADER_HEIGHT],
    extrapolate: 'clamp',
  });

  const opacity = clampedScroll.interpolate({
    inputRange: [0, from === 'PipeLine' ? 1 : 30],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles?.container}>
      <Animated.View
        style={[
          from === 'PipeLine' ? styles?.headerStyle : styles.header,
          {
            ...(!IOS
              ? From === 'TradePurchase'
                ? {opacity: opacity}
                : {opacity: opacity}
              : {opacity: opacity}),

            ...(From !== 'TradePurchase'
              ? {transform: [{translateY: navbarTranslate}]}
              : {transform: [{translateY: miniMarketPlaceSearchBar}]}),
          },
        ]}
        onLayout={(event) => {
          let {height} = event.nativeEvent.layout;
          setClampedScroll(
            Animated.diffClamp(
              Animated.add(
                scrollAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 1],
                  extrapolateLeft: 'clamp',
                }),
                offsetAnim
              ),
              0,
              height
            )
          );
        }}>
        {children}
      </Animated.View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    zIndex: 1000,
  },
  containerMarketPlace: {},
  header: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
  },
  headerStyle: {
    height: responsiveHeight(1),
    left: 0,
    right: 0,
    top: 0,
  },
});

export default AnimatedHeader;
