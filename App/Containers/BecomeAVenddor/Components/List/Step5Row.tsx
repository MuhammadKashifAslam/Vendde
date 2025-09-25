import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FONT_SIZE} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';

const Step5Row = ({item, strikeThrough}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text} numberOfLines={2}>
        {item.leftText}
      </Text>
      <Text
        style={[
          styles.text,
          styles.rightText,
          strikeThrough && styles.strikeThrough,
        ]}
        numberOfLines={1}>
        {item.rightText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: '5%',
  },
  text: {
    fontSize: FONT_SIZE.small,
    flex: 1,
    color: Colors.white,
    fontFamily: Fonts.light,
  },

  rightText: {
    color: Colors.golden,
    textAlign: 'right',
    width: '25%',
    flex: 0,
  },
  strikeThrough: {
    textDecorationLine: 'line-through',
  },
});

export default Step5Row;
