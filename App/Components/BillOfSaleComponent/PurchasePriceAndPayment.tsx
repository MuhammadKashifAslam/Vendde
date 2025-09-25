import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {AggrementCardHeader, Separator} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import Loader from '../Loader/Loader';
export interface Props {
  vehiclePrice?: any;
  totalVehiclePrice?: any;
  costOfFinancing?: any;
  payment?: any;

  orderDetail?: any;
}

const PurchasePriceAndPayment: React.FC<Props> = ({
  vehiclePrice,
  totalVehiclePrice,
  costOfFinancing,
  payment,

  orderDetail,
}) => {
  const orderRequiredDetail = useSelector(
    (state: IState) => state?.funnel?.orderRequiredDetail
  );
  const getProtectionPlanForBOS = useSelector(
    (state: IState) => state?.plans?.getProtectionPlanForBOS
  );
  const damageDeclarationToBeFixed = useSelector(
    (state: IState) => state.vehicle.damageDeclarationToBeFixed
  );
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );

  const [purchasePrice, setpurchasePrice] = useState([
    // {
    //   text: 'CarFax Verified',
    //   value: '$0',
    //   name: 'CARFAX VERIFIED',
    // },
    // {
    //   text: 'VEHICLE RECONDITIONING',
    //   value: '$0',
    //   name: 'VEHICLE RECONDITIONING',
    // },
    // {
    //   text: 'Fuel Expense',
    //   value: '$0',
    //   name: 'FUEL EXPENSE',
    // },
    // {
    //   text: 'OMVic Fee',
    //   value: '$0',
    //   name: 'OMVIC FEE',
    // },
    // {
    //   text: 'Administration Fee',
    //   value: '$0',
    //   name: 'ADMINISTRATION FEE',
    // },
    // {
    //   text: 'Personal Property Security Act Fee',
    //   value: '$0',
    //   name: 'Personal Property Security Act Fee',
    // },
    // //                        "name": "VEHICLE DELIVERY FEE",
    // {
    //   text: 'VEHICLE DELIVERY FEE',
    //   value: '$0',
    //   name: 'VEHICLE DELIVERY FEE',
    // },
    // {
    //   text: 'Lien Check (Trade In)',
    //   value: '$0',
    //   name: 'lienAmount',
    // },
    // {
    //   text: 'Trade In Allowance',
    //   value: '$12,998.00',
    //   name: 'estimatedTradinInPrice',
    // },
    // {
    //   text: 'Taxes ',
    //   value: '$0',
    //   name: 'provinceBasedTaxAmount',
    // },
    // {
    //   text: 'Cash Down',
    //   value: '$0',
    //   name: 'cashDown',
    // },
    // {
    //   text: 'Service Fee Not Payable By Cash Customers',
    //   value: '$0.00',
    // },
  ]);

  const [financeTerm, setFinanceTerm] = useState([
    {
      text: 'Finance Company',
      value: 'TBD',
    },
    {
      text: 'First Payment Date',
      value: 'TBD',
    },
    {
      text: 'Annual Percentage Rate',
      value: '6.99%',
      name: 'apr',
    },
    {
      text: '# of Payments',
      value: '10',
      name: 'lengthOfLoan',
    },
    {
      text: 'Cost of Financing',
      value: '$0',
      name: 'financeCharge',
    },
    {
      text: 'Total Payment',
      value: '$25,657.61',
      name: 'totalPayment',
    },
  ]);
  useEffect(() => {
    let VehiclePrice_ChosenExtras = [
      {
        text: 'Vehicle Price & Chosen Extras',
        value: `${
          Math.round(orderDetail?.subTotal - orderDetail?.essentials) || 0
        }`,
        name: 'totalPrice',
        sku: 'VNDE-TP',
      },
    ];
    let purchasePrice = [
      {
        text: 'Lien Check (Trade In)',
        value: `${orderDetail?.lienAmount || 0}`,
        name: 'lienAmount',
        sku: 'VNDE-LA',
      },
      {
        text: 'Trade In Allowance',
        value: orderDetail?.estimatedTradinInPrice || 0,
        name: 'estimatedTradinInPrice',
        sku: 'VNDE-ETIP',
      },
      {
        text: 'Taxes ',
        value: `${orderDetail?.provinceBasedTaxAmount || 0}`,
        name: 'provinceBasedTaxAmount',
        sku: 'VNDE-PBTA',
      },
      {
        text: 'Cash Down',
        value: `${orderDetail?.cashDown || 0}`,
        name: 'cashDown',
        sku: 'VNDE-CD',
      },
      {
        text: 'Service Fee Not Payable By Cash Customers',
        value: '$0',
        name: 'Service Fee Not Payable By Cash Customers',
        sku: 'VNDE-SFNPBCC',
      },
    ];
    let filteredList = getFees(getProtectionPlanForBOS?.fees || []);

    filteredList = [
      ...VehiclePrice_ChosenExtras,
      ...filteredList,
      ...purchasePrice,
    ];

    if (orderDetail && getProtectionPlanForBOS?.fees) {
      filteredList =
        orderDetail?.paymentType !== 1
          ? myVehicleForTrade?.data
            ? filteredList.filter((item, index) => {
                return !['VNDE-CD', 'VNDE-PPSA', 'VNDE-ADMIN'].includes(
                  item.sku
                );
              })
            : filteredList.filter((item, index) => {
                return ![
                  'VNDE-CD',
                  'VNDE-PPSA',
                  'VNDE-ADMIN',
                  'VNDE-ETIP',
                  'VNDE-LA',
                ].includes(item.sku);
              })
          : myVehicleForTrade?.data
          ? filteredList
          : filteredList.filter((item, index) => {
              return !['VNDE-ETIP', 'VNDE-LA', ''].includes(item.sku);
            });

      Object.keys(orderDetail).map(function (keyName, keyIndex) {
        filteredList?.map((item, index) => {
          if (item.name === keyName) {
            if (orderDetail[keyName] === 0 || orderDetail[keyName] === null) {
              item.value = `$0`;
            } else {
              item.value = `$${getCommaSeparatedValue(
                orderDetail[keyName],
                false
              )}`;
            }
            if (item.name === 'totalPrice') {
              item.value = `$${getCommaSeparatedValue(
                Math.round(orderDetail?.subTotal - orderDetail?.essentials) ||
                  0,
                false
              )}`;
            }
          }
          return item;
        });
      });

      // getProtectionPlanForBOS?.fees.forEach((itemx, index) => {
      //   Object.keys(itemx).map(function (keyName, keyIndex) {
      //     filteredList?.map((item, index) => {
      //       if (item.name === itemx?.name) {
      //         if (itemx?.price === 0) {
      //           item.value = `$0`;
      //         } else {
      //           item.value = `$${getCommaSeparatedValue(
      //             itemx?.price,
      //             false
      //           )}`;
      //         }
      //       }
      //       return item;
      //     });
      //   });
      // });
      Object.keys(orderDetail).map(function (keyName, keyIndex) {
        financeTerm?.map((item, index) => {
          if (item.name === keyName) {
            item.value = `$${getCommaSeparatedValue(
              orderDetail[keyName],
              false
            )}`;

            if (item?.name === 'apr') {
              item.value = `${orderDetail[keyName]} %`;
            }
            if (item?.name === 'lengthOfLoan') {
              item.value = orderDetail[keyName];
            }
          }
          return item;
        });
      });
    } else {
      let item = Math.round(orderDetail?.subTotal - orderDetail?.essentials);
      if (filteredList[0]?.value) {
        filteredList[0].value = `$${(getCommaSeparatedValue(item), false)}`;
      }
    }

    // purchasePrice[0].value = `$${getCommaSeparatedValue(
    //   totalVehiclePrice +
    //     damageDeclarationToBeFixed?.totalPrice +
    //     getProtectionPlanForBOS?.totalPrice
    // )}`;
    // financeTerm[4].value = costOfFinancing;

    setpurchasePrice([...filteredList]);
  }, [
    totalVehiclePrice,
    damageDeclarationToBeFixed,
    getProtectionPlanForBOS,
    orderDetail,
    orderRequiredDetail,
  ]);

  const getFees = (fees) => {
    let data = {};
    const newArr = fees?.map((item, index) => {
      data = {
        text: '',
        value: '',
        name: '',
        sku: '',
      };

      data.text = item.text || item.name;

      data.value = `$${getCommaSeparatedValue(item?.price, false)}`;
      data.name = item.name;
      data.sku = item.sku;
      return data;
    });
    return newArr;
  };

  const financeTermFunction = () => {
    return (
      <View style={styles.financeListWrapper}>
        {financeTerm?.map((item, index) => (
          <View style={[styles?.finaceTermListView, styles?.aggrementView]}>
            <Text style={[styles?.textStyle, styles.financeTextStyle]}>
              {item?.text}
            </Text>
            <Text style={styles?.financeValueStyle}>{item?.value}</Text>
          </View>
        ))}
      </View>
    );
  };
  const getPurchasePriceAndPayment = () => {
    return purchasePrice?.map((item, index) => (
      <View style={[styles?.checkboxView, styles?.aggrementView]}>
        <Text
          style={[
            styles?.textStyle,
            item?.text === 'Cash Down' ||
            item?.text === 'Personal Property Security Act Fee'
              ? styles?.adjustMiddleText
              : null,
            item?.text === 'PPSA' ? styles.ppsaStyles : null,
          ]}>
          {item?.text}
        </Text>
        <Text
          style={[
            styles?.valueStyle,
            item?.text === 'Cash Down' ||
            item?.text === 'Personal Property Security Act Fee'
              ? styles?.adjustMiddleText
              : null,
          ]}>
          {item?.value}
        </Text>
      </View>
    ));
  };

  const resultAmount = (title, value) => {
    return (
      <View style={styles?.resultAmountView}>
        <Text style={styles?.resultAmountTitle}>{title}</Text>
        <Text style={styles?.resultAmountValue}>{value}</Text>
      </View>
    );
  };
  return getProtectionPlanForBOS?.loading ? (
    <Loader loading={true} />
  ) : (
    <View style={styles.mainView}>
      <View style={styles.layer}>
        <View style={styles.layer}>
          <AggrementCardHeader
            title={'PURCHASE PRICE & PAYMENT'}
            headerStyle={styles?.headerStyle}
            titleStyle={styles.titleStyle}
          />

          <View style={styles?.vehiclePriceView}>
            {getPurchasePriceAndPayment()}
          </View>

          {orderDetail?.paymentType === 1 ? (
            <>
              <Separator style={styles.separator} />
              <View style={styles?.amountFinancedView}>
                <Text style={styles?.financedStyle}>Amount Financed</Text>
                <Text style={styles?.financedStyle}>
                  {orderDetail?.estimatedFinancePrice
                    ? `$${getCommaSeparatedValue(
                        orderDetail?.estimatedFinancePrice,
                        false
                      )}`
                    : 0}
                </Text>
              </View>
            </>
          ) : null}
        </View>
        {orderDetail?.paymentType === 1 ? (
          <View style={styles?.viewOfFinanceTerm}>
            {orderDetail?.paymentType === 1 ? (
              <>
                <Text style={styles?.financeTermStyle}>Finance Terms</Text>
                {financeTermFunction()}
              </>
            ) : null}
          </View>
        ) : null}
      </View>
      <View style={styles.paymentAmountView}>
        {orderDetail?.paymentType === 1
          ? resultAmount('Term', `${orderDetail?.lengthOfLoan} Months`)
          : null}
        {orderDetail?.paymentType === 1
          ? resultAmount(
              'Payment Amount',
              `$${getCommaSeparatedValue(orderDetail?.monthylPrice, false)}`
            )
          : resultAmount(
              'Total Amount',
              `$${getCommaSeparatedValue(orderDetail?.totalPayment, false)}`
            )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    marginTop: responsiveHeight(1),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
    overflow: 'hidden',
  },

  layer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  headerStyle: {
    flex: 0,
  },
  titleStyle: {},
  checkboxView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(1.5),
  },
  ppsaStyles: {textTransform: 'none'},
  aggrementView: {
    justifyContent: 'space-between',
    width: '90%',
    alignSelf: 'center',
  },
  textStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    flex: 1,
    textTransform: 'capitalize',
  },
  financeTextStyle: {
    textTransform: 'none',
  },
  valueStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(60),
    textAlign: 'right',
    flex: 0.5,
  },
  adjustMiddleText: {
    marginTop: responsiveHeight(4),
  },
  vehiclePriceView: {
    marginTop: responsiveHeight(6),
    bottom: responsiveHeight(3),
  },
  separator: {
    flex: 1,
    width: responsiveWidth(88),
    backgroundColor: Colors.dimWhite,
    alignSelf: 'center',
    marginTop: responsiveHeight(4),
  },
  amountFinancedView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(88),
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
    marginBottom: responsiveHeight(6),
  },
  financedStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  viewOfFinanceTerm: {
    marginTop: responsiveHeight(4),
  },
  financeTermStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    alignSelf: 'center',
  },
  financeValueStyle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    textAlign: 'right',
    flex: 0.5,
  },
  financeListWrapper: {
    paddingVertical: '5%',
  },
  finaceTermListView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(1.5),
  },
  paymentAmountView: {
    borderRadius: responsiveFontSize(0.3),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  paymentView: {
    paddingVertical: responsiveHeight(2),
    flex: 1,
    borderRightWidth: responsiveFontSize(0.1),
    borderColor: Colors.greyText,
  },
  termView: {
    paddingVertical: responsiveHeight(2),
    flex: 1,
  },

  termValueStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x2Large,
    // marginLeft: responsiveWidth(5),
    alignSelf: 'center',
  },
  termStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    alignSelf: 'center',
  },
  resultAmountView: {
    paddingVertical: responsiveHeight(2),
    flex: 1,
  },

  resultAmountTitle: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.large,
    alignSelf: 'center',
    paddingVertical: responsiveHeight(1),
  },
  resultAmountValue: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x2Large,
    // marginLeft: responsiveWidth(5),
    alignSelf: 'center',
  },
});

export default PurchasePriceAndPayment;
