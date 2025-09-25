import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
export interface Props {
  left: any;
  right: any;
  dolar: any;
  type: any;
  total: any;
  percentage: any;
  Month: any;
}

const AssestDescription: React.FC<Props> = ({
  left,
  right,
  dolar,
  type,
  total,
  percentage,
  Month,
}) => {
  return dolar === true || percentage || Month ? (
    <View
      style={
        type === 'TradePurchase'
          ? styles.ViewOfAssesDescrpTrade
          : styles.ViewOfAssesDescrp
      }>
      <View style={styles.textViewWrapper}>
        <View style={total ? {flex: 1.5} : {flex: 1.5}}>
          <Text
            style={[
              styles.lightText,
              type === 'TradePurchase'
                ? total
                  ? {fontSize: responsiveFontSize(1.5)}
                  : {fontSize: responsiveFontSize(1.2)}
                : null,
            ]}>
            {left}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'flex-end'}}>
          <Text
            style={[
              styles.lightText,
              type === 'TradePurchase'
                ? total
                  ? {fontSize: responsiveFontSize(1.5)}
                  : {fontSize: responsiveFontSize(1.2)}
                : null,
            ]}>
            {percentage ? '%' : Month ? 'M' : '$'}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'flex-end'}}>
          <Text
            style={[
              styles.lightText,
              type === 'TradePurchase'
                ? total
                  ? {fontSize: responsiveFontSize(1.5)}
                  : {fontSize: responsiveFontSize(1.2)}
                : null,
            ]}>
            {right}
          </Text>
        </View>
      </View>
    </View>
  ) : (
    <View
      style={
        type === 'TradePurchase'
          ? styles.ViewOfAssesDescrpTrade
          : styles.ViewOfAssesDescrp
      }>
      <View style={styles.textViewWrapper}>
        <View style={{alignItems: 'flex-start', flex: 1}}>
          <Text
            style={[
              styles.lightText,
              type === 'TradePurchase'
                ? total
                  ? {fontSize: responsiveFontSize(1.5)}
                  : {fontSize: responsiveFontSize(1.2)}
                : null,
            ]}>
            {left}
          </Text>
        </View>
        <View style={{alignItems: 'flex-end', flex: 1}}>
          <Text
            style={[
              styles.lightText,
              type === 'TradePurchase'
                ? total
                  ? {fontSize: responsiveFontSize(1.5)}
                  : {fontSize: responsiveFontSize(1.2)}
                : null,
            ]}>
            {right}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.skeletonBackground,
  },
  textViewWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  ViewOfAssesDescrp: {
    marginTop: responsiveHeight(1),
  },
  ViewOfAssesDescrpTrade: {
    marginTop: responsiveHeight(1),
  },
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
});
export default AssestDescription;
