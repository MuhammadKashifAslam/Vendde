import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

interface Props {
  item?: {
    title?: string;
    color?: string;
    description?: string;
  };
}

const PriceAnalysisItem: React.FC<Props> = ({item}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{item?.title}</Text>
      <View style={[styles.separator, {backgroundColor: item?.color}]} />
      <Text style={[styles.text, styles.textDescription]}>
        {item?.description}
      </Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: '48%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.layer,
    paddingVertical: '5%',
    paddingHorizontal: '1%',
    marginHorizontal: '1%',
    marginVertical: '2%',
    marginTop: 0,
    ...BORDERRADIUSNew,
  },
  separator: {
    width: '65%',
    height: responsiveHeight(0.5),
    marginVertical: '5%',
    ...BORDERRADIUSNew,
  },

  text: {
    color: Colors?.darkText,
    fontFamily: Fonts?.bold,
    fontSize: FONT_SIZE?.large,
  },

  textDescription: {
    fontSize: FONT_SIZE?.medium,
  },
});

export default PriceAnalysisItem;
