import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Fonts, Colors} from '../../Themes';
import Separator from '../Separator/Separator';

export interface Props {
  item: any;
  left: any;
  middle: any;
  type: any;
  right: any;
}

const Signature: React.FC<Props> = ({item, left, middle, right, type}) => {
  return item.signature ? (
    <View style={styles.MainViewOfSignature}>
      <View style={styles.SubViewOfSignature}>
        <View style={{flex: 1.5}}>
          <Image
            style={[
              {
                width: '80%',
                height: responsiveHeight(8),
                resizeMode: 'stretch',
              },
              item.signature ? {backgroundColor: 'white'} : null,
            ]}
            source={{
              uri: item.signature,
            }}
          />
        </View>
        <View
          style={{flex: 1, justifyContent: 'flex-end', alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {item.Name}
          </Text>
        </View>
        <View
          style={{flex: 1, justifyContent: 'flex-end', alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {item?.DATE ? item.DATE : item.LICENSENO}
          </Text>
        </View>
      </View>
      <Separator />
      <View style={styles.SubViewOfSignature}>
        <View style={{flex: 1.5, alignItems: 'flex-start'}}>
          <Text
            style={[
              styles.TextStyleOfBuyerSig,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {left}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {middle}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {right}
          </Text>
        </View>
      </View>
    </View>
  ) : (
    <View style={styles.MainViewOfSignature}>
      <View style={styles.SubViewOfSignature}>
        <View style={{flex: 1.5}}>
          <Text
            style={[
              styles.TextStyleOfBuyerSign,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {item.CoBuyerSignature}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextStyleOFName,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {item.Name}
          </Text>
        </View>

        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextStyleOfTitle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {item.DATE}
          </Text>
        </View>
      </View>
      <Separator />
      <View style={styles.SubViewOfSignature}>
        <View style={{flex: 1.5}}>
          <Text
            style={[
              styles.TextStyleOfBuyerSig,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {left}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
            ]}>
            {middle}
          </Text>
        </View>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={[
              styles.TextNameStyle,
              type === 'TradePurchase' ? styles.smallFont : null,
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
    marginTop: responsiveHeight(1),
  },
  MainViewOfSignature: {
    // marginTop: responsiveHeight(0),

    flex: 1,
  },
  SubViewOfSignature: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 3,
  },
  TextStyleOfBuyerSig: {
    color: 'white',
    fontFamily: Fonts.light,
  },
  TextNameStyle: {
    color: 'white',
    fontFamily: Fonts.light,
  },
  TextStyleOfBuyerSign: {
    color: 'white',
    fontFamily: Fonts.light,
  },
  TextStyleOFName: {
    color: 'white',
    fontFamily: Fonts.light,
  },
  TextStyleOfTitle: {
    color: 'white',
    fontFamily: Fonts.light,
  },
  smallFont: {fontSize: responsiveFontSize(1.2)},
});
export default Signature;
