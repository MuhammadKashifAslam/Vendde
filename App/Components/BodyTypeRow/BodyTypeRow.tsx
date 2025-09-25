import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {SvgUri} from 'react-native-svg';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {capitalizeFirstLertter} from '../../Utilities';

export interface Props {
  item: any;
  radioButton: boolean;
  style?: StyleProp<ViewStyle>;
  onPress(item: any): void;
  flatlistType: any;
  from: string;
  type: 'withCheckBox' | 'simple' | 'Specification';
}

const BodyTypeRow: React.FC<Props> = ({
  item,
  radioButton,
  onPress,
  type,
  from,
  flatlistType,
  style,
}) => {
  const [checked, setchecked] = useState(item.checked);
  const animation = useSharedValue(0.8);
  const beginAnimation = () => {
    animation.value = 0.8;

    animation.value = withSpring(1);
  };
  useEffect(() => {
    beginAnimation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  const onPressButton = () => {
    if (radioButton) {
      onPress?.(item);
    } else {
      setchecked((p) => !p);
      onPress?.(item);
    }
  };
  const getChecked = () => {
    if (radioButton) {
      return item.checked;
    } else {
      return checked;
    }
  };
  const animatedStyles = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(animation.value),
        },
      ],
    };
  });
  return flatlistType === 'Two' ? (
    <TouchableOpacity
      disabled={type === 'Specification'}
      style={[
        styles.container,
        {
          ...(from === 'Marketplace' ? styles.marketPlaceItem : null),
        },
        style,
      ]}>
      <View style={styles.imageContainer}>
        <item.image
          height={FONT_SIZE.x8Large}
          width={FONT_SIZE.x8Large}
          fill={item?.name && item?.name !== 'N/A' ? Colors.white : Colors.grey}
        />
      </View>

      {/* <Animated.View style={[styles.animatedView, animatedStyles]}> */}
      {item?.name && item?.name !== 'N/A' ? (
        <View style={styles.animatedView}>
          <Text
            numberOfLines={2}
            style={[styles.bodyNameForTwo, item?.capitalize && styles.vin]}>
            {item?.capitalize ? item?.name : capitalizeFirstLertter(item.name)}
          </Text>
        </View>
      ) : null}

      {/* </Animated.View> */}
    </TouchableOpacity>
  ) : (
    <TouchableOpacity
      disabled={type === 'Specification'}
      style={[
        styles.containerForFlatlistThree,
        type === 'Specification' ? styles.specificationContainer : null,
      ]}
      onPress={onPressButton}>
      {type === 'withCheckBox' ? (
        <View style={[styles.bodyImage, getChecked() && styles.Viewchecked]}>
          <SvgUri
            width={'60%'}
            height={'60%'}
            uri={getChecked() ? item.imagePathWhite : item.imagePath}
          />
          <Text
            style={[
              styles.bodyName,
              item?.vin && styles.vin,
              getChecked() && styles.checkedText,
            ]}>
            {item.name}
          </Text>
        </View>
      ) : (
        <Image
          style={[
            styles.bodyImage,
            getChecked()
              ? type === 'withCheckBox'
                ? styles.checkedBodywithCheckBox
                : styles.checkedBody
              : null,
            type === 'Specification' ? styles.specification : null,
          ]}
          resizeMethod={'scale'}
          resizeMode={'contain'}
          source={item.image}
        />
      )}

      <View style={styles.checkIconView}>
        {type !== 'withCheckBox' ? (
          <Text style={[styles.bodyName, getChecked() && styles.checkedText]}>
            {item.name}
          </Text>
        ) : null}

        {/* {type === 'withCheckBox' ? (
          getChecked() ? (
            <Image
              style={[styles.checkIcon]}
              resizeMethod={'scale'}
              resizeMode={'contain'}
              source={Images.yes}
            />
          ) : null
        ) : null} */}
      </View>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    margin: responsiveHeight(0.5),
    backgroundColor: Colors.newWhite,
    borderRadius: responsiveFontSize(3),
    padding: responsiveFontSize(1),
    justifyContent: 'center',
    alignContent: 'center',
    width: responsiveWidth(95 / 3) - responsiveHeight(1),
    maxWidth: responsiveWidth(96 / 3) - responsiveHeight(1),
    height: responsiveHeight(13),
  },
  marketPlaceItem: {
    backgroundColor: 'rgb(70,68,73)',
    margin: 0,
    marginTop: responsiveHeight(4),
    width: responsiveWidth(100 / 3),
    maxWidth:
      responsiveWidth(100 / 3) - responsiveHeight(1) - responsiveFontSize(1),
  },
  imageContainer: {flex: 2, justifyContent: 'center'},
  containerForFlatlistThree: {
    flex: 1,
    alignItems: 'center',
    marginBottom: '2%',
  },
  specificationContainer: {
    marginBottom: '10%',
  },
  bodyImage: {
    // backgroundColor: 'rgba(255,255,255,0.04)',
    height: responsiveHeight(12),
    width: '94%',
    tintColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: responsiveFontSize(1),
  },
  bodyImageForTwo: {
    height: responsiveHeight(4),
    width: responsiveHeight(4),
    tintColor: Colors.lightText,
  },
  bodyName: {
    fontSize: FONT_SIZE.small,
    color: Colors.lightText,
    fontFamily: Fonts.bold,
    textAlign: 'center',
  },
  bodyNameForTwo: {
    fontSize: FONT_SIZE.extraSmall,
    color: Colors.white,
    // paddingVertical: responsiveHeight(2),
    fontFamily: Fonts.bold,
    textAlign: 'center',
  },
  animatedView: {
    // marginLeft: responsiveWidth(5),
    // width: '70%',
    flex: 1,
    justifyContent: 'center',
  },
  withCheckBox: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  specification: {
    height: responsiveHeight(5),
    width: responsiveHeight(6),
    tintColor: Colors.white,
    marginBottom: '10%',
  },
  checkedBody: {
    tintColor: Colors.dimWhite,
  },
  checkedBodywithCheckBox: {
    tintColor: Colors.primaryButton,
  },
  checkIconView: {
    flexDirection: 'row',
    alignItems: 'center',

    justifyContent: 'center',
  },
  checkIcon: {
    height: responsiveHeight(1.2),
    width: responsiveHeight(1.2),
    marginLeft: responsiveWidth(1.2),
    tintColor: Colors.white,
  },
  checkedText: {
    color: Colors.white,
  },
  vin: {textTransform: 'uppercase', textAlign: 'center'},
  Viewchecked: {
    borderWidth: responsiveFontSize(0.2),
    borderRadius: responsiveFontSize(1.7),
    borderColor: Colors?.NewPrimaryColor,
  },
});

export default BodyTypeRow;
