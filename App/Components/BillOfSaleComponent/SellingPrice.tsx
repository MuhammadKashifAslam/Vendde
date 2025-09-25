import React, {useEffect, useState} from 'react';

import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {AggrementCardHeader, Separator} from '../../Components';

import {FONT_SIZE} from '../../Constants';

import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  sellerPrice?: any;
  lienAmount?: any;
  lienAmountMember?: any;
  balanced?: any;
  from?: any;
  garageDataAgreement?: any;
}

const SellingPrice: React.FC<Props> = ({
  sellerPrice,
  lienAmount,
  lienAmountMember,
  balanced,
  from,
  garageDataAgreement,
}) => {
  const [lienAmountMemberPaid, setlienAmountMemberPaid]: any = useState();

  useEffect(() => {
    let value = parseInt(lienAmountMember?.replace(/,/g, ''));
    if (Math.sign(value) === -1) {
      setlienAmountMemberPaid(getCommaSeparatedValue(value * -1));
    }
  }, [lienAmountMember]);

  const SellingPrice = (title, value, description) => {
    return (
      <>
        <View style={[styles?.checkboxView, styles?.aggrementView]}>
          <Text style={styles?.textStyle}>{title}</Text>
          <Text style={[styles?.textStyle, styles?.valueStyle]}>
            {value ? value : 0}
          </Text>
        </View>
        <Text style={styles?.descriptionStyle}>{description}</Text>
      </>
    );
  };

  return (
    <View style={styles.mainView}>
      <AggrementCardHeader
        title={from === 'Trade' ? 'Trade' : 'Selling Price'}
        headerStyle={styles?.headerStyle}
        titleStyle={styles.titleStyle}
      />

      <View style={styles?.sellingPriceView}>
        {SellingPrice(
          `Total ${from === 'Trade' ? 'Trade' : 'Selling'} Price`,
          `$ ${sellerPrice}`,
          'Assigned value of your vehicle.'
        )}

        {SellingPrice(
          'Total Lien Amount Remaining',
          ` $ ${lienAmount ? lienAmount : 0}`,
          'Balance payable to the Lienholder of your vehicle as of today’s date.'
        )}

        {SellingPrice(
          'Lien Balance to be paid by member',
          ` $ ${lienAmountMemberPaid ? lienAmountMemberPaid : 0}`,
          from === 'Trade'
            ? `Amount due upon sale of your vehicle as of today’s date.`
            : //'Amount due upon sale of asset.'
              'Amount due upon sale of your vehicle as of today’s date.'
        )}
        <Separator style={styles.seperator} />
        {SellingPrice(
          'Balance',
          `$ ${balanced ? balanced : 0}`,
          // from === 'Trade'
          //   ? ''
          //   ://told by sarfaraz
          'Remaining amount due to Seller/(to Vendde) as of today’s date.'
        )}
      </View>
    </View>
  );
};

// styles

const styles = StyleSheet.create({
  mainView: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    flex: 1,
    marginBottom: responsiveHeight(2),
    marginTop: responsiveHeight(1),
    ...BORDERRADIUSNew,
  },

  headerStyle: {
    flex: 0,
  },

  titleStyle: {},

  aggrementView: {
    justifyContent: 'space-between',

    width: '90%',

    alignSelf: 'center',
  },

  checkboxView: {
    flexDirection: 'row',

    marginTop: responsiveHeight(4),
  },

  seperator: {
    marginTop: '10%',
    width: '90%',

    alignSelf: 'center',
    backgroundColor: Colors?.searchBarPlaceholder,
  },

  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(1.5),
    fontSize: FONT_SIZE.medium,
    textTransform: 'none',
    width: responsiveWidth(60),
  },

  descriptionStyle: {
    fontSize: FONT_SIZE.small,
    color: Colors?.InfoStyleNew,
    width: responsiveWidth(60),
    marginLeft: responsiveWidth(8),
    marginTop: responsiveHeight(1),
  },

  sellingPriceView: {
    marginBottom: responsiveHeight(7),
  },

  valueStyle: {
    width: responsiveWidth(30),
    textAlign: 'center',
    paddingLeft: responsiveWidth(3),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },
});

export default SellingPrice;
