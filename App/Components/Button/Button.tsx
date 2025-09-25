import React from 'react';
import {
  Image,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Loader} from '../';
import {FONT_SIZE, SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  onPress?(): void;
  style?: StyleProp<ViewStyle>;
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  color?: string;
  type?: 'rowButton' | 'simpleButton';
  message?: string;
  icon?: ImageSourcePropType;
  Icon?: ImageSourcePropType;
  iconStyle?: ImageStyle;
  messageStyle?: TextStyle;
  disabled?: any;
  iconSize?: number;
  loading?: boolean;
}

const Button: React.FC<Props> = ({
  onPress = () => {},
  title,
  color,
  style,
  type,
  icon,
  Icon,
  titleStyle,
  message,
  iconStyle,
  messageStyle,
  disabled,
  loading,
  iconSize,
}) => {
  return (
    <TouchableOpacity
      disabled={disabled || loading}
      style={[
        styles.container,
        type === 'rowButton' && (icon || message) ? styles.rowContainer : null,
        disabled ? {opacity: 0.5} : {},
        style,
        color ? {backgroundColor: color} : {},
        loading
          ? {
              backgroundColor: Colors.transparent,
              borderWidth: 1,
              borderColor: Colors.primaryButton,
            }
          : {},
      ]}
      onPress={onPress}>
      {loading ? (
        <Loader loading={true} />
      ) : (
        <>
          <Text
            numberOfLines={2}
            style={[
              styles.title,
              type === 'simpleButton'
                ? title === 'SPECIAL EVENTS'
                  ? styles?.eventStyle
                  : styles.simpleButon
                : null,
              titleStyle,
            ]}>
            {title}
          </Text>
          {Icon ? (
            <View
              style={[
                {width: responsiveWidth(10), alignItems: 'center'},
                iconStyle,
              ]}>
              <Icon
                height={iconSize ? iconSize : responsiveFontSize(2.4)}
                width={iconSize ? iconSize : responsiveFontSize(2.4)}
                color={Colors.white}
                fill={Colors.white}
              />
            </View>
          ) : null}
        </>
      )}

      {type === 'rowButton' && (icon || message) ? (
        <View style={styles.iconTextWrapper}>
          <View style={styles.iconMessageWrapper}>
            {message ? (
              <Text style={[styles.message, messageStyle]}>{message}</Text>
            ) : null}
          </View>
          {icon ? (
            <Image
              style={[styles.icon, iconStyle]}
              resizeMethod={'scale'}
              resizeMode={'stretch'}
              source={icon}
            />
          ) : null}
        </View>
      ) : null}
    </TouchableOpacity>
  );
};

Button.defaultProps = {
  type: 'simpleButton',
};

const styles = StyleSheet.create({
  container: {
    height: SIZE.medium,
    backgroundColor: Colors.primaryButtonDark,
    justifyContent: 'center',
    alignItems: 'center',

    flexDirection: 'row',
    borderRadius: responsiveFontSize(0.5),
  },

  eventStyle: {
    color: Colors?.orange,
    paddingLeft: responsiveWidth(10),
  },
  linearContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: SIZE.medium,
    flexDirection: 'row',
    borderRadius: responsiveFontSize(0.5),
  },
  title: {
    color: 'white',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },

  simpleButon: {textTransform: 'capitalize', alignSelf: 'center'},
  rowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: responsiveWidth(5),
  },
  iconMessageWrapper: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  icon: {height: 10, width: 10},
  message: {
    textTransform: 'capitalize',
  },
  iconTextWrapper: {
    flexDirection: 'row',
    fontFamily: Fonts.light,

    justifyContent: 'space-between',
  },
});

export default Button;
{
  /* <TouchableOpacity
      disabled={disabled}
      style={[
        color ? {backgroundColor: color} : {},
        type === 'rowButton' && (icon || message) ? styles.rowContainer : null,
      ]}
      onPress={onPress}>
      <LinearGradient
        colors={
          useLinearGradient
            ? disabled && !linearGradientColor
              ? [
                  linearGradientColorsList.lightGrey,
                  linearGradientColorsList.darkGray,
                ]
              : linearGradientColor === 'Blue'
              ? [
                  linearGradientColorsList.lightBlue,
                  linearGradientColorsList.darkBlue,
                ]
              : linearGradientColor === 'Purple'
              ? [
                  linearGradientColorsList.lightPurple,
                  linearGradientColorsList.darkPurple,
                ]
              : linearGradientColor === 'Brown'
              ? [
                  linearGradientColorsList.lightBrown,
                  linearGradientColorsList.darkBrown,
                ]
              : linearGradientColor === 'Grey'
              ? [
                  linearGradientColorsList.lightGrey,
                  linearGradientColorsList.darkGray,
                ]
              : linearGradientColor === 'Red'
              ? [
                  linearGradientColorsList.lightRed,
                  linearGradientColorsList.darkRed,
                ]
              : [
                  linearGradientColorsList.lightBlue,
                  linearGradientColorsList.darkBlue,
                ]
            : [
                linearGradientColorsList.transparentColor,
                linearGradientColorsList.transparentColor,
              ]
        }
        start={{x: 0.5, y: 0}}
        end={{x: 0.5, y: 1}}
        
        
        
      
      style={[styles.linearContainer, style]}>
        <Text
          style={[
            styles.title,

            type === 'simpleButton' ? styles.simpleButon : null,
            titleStyle,
          ]}>
          {title}
        </Text>
        {Icon && (
          <View style={{width: responsiveWidth(10), alignItems: 'center'}}>
            <Icon
              height={iconSize ? iconSize : responsiveFontSize(2.4)}
              width={iconSize ? iconSize : responsiveFontSize(2.4)}
              color={Colors.white}
              fill={Colors.white}
            />
          </View>
        )}
        {type === 'rowButton' && (icon || message) ? (
          <View style={styles.iconTextWrapper}>
            <View style={styles.iconMessageWrapper}>
              {message ? (
                <Text style={[styles.message, messageStyle]}>{message}</Text>
              ) : null}
            </View>
            {icon ? (
              <Image
                style={[styles.icon, iconStyle]}
                resizeMethod={'scale'}
                resizeMode={'stretch'}
                source={icon}
              />
            ) : null}
          </View>
        ) : null}
      </LinearGradient>
    </TouchableOpacity> */
}
