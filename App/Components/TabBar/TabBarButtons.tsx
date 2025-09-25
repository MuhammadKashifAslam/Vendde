import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
  useResponsiveFontSize,
  useResponsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {PlusInCircle, WhiteLock} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
export interface Props {
  item?: any;
  onPress?: any;
  selected?: any;
  index?: any;
  width?: any;
  conditional?: any;
  type?: any;
  TextStyle?: any;
  containerStyle?: any;
}
const TabBarButton: React.FC<Props> = ({
  item,
  onPress,
  selected,
  index,
  width,
  conditional,
  type,
  TextStyle,
  containerStyle,
  disabled,
}) => {
  const onTabPress = () => {
    onPress(index);
  };
  return type ? (
    type === 'textWithIcons' ? (
      <View>
        <TouchableOpacity
          disabled={disabled}
          style={[
            styles.button,
            {
              borderEndWidth: 0.2,
              borderEndColor: 'black',
              borderBottomWidth: useResponsiveFontSize(0.2),
              width: useResponsiveWidth(width || 24.7),
              padding: useResponsiveFontSize(2.2),
            },
            selected
              ? (styles.selectedButton, {backgroundColor: '#71629F'})
              : null,
          ]}
          onPress={onTabPress}>
          {item === 'Specs' ? (
            <View style={styles.ViewOfItem}>
              <PlusInCircle
                height={FONT_SIZE.x1Large}
                width={FONT_SIZE.large}
                fill={Colors.white}
              />
              <View style={styles.text}>
                <Text
                  style={[
                    styles.buttonText,
                    selected ? styles.selectedButtonText : null,
                  ]}>
                  $500 Credit
                </Text>
              </View>
            </View>
          ) : item === 'History' ? (
            <View style={styles.ViewOfItem}>
              <WhiteLock
                height={responsiveFontSize(2.2)}
                width={responsiveFontSize(1.6)}
                fill={Colors.white}
              />
              <View style={styles.text}>
                <Text
                  style={[
                    styles.buttonText,
                    selected ? styles.selectedButtonText : null,
                  ]}>
                  $1000 Credit
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.ViewOfItem}>
              <WhiteLock
                height={responsiveFontSize(2.2)}
                width={responsiveFontSize(1.6)}
                fill={Colors.white}
              />
              <View style={styles.text}>
                <Text
                  style={[
                    styles.buttonText,
                    selected ? styles.selectedButtonText : null,
                  ]}>
                  $1500 Credit
                </Text>
              </View>
            </View>
          )}
        </TouchableOpacity>
      </View>
    ) : (
      <TouchableOpacity
        disabled={disabled}
        style={[
          TextStyle,
          styles.button,
          {
            borderEndWidth: 0.2,
            borderEndColor: 'black',
            borderBottomWidth: responsiveHeight(0.3),
            width: responsiveWidth(width || 24.7),
            height: responsiveHeight(7),
            alignItems: 'center',
            justifyContent: 'center',
          },
          type === 'withIcons'
            ? {backgroundColor: '#434148', borderColor: '#434148'}
            : type === 'tradePurchase'
            ? {backgroundColor: '#1A1A1A', borderColor: '#1A1A1A'}
            : {backgroundColor: '#1A1A1A', borderColor: '#1A1A1A'},
          selected ? styles.selectedButton : null,
        ]}
        onPress={onTabPress}>
        {item}
      </TouchableOpacity>
    )
  ) : (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.button,
        {
          borderBottomWidth: responsiveFontSize(0.3),
          width: responsiveWidth(width || 24.7),
          justifyContent: 'center',
          flexDirection: 'row',
          height: responsiveHeight(7),
        },
        selected
          ? (styles.selectedButton,
            {
              borderColor: Colors.primaryButtonLight,
              // backgroundColor: Colors.grey,
            })
          : item === 'ACCESSORIES' ||
            item === 'BUNDLES' ||
            item === 'Specs' ||
            item === 'History' ||
            item === 'Payment'
          ? null
          : {
              borderColor: Colors.primary,
            },
        containerStyle,
      ]}
      onPress={onTabPress}>
      <Text
        style={[
          styles.buttonText,
          selected ? styles.selectedButtonText : null,
          TextStyle,
        ]}>
        {item}
      </Text>
      {item === 'Approval' ? (
        <View
          style={[
            styles.dot,
            {
              backgroundColor: conditional
                ? Colors.lightYellow
                : Colors.paratColor,
            },
          ]}
        />
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    // backgroundColor: Colors.primaryBorderColor,
    borderColor: Colors?.blackLight,
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.6),
  },
  selectedButton: {borderColor: Colors.primaryButton},
  selectedButtonText: {
    color: Colors?.white,
  },
  ViewOfItem: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  dot: {
    width: responsiveHeight(1.5),
    height: responsiveHeight(1.5),
    borderRadius: responsiveHeight(1.5),
    marginLeft: responsiveWidth(2),
  },
  text: {marginLeft: responsiveWidth(2)},
});

export default TabBarButton;
