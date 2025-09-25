import React, {useRef} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {FONT_SIZE, SIZE} from '../../Constants';
import {YesWhite} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, DISABLED} from '../../Themes/Helpers';
import Loader from '../Loader/Loader';

interface Props {
  type?: 'Purple';
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  onPress?(): void;
  disabled?: any;
  loading?: boolean;
  isTickShow?: boolean;
  notSelectedPrimary?: boolean;
  color?: [];
}

const GradientButton: React.FC<Props> = ({
  title,
  style,
  titleStyle,
  disabled,
  loading,
  onPress,
  isTickShow,
  notSelectedPrimary,
  color,
  children,
  showAlert,
}) => {
  const colors = useRef(Colors.primaryGradient).current;

  const getStyle = () => {
    let newStyle = {};

    if (children) {
      let dummyStyle = {};
      if (Array.isArray(style)) {
        dummyStyle = StyleSheet.flatten(style);
      } else {
        dummyStyle = style;
      }

      newStyle.flexDirection = dummyStyle?.flexDirection;
      newStyle.alignItems = dummyStyle?.alignItems;
      newStyle.justifyContent = dummyStyle?.justifyContent;
    }

    return newStyle;
  };

  return notSelectedPrimary ? (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.title, titleStyle]}>{title}</Text>
    </TouchableOpacity>
  ) : (
    <LinearGradient
      style={[styles.container, disabled && DISABLED, style]}
      colors={loading ? Colors.transparentGradient : color ? color : colors}
      start={{x: 0.01, y: 0.5}}
      end={{x: 1, y: 0.5}}>
      <TouchableOpacity
        disabled={disabled || loading}
        style={[styles.button, getStyle()]}
        onPress={onPress}>
        {loading ? (
          <Loader loading={true} />
        ) : children ? (
          children
        ) : isTickShow ? (
          <YesWhite />
        ) : (
          <Text style={[styles.title, titleStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    height: SIZE.medium,
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    width: '100%',
  },
  title: {
    color: 'white',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    paddingHorizontal: '7%',
    alignSelf: 'center',
    textTransform: 'capitalize',
  },
  tickImage: {
    tintColor: 'white',
  },
});

export default GradientButton;
