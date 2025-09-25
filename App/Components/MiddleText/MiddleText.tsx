import React from 'react';
import {StyleProp, StyleSheet, Text, TextStyle} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  text: string;
  isBold?: boolean;
  size?: number;
  left?: boolean;
  right?: boolean;
  textTransform?: 'uppercase' | 'lowercase' | 'capitalize' | 'none';
  style?: StyleProp<TextStyle>;
  type?: 'screenTitle' | 'simple';
}

const MiddleText: React.FC<Props> = ({
  text,
  isBold,
  size,
  left,
  right,
  textTransform,
  style,
  type,
}) => {
  return (
    <Text
      style={[
        styles.container,
        size && {fontSize: responsiveFontSize(size)},
        isBold && styles.boldText,
        left && styles.alignLeft,
        right && styles.alignright,
        textTransform && {textTransform: textTransform},
        type === 'screenTitle' && styles.screenTitle,
        style && style,
      ]}>
      {text}
    </Text>
  );
};

MiddleText.defaultProps = {
  textTransform: 'capitalize',
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    textAlign: 'center',
    color: Colors.white,
    marginVertical: '5%',
    fontFamily: Fonts.regular,
  },
  screenTitle: {
    backgroundColor: Colors.optionsView,
    marginVertical: 0,
    paddingVertical: '3%',
  },
  alignLeft: {textAlign: 'left'},
  alignright: {textAlign: 'right'},
  boldText: {fontFamily: Fonts.bold},
});

const MemodFuncComponent = React.memo(MiddleText);
export default MemodFuncComponent;
