import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';

import {Colors, Fonts} from '../../Themes';

export interface Props {
  title: string;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}

const Heading: React.FC<Props> = ({title, style, titleStyle}) => {
  return (
    <LinearGradient
      style={[styles.container, style]}
      colors={Colors.primaryGradient}
      start={{x: 0.01, y: 1}}
      end={{x: 1, y: 0.5}}>
      <Text style={[styles.text, titleStyle]}>{title}</Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',

    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: responsiveHeight(6),
    paddingHorizontal: '10%',
    height: responsiveHeight(12),
  },
  text: {
    color: Colors.darkText,
    fontSize: FONT_SIZE.x4Large,
    fontFamily: Fonts.bold,
    letterSpacing: responsiveWidth(0.2),
    textTransform: 'capitalize',
    textAlign: 'center',
  },
});

export default Heading;
