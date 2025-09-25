import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CrossButton} from '..';
import {Fonts, Colors} from '../../Themes';
import {ROW, STAUTSBARHEIGHT} from '../../Themes/Helpers';

import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  price: any;
  type: 'Sell' | 'Add to market';
  translucent: boolean;
  text: any;
  goBack(item: any): void;
}

const ADDToMaketValue: React.FC<Props> = ({
  price,
  type,
  translucent,
  goBack,
  text,
}) => {
  const PRICE = parseFloat(price?.replace(/,/gi, ''));

  return (
    <View
      style={[styles.headercontainer, translucent ? null : styles.statusBar]}>
      <View style={styles.mainViewOfAddValue}>
        <CrossButton color={Colors.dimWhite} onPress={goBack} />
      </View>
      <View style={styles.viewOfTypeAndPrice}>
        <Text style={styles.sellText}>{type}</Text>
        <Text style={styles.pricestyle}>
          {text && text + ' '}
          {PRICE < 0 ? ' -' + '$ ' : ' $ '}
          {PRICE < 0
            ? getCommaSeparatedValue(PRICE * -1)
            : getCommaSeparatedValue(PRICE)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headercontainer: {
    ...ROW,
    padding: responsiveFontSize(1),
    justifyContent: 'space-between',
    backgroundColor: Colors.primaryBorderColor,
  },
  statusBar: {
    ...STAUTSBARHEIGHT,
  },

  pricestyle: {
    fontFamily: Fonts.bold,
    color: Colors.white,
    textTransform: 'uppercase',
  },
  sellText: {
    color: Colors.lightText,
    fontFamily: Fonts.bold,
    paddingHorizontal: 5,
    textTransform: 'uppercase',
  },
  viewOfTypeAndPrice: {
    flexDirection: 'row',
    marginTop: '2%',
  },
  mainViewOfAddValue: {
    marginLeft: -responsiveWidth(4),
    marginTop: '5%',
  },
});
export default ADDToMaketValue;
