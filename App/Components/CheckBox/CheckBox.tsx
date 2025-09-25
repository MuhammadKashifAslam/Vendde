import React, {useRef} from 'react';
import {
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
import {FONT_SIZE} from '../../Constants';
import {Tick} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import LinearGradient from 'react-native-linear-gradient';
interface Props {
  onPress?(): void;
  title?: string;
  checked?: boolean;
  onright?: any;
  Testing?: any;
  boxdesign?: any;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  isBold?: any;
  labelStyle?: StyleProp<TextStyle>;
  checkboxStyle?: StyleProp<ViewStyle>;
  withspace?: boolean;
  backGroundwhite?: boolean;
  onRightSmall?: any;
  textTransform?: any;
  containerStyle?: StyleProp<ViewStyle>;
  notGradient?: boolean;
}

const CheckBox: React.FC<Props> = ({
  onPress = () => {},
  title,
  checked,
  onright,
  Testing,
  boxdesign,
  disabled,
  style,
  isBold,
  labelStyle,
  checkboxStyle,
  withspace,
  backGroundwhite,
  onRightSmall,
  textTransform,
  containerStyle,
  notGradient,
}) => {
  const listGradient = useRef(
    backGroundwhite
      ? ['#FFFFFF', '#FFFFFF']
      : notGradient
      ? ['#1d1c20', '#1d1c20']
      : ['#111014', '#111014']
  ).current;

  return Testing ? (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.container,

        {justifyContent: 'flex-end', alignItems: 'center'},
      ]}
      onPress={onPress}>
      <View>
        <Text
          style={[
            styles.title,
            {
              marginRight: '5%',
              textTransform: 'none',
              fontSize: responsiveFontSize(1.5),
            },
          ]}>
          {title}
        </Text>
      </View>

      <View
        style={[
          styles.checkWrapper,
          checkboxStyle,
          checked && styles.isChecked,
          disabled ? {opacity: 0.5} : {},
        ]}>
        {checked && (
          <Tick
            width={FONT_SIZE.large}
            height={FONT_SIZE.large}
            color={Colors?.primaryButton}
          />
        )}
      </View>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity
      disabled={disabled}
      style={[
        styles.container,
        onright && {justifyContent: 'space-between', alignItems: 'center'},
        onRightSmall && {justifyContent: 'flex-end', alignItems: 'center'},
        style,
      ]}
      onPress={onPress}>
      {(onright || onRightSmall) && (
        <Text
          style={[
            isBold ? styles.Boldtitle : styles.title,
            textTransform && {textTransform},
            onright && {
              paddingLeft: 0,
              marginLeft: 0,
              fontFamily: Fonts.bold,
              fontSize: responsiveFontSize(1.7),
            },
            onRightSmall && {
              marginRight: '5%',
              textTransform: 'none',
              fontSize: responsiveFontSize(1.5),
            },
            labelStyle,
          ]}>
          {title}
        </Text>
      )}

      <LinearGradient
        colors={checked && !notGradient ? ['#9F78F4', '#7700ED'] : listGradient}
        start={{x: 0, y: 0}}
        style={[styles.checkWrapper, checkboxStyle]}
        end={{x: 0.01, y: 0.9}}>
        <View
          style={[
            withspace && {margin: '3%'},
            checked && styles.isChecked,
            disabled && {opacity: 0.3},
            boxdesign === 'new' &&
              checked && {
                backgroundColor: Colors?.transparent,
                borderColor: Colors.primaryButton,
              },
          ]}>
          {checked && (
            <Tick
              color={'white'}
              width={responsiveFontSize(2)}
              height={responsiveFontSize(2)}
            />
          )}
        </View>
      </LinearGradient>

      {onright ||
        onRightSmall ||
        (title ? (
          <Text
            style={[
              isBold ? styles.Boldtitle : styles.title,
              textTransform && {textTransform},
              onright && styles.rightTitle,
              labelStyle,
            ]}>
            {title}
          </Text>
        ) : null)}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: responsiveFontSize(0.5),
    alignItems: 'center',
  },

  checkWrapper: {
    height: responsiveFontSize(3.5),
    width: responsiveFontSize(3.5),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderColor: Colors.optionsView,
    borderWidth: responsiveFontSize(0.1),
    borderRadius: responsiveFontSize(0.2),
  },
  isChecked: {
    backgroundColor: 'tranparent',
  },
  check: {
    height: '60%',
    width: '60%',
    tintColor: Colors.primaryButton,
  },
  title: {
    color: 'white',
    fontSize: responsiveFontSize(1.3),
    textTransform: 'uppercase',
    paddingLeft: '3%',
  },

  rightTitle: {
    paddingLeft: 0,
    marginLeft: 0,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
  },
  Boldtitle: {
    color: 'white',
    marginLeft: '5%',
    width: responsiveWidth(80),
    fontFamily: Fonts.light,
    alignSelf: 'center',
    textAlign: 'justify',
    bottom: responsiveFontSize(0.5),
    fontSize: responsiveFontSize(1.5),
    textTransform: 'uppercase',
    lineHeight: responsiveFontSize(3),
  },
});

export default CheckBox;
