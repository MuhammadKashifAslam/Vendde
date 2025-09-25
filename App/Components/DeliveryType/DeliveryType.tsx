import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {SettingOptionCard, Heading} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import Separator from '../Separator/Separator';

export interface Props {
  DeliveryPre: any;
  onPressForDeliveryPref: any;
  From: any;
}

const DeliveryType: React.FC<Props> = ({
  DeliveryPre,
  onPressForDeliveryPref,
  From,
}) => {
  const renderItemForDilveryPref = (item, index) => {
    return (
      <SettingOptionCard
        From={From}
        index={index}
        item={item}
        onPress={onPressForDeliveryPref}
        type={'argument'}
      />
    );
  };
  return (
    <View style={styles.mainView}>
      <View style={styles.textView}>
        <Text style={[styles.text, styles.colorChange]}>
          Coordinate transportation
        </Text>
      </View>
      {From === ROUTE.FunnelsBillOfSale ? (
        <Text style={styles.middleText}>
          Upon sale of your vehicle, we’ll schedule pick up based on the time
          given below.{' '}
        </Text>
      ) : From === ROUTE.CONSIGNFUNNEL ? (
        <Text style={styles.middleText}>
          Keep driving your car. We won’t schedule a pick up time until your
          vehicle has been sold, and you’ve been paid.
        </Text>
      ) : (
        <Text style={styles.middleText}>
          Once your new vehicle has been safetied and detailed, we’ll schedule
          delivery of your vehicle based on your selection below. If you’re
          trading in a vehicle as well, we’ll be picking it up at the same time.
        </Text>
      )}

      <View style={styles.list}>
        {DeliveryPre.map(renderItemForDilveryPref)}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  textView: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: responsiveHeight(10),
  },
  seperatorView: {
    marginTop: '15%',
    paddingHorizontal: responsiveWidth(2),
    width: '98%',
    alignSelf: 'center',
  },

  mainView: {
    width: '92%',
    alignSelf: 'center',
  },
  colorChange: {
    color: Colors.white,
    marginLeft: responsiveWidth(2),
  },
  text: {
    color: Colors.primaryButton,
    fontSize: FONT_SIZE.x2Large,
    fontWeight: 'bold',
    marginLeft: responsiveWidth(1),
  },
  middleText: {
    fontSize: FONT_SIZE?.medium,
    lineHeight: responsiveFontSize(2),
    color: Colors.InfoStyleNew,
    marginLeft: responsiveWidth(2),
    paddingVertical: responsiveHeight(1),
    marginTop: responsiveHeight(1.5),
  },
  sepratorColor: {
    backgroundColor: Colors?.white,
  },
  list: {
    flexDirection: 'row',
    width: responsiveWidth(94),
    alignSelf: 'center',
    paddingVertical: responsiveHeight(3),
  },
});

export default DeliveryType;
