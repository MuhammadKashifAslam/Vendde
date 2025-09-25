import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';

interface Props {
  style?: StyleProp<ViewStyle>;
}

const Separator: React.FC<Props> = ({style}: any) => {
  return <View style={[styles.container, style]} />;
};

const styles = StyleSheet.create({
  container: {
    width: '80%',
    height: responsiveHeight(0.1),
    backgroundColor: Colors.optionsView,
    marginVertical: '2%',
  },
});

export default Separator;
