import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {MiddleText} from '../../../Components';
import {PAYMENT_FREQUENCY} from '../../../Utilities';
import PriceRange from '../PreQualificationComponents/PriceRange/PriceRange';
import {Colors} from '../../../Themes';
import {IState} from '../../../Models';

const CalculatorPrequalification = () => {
  const getCalculatorValues = useSelector(
    (state: IState) => state?.vehicle?.getCalculatorValues
  );

  ////////////////////////////////////////////
  ////////////////////////////////////////////
  const [retailPrice, setretailPrice] = useState(0);
  const [total, settotal] = useState(0);
  const [titleTaxReg, settitleTaxReg] = useState(0);
  const [tradeIn, settradeIn] = useState(2500);
  const [term, setterm] = useState(72);
  const [products, setproducts] = useState(0);
  const [fee, setfee] = useState(830.69);
  const [cashdown, setcashdown] = useState(5000);
  const [tradePayout, settradePayout] = useState(500);
  const [apr, setapr] = useState(4.99);
  const [paymentFrequency, setpaymentFrequency] = useState(
    PAYMENT_FREQUENCY.biWeekly
  );
  const [monthlyPayment, setmonthlyPayment] = useState(0);
  const [amountFinanced, setamountFinanced] = useState(0);

  ////////////////////////////////////////////
  ////////////////////////////////////////////

  const calculatePerPayment = (af, apr, t, frequency) => {
    let ans = 0;

    if (frequency === PAYMENT_FREQUENCY.monthly) {
      let upperValue = af * (apr / 12);

      let lowerValue = 1 - Math.pow(1 + apr / 12, -t);

      ans = upperValue / lowerValue;
    } else if (frequency === PAYMENT_FREQUENCY.biWeekly) {
      let upperValue = af * (apr / 26);
      let power = -26 * (t / 12);
      let lowerValue = 1 - Math.pow(1 + apr / 12, power);
      ans = upperValue / lowerValue;
    } else if (frequency === PAYMENT_FREQUENCY.weekly) {
      let upperValue = af * (apr / 52);
      let lowerValue = 1 - Math.pow((1 + apr) / 52, -52 * (t / 12));
      ans = upperValue / lowerValue;
    }

    return parseFloat(ans.toFixed(2));
  };

  useEffect(() => {
    if (
      getCalculatorValues &&
      getCalculatorValues.data &&
      getCalculatorValues.data.muvFees
    ) {
      let localFee = getCalculatorValues.data.muvFees;

      let subTotal = retailPrice + products + localFee;
      let tax = (subTotal - 75.69) * 0.13 - tradeIn * 0.13;
      let totalLocal = subTotal + tax;
      let taxTitleRegLocal = localFee + tax;
      let netTrade = tradeIn - tradePayout;
      let netDown = cashdown + netTrade;
      let amountFinancedLocal = totalLocal - netDown;

      amountFinancedLocal = parseFloat(amountFinancedLocal.toFixed(2));
      let perPayment = calculatePerPayment(
        amountFinancedLocal,
        apr / 100,
        term,
        paymentFrequency
      );

      let financeCharge = perPayment * term - amountFinancedLocal;
      financeCharge = parseFloat(financeCharge.toFixed(2));
      let totalPayment = amountFinancedLocal + financeCharge;

      setamountFinanced(amountFinancedLocal);
      setmonthlyPayment(perPayment);
      settotal(totalLocal);
      settitleTaxReg(parseFloat(taxTitleRegLocal.toFixed(2)));
    }
  }, [
    tradeIn,
    products,
    fee,
    cashdown,
    tradePayout,
    term,
    apr,
    paymentFrequency,
    retailPrice,
    getCalculatorValues.data,
  ]);

  return (
    <View style={styles.container}>
      <PriceRange
        disableRange={false}
        style={styles.slider}
        label={'Vehicle price'}
        min={0}
        includeLastValue
        max={999999}
        labelDataType={'Number'}
        labelType={'withoutLabels'}
        size={responsiveFontSize(2)}
        onValueChange={(value1, value2) => {
          setretailPrice(value1);
        }}
      />
      <PriceRange
        disableRange={false}
        style={styles.slider}
        label={'Finance length'}
        max={96}
        includeLastValue
        min={12}
        step={12}
        labelDataType={'Month'}
        labelType={'withoutLabels'}
        size={responsiveFontSize(2)}
        onValueChange={(value1, value2) => {
          setterm(value1);
        }}
      />
      <PriceRange
        disableRange={false}
        includeLastValue
        style={styles.slider}
        label={'Downpayment'}
        max={5000}
        step={500}
        labelDataType={'Number'}
        labelType={'withoutLabels'}
        size={responsiveFontSize(2)}
        onValueChange={(value1, value2) => {
          setcashdown(value1);
        }}
      />
      <MiddleText
        textTransform={'uppercase'}
        size={1.5}
        text={'Your ideal Bi-weekly payment is ...'}
        isBold
        left
      />
      <MiddleText
        style={{color: Colors.lightYellow}}
        textTransform={'uppercase'}
        size={4}
        text={monthlyPayment}
        isBold
        left
      />
      <MiddleText
        style={{lineHeight: 20}}
        textTransform={'capitalize'}
        size={1.5}
        text={
          '*The calculation is based on the informaton you provide and is for illustrative and general information pruposes only. this should not be relied upon as specific financial or the advice'
        }
        isBold
        left
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: '5%',
  },
});

export default CalculatorPrequalification;
