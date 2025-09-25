import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AggrementCardHeader, CheckBox} from '..';
import {dateFormat, FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  dateOfAgreement: any;
  expectedDateOfDelivery: any;
  noHeader?: any;
  orderDetail?: any;
}

const DealComponent: React.FC<Props> = ({
  dateOfAgreement,
  expectedDateOfDelivery,
  noHeader,
  orderDetail,
}) => {
  const AgreementText = (title: any, value: any) => {
    return (
      <View style={[styles?.checkboxView, styles?.aggrementView]}>
        <Text style={styles?.textStyle}>{title}</Text>
        <Text style={styles?.textStyle}>{value}</Text>
      </View>
    );
  };

  return (
    <View style={styles?.mainView}>
      {noHeader ? null : (
        <AggrementCardHeader
          newDesign
          headerStyle={styles?.headerStyle}
          titleStyle={styles.titleStyle}
        />
      )}

      <View style={styles?.checkboxView}>
        <CheckBox
          title={'NEW'}
          checkboxStyle={styles?.checkboxStyle}
          isBold
          labelStyle={[styles.labelStyle, styles?.disableText]}
          boxdesign={'new'}
          onPress={() => {}}
        />
        <CheckBox
          notGradient={true}
          checked={true}
          title={'Pre-owned'}
          isBold
          labelStyle={styles.labelStyle}
          boxdesign={'new'}
          onPress={() => {}}
          checkboxStyle={{
            borderWidth: responsiveFontSize(0),
          }}
        />
      </View>
      {AgreementText('Deal #', orderDetail?.dealId || 'N/A')}
      {AgreementText(
        'Date of agreement',
        orderDetail?.agreementDate
          ? dateFormat(orderDetail?.agreementDate)
          : dateOfAgreement
      )}
      <View style={styles?.expectedDateView}>
        {AgreementText(
          'Expected delivery Date',
          orderDetail?.deliveryDate
            ? dateFormat(orderDetail?.deliveryDate)
            : expectedDateOfDelivery
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    width: responsiveWidth(94),
    alignSelf: 'center',
    borderRadius: responsiveFontSize(0.4),
  },
  checkBox: {
    justifyContent: 'flex-start',
    flex: 0,
  },
  labelStyle: {
    width: '85%',
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    textAlign: 'left',
    marginTop: responsiveHeight(1),
  },
  checkboxView: {
    flexDirection: 'row',
    width: responsiveWidth(89),
    alignSelf: 'center',
  },
  checkboxStyle: {
    opacity: 0.2,
  },
  preOwnedStyle: {
    marginLeft: -responsiveWidth(8),
  },
  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    marginTop: responsiveHeight(1.5),
    fontSize: FONT_SIZE.medium,
    textTransform: 'none',
  },
  aggrementView: {
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  headerStyle: {backgroundColor: Colors?.transparent},
  titleStyle: {},
  expectedDateView: {
    marginBottom: responsiveHeight(5),
  },
  disableText: {color: 'rgba(255,255,255,0.4)'},
});

export default DealComponent;
