import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {FONT_SIZE} from '../../Constants';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

interface Props {
  isTradePurchse?: boolean;
  from?: any;
  title?: any;
  oldjust?: boolean;
}

const ReviewNeededComp: React.FC<Props> = ({
  isTradePurchse,
  from,
  title,
  oldjust,
}) => {
  const garageDataAgreement = useSelector(
    (state: IState) => state?.vehicle?.GetOrderFunnelByGarageAndFunnelType?.data
  );

  const originalPaymentData = useSelector(
    (state: IState) =>
      state?.vehicle?.getOrderFunnelDetailById?.data?.paymentDetail
  );
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const approvedPaymentData = useSelector(
    (state: IState) =>
      state?.vehicle?.getOrderFunnelDetailById?.data?.agreement
        ?.approvalOrderPaymentDetail
  );

  const HeaderRow = ({title}) => {
    return (
      <View style={[styles?.mainHeaderView, !oldjust && styles?.headerStyle]}>
        <Text style={styles.headerRowText}>{title}</Text>
      </View>
    );
  };
  const Row = ({heading, value = 0, newPrice, type = 'price'}) => {
    return (
      <View style={styles.containerSmall}>
        <Text style={styles.heading}>{heading}</Text>
        <Text style={styles.original}>
          {type === 'price' ? '$' + getCommaSeparatedValue(value) : value}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.data, !oldjust && styles?.containerColorChange]}>
        <HeaderRow title={title} />
        {isTradePurchse ? (
          <>
            <Row
              type="string"
              heading={'Deal Type'}
              value={
                oldjust
                  ? originalPaymentData?.paymentType === 1
                    ? 'Finance'
                    : 'Cash'
                  : approvedPaymentData?.paymentType === 1
                  ? 'Finance'
                  : 'Cash'
              }
            />
            <Row
              heading={'Total Payment'}
              value={
                oldjust
                  ? originalPaymentData?.paymentType === 1
                    ? originalPaymentData?.totalPayment
                    : Math.ceil(originalPaymentData?.estimatedFinancePrice)
                  : approvedPaymentData?.paymentType === 1
                  ? approvedPaymentData?.totalPayment
                  : Math.ceil(approvedPaymentData?.estimatedFinancePrice)
              }
            />
            {approvedPaymentData?.paymentType === 1 && (
              <>
                <Row
                  heading={'Per Payment'}
                  value={
                    oldjust
                      ? originalPaymentData?.paymentType === 1
                        ? originalPaymentData?.monthylPrice
                        : 0
                      : originalPaymentData?.paymentType === 1
                      ? approvedPaymentData?.monthylPrice
                      : 0
                  }
                />
                <Row
                  heading={'Cash Down'}
                  value={
                    oldjust
                      ? originalPaymentData?.paymentType === 1
                        ? originalPaymentData?.cashDown
                        : 0
                      : originalPaymentData?.paymentType === 1
                      ? approvedPaymentData?.cashDown
                      : 0
                  }
                />
                <Row heading={'Due on Delivery'} value={0} />
                <Row
                  heading={'Amount Financed'}
                  value={
                    oldjust
                      ? originalPaymentData?.estimatedFinancePrice
                      : approvedPaymentData?.estimatedFinancePrice
                  }
                />
              </>
            )}
            {approvedPaymentData?.paymentType === 2 && (
              <Row
                heading={'Lien Amount'}
                value={
                  oldjust
                    ? originalPaymentData?.lienAmount
                    : approvedPaymentData?.lienAmount
                }
              />
            )}
            <Row
              heading={'Trade-In Allowance'}
              value={
                oldjust
                  ? originalPaymentData?.estimatedTradinInPrice
                  : approvedPaymentData?.estimatedTradinInPrice
              }
            />
          </>
        ) : from === ROUTE.FunnelsBillOfSale ? (
          <Row
            heading={'Price you would receive'}
            value={
              oldjust
                ? garageDataAgreement?.agreement?.sellerEstimatedPrice
                : garageDataAgreement?.agreement?.dealerEstimatedPrice
            }
          />
        ) : (
          <>
            <Row
              heading={'Listing price'}
              value={
                oldjust
                  ? vehicle_Data?.garageValuation?.consignListingPrice
                  : garageDataAgreement?.agreement?.buyerListingPrice
              }
            />
            <Row
              heading={'Price you would receive'}
              value={
                oldjust
                  ? garageDataAgreement?.agreement?.sellerEstimatedPrice
                  : garageDataAgreement?.agreement?.dealerEstimatedPrice
              }
            />
          </>
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(96),
    alignSelf: 'center',
    backgroundColor: Colors?.blackLight,
    marginBottom: responsiveHeight(3),
  },
  mainHeaderView: {
    height: responsiveFontSize(5.5),
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderTopRightRadius: responsiveFontSize(1),
    borderTopLeftRadius: responsiveFontSize(1),
    justifyContent: 'center',
    marginBottom: responsiveHeight(2),
  },

  headerRowText: {
    textTransform: 'none',
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    alignSelf: 'center',
  },
  textContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerSmall: {
    alignItems: 'center',
    paddingTop: '5%',
    flexDirection: 'row',
    alignSelf: 'center',
    width: responsiveWidth(90),
  },
  heading: {
    width: responsiveWidth(40),
    fontSize: FONT_SIZE.medium,
    marginLeft: responsiveWidth(1.5),
    color: Colors.white,
  },

  original: {
    width: responsiveWidth(45),
    textAlign: 'right',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
    marginLeft: responsiveWidth(1),
    color: Colors.white,
  },
  new: {
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    color: Colors.lightOrange,
    width: responsiveWidth(30),
  },
  data: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    width: '98%',
    alignSelf: 'center',
    overFlow: 'hidden',
    paddingBottom: '8%',
    ...BORDERRADIUSNew,
  },
  containerColorChange: {
    backgroundColor: 'rgba(159,120,244,0.25)',
  },
  headerStyle: {
    backgroundColor: 'rgba(159,120,244,0.4)',
  },
});

export default ReviewNeededComp;
