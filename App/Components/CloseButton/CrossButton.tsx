import React from 'react';
import {StyleProp, StyleSheet, TouchableOpacity, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';
import {Close} from '../../Images/SVGIcons/SvgIcons';

export interface Props {
  onPress?(): void;
  style?: StyleProp<ViewStyle>;
  size?: number;
  color?: string;
  iconWrapper?: StyleProp<ViewStyle>;
  title?: any;
}

const IconButton: React.FC<Props> = ({
  onPress,
  style,
  size,
  color,
  iconWrapper,
  title,
}) => {
  return (
    <TouchableOpacity style={[styles.closeButton, style]} onPress={onPress}>
      <TouchableOpacity
        // style={[styles.iconWrapper, iconWrapper]}
        onPress={onPress}>
        <Close
          fill={color ? color : Colors.white}
          height={responsiveHeight(4.5)}
          width={responsiveHeight(4.5)}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    alignItems: 'center',
    padding: responsiveFontSize(1),
  },

  iconWrapper: {
    borderColor: Colors?.dimWhite,
    borderWidth: responsiveFontSize(0.15),
    padding: responsiveFontSize(1.3),
    borderRadius: responsiveFontSize(8) / 2,
    backgroundColor: Colors?.transparent,
  },
});

export default IconButton;
