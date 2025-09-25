import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {CARDBORDERRADIUS} from '../../Themes/Helpers';
export interface Props {
  item?: any;
  onPress?(item): void;
  type?: any;
  from?: any;
}

const MCQSCircle: React.FC<Props> = ({item, type, onPress, from}) => {
  const onColorPress = () => {
    onPress(item);
  };
  return (
    <TouchableOpacity
      disabled={from === 'pipeLine' ? true : false}
      onPress={onColorPress}
      style={[
        styles.itemContainer,
        {borderColor: item?.checked ? Colors.primaryButton : 'rgb(31,30,35)'},
      ]}>
      <Text style={styles.title}> {item?.value}</Text>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: 'rgb(31,30,35)',
    borderWidth: responsiveWidth(0.5),
    margin: responsiveWidth(0.8),
    borderColor: 'rgb(31,30,35)',
    width: responsiveFontSize(8),
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveFontSize(8),
    ...CARDBORDERRADIUS,
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
});

export default MCQSCircle;
