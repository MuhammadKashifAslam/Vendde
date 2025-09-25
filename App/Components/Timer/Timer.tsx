import React from 'react';
import {StyleProp, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';

import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';

import SimpleTimer from './SimpleTimer';
import VerticalTimer from './VerticalTimer';

export interface Props {
  Minutes?: any;
  onEndReach?(): void;
  type?: 'vertical';
  style?: StyleProp<ViewStyle>;
  digitStyle?: StyleProp<TextStyle>;
  textStyle?: StyleProp<TextStyle>;
  time?: string;
}

const Timer: React.FC<Props> = ({type, ...restProps}) => {
  return (
    <View style={styles.container}>
      {type === 'vertical' ? (
        <VerticalTimer {...restProps} />
      ) : (
        <SimpleTimer {...restProps} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    paddingTop: responsiveHeight(2),
  },
  timerText: {
    color: Colors.white,
    fontSize: FONT_SIZE.x1Large,
  },
});

export default Timer;
