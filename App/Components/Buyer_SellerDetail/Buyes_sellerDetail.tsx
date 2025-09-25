import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import MiddleText from '../MiddleText/MiddleText';
export interface Props {
  item: any;
  type: any;
}

const Buyer_Seller: React.FC<Props> = ({item, type}) => {
  return (
    <View style={styles.MainViewOfBuySeller}>
      <MiddleText
        left
        isBold
        style={styles.boldText}
        size={type === 'TradePurchase' ? 1.5 : 2}
        text={item.title}
      />
      <View>
        <Text
          style={
            type === 'TradePurchase'
              ? [styles.lightText, {fontSize: responsiveFontSize(1.2)}]
              : styles.lightText
          }>
          {item.id ? item.id : item.name}
        </Text>
        <Text
          style={
            type === 'TradePurchase'
              ? [styles.lightText, {fontSize: responsiveFontSize(1.2)}]
              : styles.lightText
          }>
          {item.id ? item.id : item.Address}
        </Text>
        <Text
          style={
            type === 'TradePurchase'
              ? [styles.lightText, {fontSize: responsiveFontSize(1.2)}]
              : styles.lightText
          }>
          {item.id ? item.id : item.detail}
        </Text>
        <Text
          style={
            type === 'TradePurchase'
              ? [styles.lightText, {fontSize: responsiveFontSize(1.2)}]
              : styles.lightText
          }>
          {item.id ? item.id : item.Loc}
        </Text>
      </View>
      <View style={styles.ViewOFOMVISAndHSC}>
        <Text
          style={[styles.OMVICTextStyle, {fontSize: responsiveFontSize(1.4)}]}>
          {item.id ? item.id : item.OMVIC}
        </Text>
        <Text
          style={[styles.TextStyleOfHST, {fontSize: responsiveFontSize(1.4)}]}>
          {item.id ? item.id : item.HST}
        </Text>
        <Text
          style={[styles.TextStyleOfHST, {fontSize: responsiveFontSize(1.4)}]}>
          {item.HST}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boldText: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.bold,
  },
  lightText: {
    color: Colors.lightText,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.light,
    textAlign: 'justify',
    flex: 1,
  },
  MainViewOfBuySeller: {
    marginTop: responsiveHeight(1),
  },
  ViewOFOMVISAndHSC: {
    flex: 1,
    flexDirection: 'row',
    marginTop: responsiveHeight(1),
  },
  OMVICTextStyle: {
    flex: 1,
    color: Colors?.white,
    fontFamily: Fonts.light,
  },
  TextStyleOfHST: {
    flex: 1,
    color: Colors?.white,
    fontFamily: Fonts.light,
  },
});
export default Buyer_Seller;
