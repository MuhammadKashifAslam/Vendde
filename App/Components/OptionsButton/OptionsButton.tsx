import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  onPress(): void;
  title: string;
  selected: boolean;
  style: StyleProp<ViewStyle>;
  textStyle: StyleProp<ViewStyle>;
}

const OptionsButton: React.FC<Props> = ({
  onPress,
  title,
  selected,
  style,
  textStyle,
}) => {
  const onButtonPress = () => {
    onPress(title);
  };
  return (
    <TouchableOpacity
      style={[styles.container, selected ? styles.selected : {}, style]}
      onPress={onButtonPress}>
      <Text style={[styles.text, textStyle]}>
        {selected ? '- ' : '+ '}
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.primaryBgColor,
    margin: '0.5%',
    paddingHorizontal: responsiveWidth(4),
    paddingVertical: responsiveHeight(2),
    ...BORDERRADIUS,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.regular,
  },

  selected: {
    backgroundColor: Colors.primaryButtonDark,
  },
});

export default OptionsButton;
