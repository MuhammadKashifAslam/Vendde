import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AggrementCardHeader} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  orderRequiredDetail?: any;
  sellerAddress?: any;
  from?: any;
  name?: any;
}

const BuyerSellerDetails: React.FC<Props> = ({
  orderRequiredDetail,
  sellerAddress,
  from,
  name,
}) => {
  const BuyerSellerDetails = (title: any, secondTitle: any) => {
    return (
      <View style={[styles?.checkboxView, styles?.aggrementView]}>
        <View style={styles?.textView}>
          {title !== ' ' && (
            <View style={styles?.firstTextView}>
              <Text style={styles?.textStyle}>{title}</Text>
              <Text style={[styles?.detailStyle, styles?.textView]}>
                {title === 'Buyer'
                  ? name
                    ? name
                    : orderRequiredDetail?.data?.buyer
                    ? orderRequiredDetail?.data?.buyer?.firstName +
                      ' ' +
                      orderRequiredDetail?.data?.buyer?.lastName
                    : 'Vendde Inc.'
                  : 'Vendde Inc.'}
              </Text>
              <Text style={[styles?.detailStyle, styles?.textView]}>
                {title === 'Buyer'
                  ? orderRequiredDetail?.street
                    ? orderRequiredDetail?.street
                    : orderRequiredDetail?.data?.buyer?.userAddress
                    ? orderRequiredDetail?.data?.buyer?.userAddress?.city +
                      ',' +
                      orderRequiredDetail?.data?.buyer?.userAddress?.street
                    : '8 Clarence Street'
                  : '8 Clarence Street'}
              </Text>
              <Text style={[styles?.detailStyle, styles?.textView]}>
                {title === 'Buyer'
                  ? orderRequiredDetail?.province
                    ? orderRequiredDetail?.city +
                      ', ' +
                      orderRequiredDetail?.province
                    : // (orderRequiredDetail?.provinceAbrivation
                    //   ? orderRequiredDetail?.provinceAbrivation
                    //   : '')
                    orderRequiredDetail?.data?.buyer?.userAddress
                    ? orderRequiredDetail?.data?.buyer?.userAddress?.province
                    : // ',' +
                      // orderRequiredDetail?.data?.buyer?.userAddress
                      //   ?.provinceAbrivation || ' '
                      'Kingston, Ontario'
                  : 'Kingston, Ontario'}
              </Text>
              <Text style={[styles?.detailStyle, styles?.textView]}>
                {title === 'Buyer'
                  ? orderRequiredDetail?.postalCode
                    ? orderRequiredDetail?.postalCode + ', ' + 'Canada'
                    : orderRequiredDetail?.data?.buyer?.userAddress
                    ? orderRequiredDetail?.data?.buyer?.userAddress
                        ?.postalCode +
                      ', ' +
                      'Canada'
                    : 'K7L 5H8' + ', ' + 'Canada'
                  : 'K7L 5H8' + ', ' + 'Canada'}
              </Text>

              {/* {from !== 'Trade' && (
                <>
                  <Text style={[styles?.detailStyle, styles?.textView]}>
                    OMVIC # 5727060
                  </Text>
                  <Text style={[styles?.detailStyle, styles?.GSTtext]}>
                    GST/HST # 76526 7265
                  </Text>
                </>
              )} */}
            </View>
          )}
        </View>

        {secondTitle !== ' ' && secondTitle === 'Seller' ? (
          <View style={styles?.sellerView}>
            <Text style={styles?.textStyle}>{secondTitle}</Text>
            <Text style={styles?.detailStyle}>
              {sellerAddress?.name ? sellerAddress?.name : 'VENDDE Inc.'}
            </Text>
            <Text style={styles?.detailStyle}>
              {sellerAddress?.street
                ? sellerAddress?.street
                : sellerAddress?.Address
                ? sellerAddress?.Address
                : '8 Clarence St.'}
            </Text>
            <Text style={styles?.detailStyle}>
              {sellerAddress?.province
                ? sellerAddress?.province
                : sellerAddress?.detail
                ? sellerAddress?.detail
                : 'Kingston, Ontario'}
            </Text>
            <Text style={styles?.detailStyle}>
              {sellerAddress?.postalCode
                ? sellerAddress?.postalCode + ', Canada'
                : sellerAddress?.Loc
                ? sellerAddress?.Loc + ', ' + 'Canada'
                : 'K7L5H8' + ',' + 'Canada'}
            </Text>
            {/* {from === 'Trade' && (
            commented, trevor suggestion MM-8020
              <>
                <Text style={[styles?.detailStyle]}>OMVIC # 5727060</Text>
                <Text style={[styles?.GSTtext]}>GST/HST # 76526 7265</Text>
              </>
            )} */}
          </View>
        ) : from === 'Trade' ? null : (
          <View style={styles?.coSeller}>
            <Text style={styles?.textStyle}>{secondTitle}</Text>
            <Text style={styles?.detailStyle}>N/A</Text>
            <Text style={styles?.detailStyle}>N/A</Text>
            <Text style={styles?.detailStyle}>N/A</Text>
            <Text style={styles?.detailStyle}>N/A</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles?.mainView}>
      <AggrementCardHeader
        secondTitle={'Seller'}
        titleLength={'2'}
        title={'Buyer(s)'}
        headerStyle={styles?.headerStyle}
        titleStyle={styles.titleStyle}
        secondTitleStyle={styles?.secondTitleStyle}
      />
      {BuyerSellerDetails('Buyer', 'Seller')}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginTop: responsiveHeight(1),
    ...BORDERRADIUSNew,
    marginBottom: responsiveHeight(2),
  },
  headerStyle: {
    alignItems: 'flex-start',
  },
  titleStyle: {
    marginHorizontal: responsiveWidth(5),
    flex: 1,
  },
  checkboxView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(3),
  },
  aggrementView: {
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
  },
  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(3),
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
    bottom: responsiveHeight(1),
    marginLeft: responsiveWidth(3),
  },
  detailStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.regular,
    marginLeft: responsiveWidth(3),
    textAlign: 'left',
    lineHeight: responsiveHeight(2.5),
    width: responsiveWidth(32),
    textTransform: 'capitalize',
  },
  textView: {
    width: '60%',
  },
  GSTtext: {
    color: Colors?.halfWhite,
    fontSize: FONT_SIZE.small,
    marginLeft: responsiveWidth(3),
    textAlign: 'left',
    width: responsiveWidth(32),
  },
  sellerView: {
    width: responsiveWidth(35),
  },
  coSeller: {
    marginLeft: 0,
    flex: 1,
    marginBottom: responsiveHeight(7),
  },
  firstTextView: {
    marginBottom: responsiveHeight(6),
  },
  secondTitleStyle: {
    textAlign: 'center',
  },
});

export default BuyerSellerDetails;
