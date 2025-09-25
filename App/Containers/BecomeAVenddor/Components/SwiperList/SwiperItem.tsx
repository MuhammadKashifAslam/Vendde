import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {
  CheckBox,
  ImageBackground,
  MiddleText,
  Separator,
} from '../../../../Components';
import {Colors, Images, Fonts} from '../../../../Themes';

interface Props {
  onItemPressed?(item: any): void;
  item?: any;
}

const SwiperItem: React.FC<Props> = ({onItemPressed, item}) => {
  const onCheckBoxPressed = () => {
    onItemPressed(item);
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        placeHolderType={'Car'}
        loaderType={'SkeletonPlaceholder'}
        style={styles.swiper}
        imageStyle={styles.swiperImage}
        source={Images?.damageSide1}>
        <MiddleText
          textTransform={'uppercase'}
          size={2}
          text={item?.firstText}
          style={styles.text1}
        />

        <MiddleText
          textTransform={'uppercase'}
          size={2.5}
          text={item?.secondText}
          style={styles.text2}
        />

        <Separator style={styles.seperater} />

        {item?.price ? (
          <>
            <MiddleText
              textTransform={'uppercase'}
              size={4}
              text={item?.price}
              style={styles.price1}
            />

            <MiddleText
              textTransform={'uppercase'}
              size={5}
              isBold
              text={item?.discountedPrice}
              style={styles.price2}
            />
          </>
        ) : (
          <>
            <MiddleText
              size={1.8}
              text={item?.thirdText}
              style={styles.text3}
            />
          </>
        )}
      </ImageBackground>

      <CheckBox
        style={styles.checkBox}
        checked={item?.checked}
        boxdesign={'new'}
        onPress={onCheckBoxPressed}
      />
      <MiddleText
        textTransform={'uppercase'}
        size={2}
        text={item?.checkBoxText}
        style={styles.middleText}
        isBold
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
  },
  swiper: {
    paddingTop: responsiveHeight(10),
    height: responsiveHeight(60),
    width: responsiveWidth(130),
    backgroundColor: Colors.transparent,
    alignItems: 'center',
  },

  text1: {
    marginVertical: 0,
    marginBottom: '5%',
    color: Colors.golden,

    width: responsiveWidth(60),
  },
  text2: {
    marginVertical: 0,

    fontFamily: Fonts?.bold,

    width: responsiveWidth(45),
  },
  seperater: {
    backgroundColor: Colors.primaryButtonLight,
    width: responsiveWidth(30),
  },
  text3: {
    marginVertical: 0,
    marginBottom: '5%',
    fontFamily: Fonts?.light,
    lineHeight: responsiveHeight(2.7),
    width: responsiveWidth(60),
    textTransform: 'none',
  },
  swiperImage: {
    height: '100%',
    width: '100%',
  },
  checkBox: {
    alignItems: 'center',
  },
  middleText: {},
  price1: {
    textDecorationLine: 'line-through',
  },
  price2: {
    marginVertical: 0,
    color: Colors.golden,
  },
});

export default SwiperItem;
