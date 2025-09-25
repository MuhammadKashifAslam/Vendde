import React, {useState, useEffect, useRef} from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {
  responsiveWidth,
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {CheckBox, TextInput, PickerCustom} from '../../../Components';
import {
  Flow_Type,
  PRICELIST,
  TAXRATE,
  PAYMENTFREQUENCY,
  EXCEMPTION,
  navigation,
  Standards,
  newDateFormat,
  FONT_SIZE,
  UserRole,
} from '../../../Constants';
import {EditIcon} from '../../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {useDispatch, useSelector} from 'react-redux';
import {VehicleActions} from '../../../Constants/ActionNames';
import {ROUTE} from '../../../Navigation/RouteNames';
import {getCalculatorValues} from '../../../Components/Calculator/CalculatorLogics';
import {IState} from '../../../Models';
import {getCommaSeparatedValue, onNumberChange} from '../../../Utilities';
interface Props {
  paymentDateFunding?: any;
  roleId?: any;
  labelStyle?: any;
  setSubmitData?: any;
  ValueMyVehicle?: any;
  disabled?: any;
  paymentType?: any;
  fullItem?: any;
  approvalList?: any;
}
const StepComponent: React.FC<Props> = ({
  approvalList,
  fullItem,
  paymentType,
  ValueMyVehicle,
  setSubmitData,
  disabled,
  roleId,
  paymentDateFunding,
}) => {
  const fees = useSelector((state: IState) => state?.plans?.fees);
  const price = useSelector((state: IState) => state?.plans?.totalPrice);
  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const products = useSelector((state: IState) => state?.plans?.products);
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember?.userId
  );
  const accessoriesTotalPrice = useSelector(
    (state: IState) => state?.plans?.accessoriesTotalPrice
  );
  const totalFees = useSelector((state: IState) => state?.plans?.totalFees);
  const frequency = useRef(0);
  const dispatch = useDispatch();
  let fullPaymentItem = fullItem?.orderFunnel?.agreement
    ?.approvalOrderPaymentDetail
    ? fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
    : fullItem?.orderFunnel?.paymentDetail;
  const choosenExtrasTotal = useRef(0);
  const protectionPlansTotal = useRef(0);
  const [isTaxDisabled, setIsTaxDisabled] = useState(
    approvalList[4]?.value === 'First Nations' ? false : true
  );
  const [isExemptionCheck, setIsExemptionCheck] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState(new Date());
  const [paymentDate, setPaymentDate] = useState();
  const [choosenExtras, setChoosenExtras] = useState(
    fullPaymentItem?.protectionPlanPrice + fullPaymentItem?.accessoriesPrice
  );
  const [cosmeticRepairs, setCosmeticRepairs] = useState(
    fullPaymentItem?.essentials
  );
  const [paymentDateCash, setPaymentDateCash] = useState();
  const [essentials, setEssentials] = useState(fullPaymentItem?.essentials);
  const [excemptions, setExcemptions] = useState(fullPaymentItem?.taxExemption);
  const [taxRate, setTaxRate] = useState(fullPaymentItem.provincialTaxRate);
  const [taxAmount, setTaxAmount] = useState(
    fullPaymentItem?.provinceBasedTaxAmount
  );
  const [tradeValuation, setTradeValuation] = useState(
    fullPaymentItem?.estimatedTradinInPrice
  );
  const [lienAmount, setLienAmount] = useState(
    getCommaSeparatedValue(fullPaymentItem?.lienAmount)
  );
  const [cashDown, setCashDown] = useState(
    getCommaSeparatedValue(fullPaymentItem?.cashDown)
  );
  const [amountFinanced, setAmountFinanced] = useState(
    fullPaymentItem?.estimatedFinancePrice
  );
  const [term, setTerm] = useState(fullPaymentItem?.lengthOfLoan);
  const [rate, setRate] = useState(fullPaymentItem?.apr);
  const [monthlyPayment, setMonthlyPayment] = useState(
    fullPaymentItem?.totalPayment
  );
  const [frequencyTitle, setFrequencyTitle] = useState('');

  /**
   * This use effect is for setting start states of every field.
   */
  useEffect(() => {
    let fullPaymentItem = fullItem?.orderFunnel?.agreement
      ?.approvalOrderPaymentDetail
      ? fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
      : fullItem?.orderFunnel?.paymentDetail;
    let agreementItem = fullItem?.orderFunnel?.agreement;
    frequency.current = fullPaymentItem?.frequency;
    let frequencyTitl =
      fullPaymentItem?.frequency === 12
        ? PAYMENTFREQUENCY[0].name
        : fullPaymentItem?.frequency === 26
        ? PAYMENTFREQUENCY[1].name
        : PAYMENTFREQUENCY[2].name;
    let deliveryDate = fullPaymentItem?.deliveryDate
      ? fullPaymentItem?.deliveryDate
      : agreementItem?.deliveryDate
      ? agreementItem?.deliveryDate
      : new Date();
    setDeliveryDate(deliveryDate);
    setChoosenExtras(
      fullPaymentItem?.protectionPlanPrice + fullPaymentItem?.accessoriesPrice
    );
    setCosmeticRepairs(fullPaymentItem?.demagesPrice);
    setEssentials(fullPaymentItem?.essentials);
    setExcemptions(fullPaymentItem?.taxExemption);
    setTaxRate(fullPaymentItem?.provincialTaxRate);
    setTaxAmount(fullPaymentItem?.provinceBasedTaxAmount);
    setTradeValuation(
      fullItem?.orderFunnel?.agreement?.estimatedTradInShowPrice
        ? fullItem?.orderFunnel?.agreement?.estimatedTradInShowPrice
        : fullPaymentItem?.estimatedTradinInPrice
    );
    setLienAmount(getCommaSeparatedValue(fullPaymentItem?.lienAmount));
    setCashDown(getCommaSeparatedValue(fullPaymentItem?.cashDown));
    setAmountFinanced(fullPaymentItem?.estimatedFinancePrice);
    setTerm(fullPaymentItem?.lengthOfLoan);
    setRate(fullPaymentItem?.apr);
    setMonthlyPayment(
      paymentType === 2
        ? fullPaymentItem?.totalPayment
        : fullPaymentItem?.perPayment
    );
    setPaymentDateCash(
      fullItem?.orderFunnel?.agreement?.paymentDate
        ? fullItem?.orderFunnel?.agreement?.paymentDate
        : null
    );
    setFrequencyTitle(frequencyTitl);
    setIsExemptionCheck(fullPaymentItem?.taxExemption);
  }, []);
  /**
   * This use effect is for setting Trade Value if Venddor modifies Trade value after Trade Valuation.
   */
  useEffect(() => {
    setTradeValuation(
      fullItem?.orderFunnel?.agreement?.estimatedTradInShowPrice
        ? fullItem?.orderFunnel?.agreement?.estimatedTradInShowPrice
        : fullPaymentItem?.estimatedTradinInPrice
    );
  }, [fullItem?.orderFunnel?.agreement?.estimatedTradInShowPrice]);
  /**
   * This use effect is for calculating total feeses after venddor changes bundles/products/fees.
   */
  useEffect(() => {
    if (!disabled) {
      let price = 0;
      let choosenEx = 0;
      let protectionPl = 0;
      let feeTotal = 0;
      bundles.forEach((item, index) => {
        if (item.isPlanSelected) {
          price += item?.price;
          protectionPl += item?.price;
        }
      });
      products.forEach((item, index) => {
        if (item?.isPlanSelected) {
          price += item?.price;
          choosenEx += item?.price;
        }
      });
      fees.forEach((item, index) => {
        if (item?.isPlanSelected) {
          feeTotal += item?.price;
        }
      });
      setEssentials(feeTotal);
      protectionPlansTotal.current = protectionPl;
      choosenExtrasTotal.current = choosenEx;
      onChangeText('', '');
      setChoosenExtras(price);
    }
  }, [price, accessoriesTotalPrice, tradeValuation, bundles, products]);
  /**
   * This use effect is for calculating total essentials.
   */
  useEffect(() => {
    if (!disabled) {
      setEssentials(totalFees), onChangeText('', '');
    }
  }, [totalFees, paymentType]);

  /**
   * Open modal for chosen extras / protection plan
   * @param text contains field name to apply conditions on specific field.
   */
  const openModal = (text: String) => {
    if (text === 'Cosmetic Repair') {
      dispatch(VehicleActions.addVehicleField(fullItem?.garageItem, true));
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep5DamageDeclaration,
        params: {
          readOnly: true,
          flowType: Flow_Type?.inprocess,
          funnelId: fullItem?.orderFunnelId,
          pipeLineItem: fullItem?.garageItem,
        },
      });
    } else {
      let payload = {
        garageId: fullItem?.garageId,
        OrderFunnelId: fullItem?.orderFunnelId,
        userId: selectedPipelineMember,
        filterType: 'vendee',
      };

      navigation.navigate(ROUTE.CHOOSENEXTRA, {
        payload: payload,
        selectedTab: text === 'Essentials' ? 3 : 1,
        paymentType,
      });
    }
  };
  /**
   * changed values from user input with respect to key prop and then calculate other values
   * with respect to the changed value using calculator.
   * @param val new value to replace the previous one
   * @param key key to change specific value
   */
  const onChangeText = (val: String, key: String) => {
    if (key === 'Trade Valuation')
      onNumberChange(val, setTradeValuation, Standards.price);
    if (key === 'Lien Amount') {
      onLienAmountChagne(val);
    }
    if (key === 'Cash Down') onCashDownChagne(val);
    if (key === 'Rate') {
      onFinanceRateChanged(val);
    }
    if (key === 'Tax Rate') setTaxRate(val?.val);
    if (key === 'Term') setTerm(val?.name);
    if (key === 'Frequency') frequency.current = val?.name;
    if (key === 'Exemption') {
      setExcemptions(val?.name);
      setIsTaxDisabled(val?.id === 1 ? false : true);
    }
    if (key === 'Chosen') setChoosenExtras(val);

    let values = {
      item: fullItem?.orderFunnel?.paymentDetail,
      fees,
      provinceBasedTax: (key === 'Tax Rate' ? val.val || 0 : taxRate) / 100,
      term: parseInt(key === 'Term' ? val?.name : term),
      selectedTab: paymentType,
      protectionPlanAmount: protectionPlansTotal.current,
      apr:
        key === 'Rate'
          ? (val = val?.replace(/\%/gi, '').replace(/^\s+|\s+$/g, ''))
          : rate,
      paymentFrequency: key === 'Frequency' ? val?.name : frequency.current,
      accessoriesAmount: choosenExtrasTotal.current,
      isTaxExcempted: key === 'Check' ? val : isExemptionCheck,
      cosmeticRepaiarAmount: fullPaymentItem?.demagesPrice,
      lienAmount:
        key === 'Lien Amount'
          ? parseInt(val?.replace(/\$\s/gi, '').replace(/,/gi, '')) || 0
          : parseInt(lienAmount?.replace(/\$\s/gi, '').replace(/,/gi, '')),
      tradeIn: key === 'Trade Valuation' ? val : tradeValuation,
      cashdown:
        paymentType === 2
          ? 0
          : key === 'Cash Down'
          ? parseInt(val?.replace(/\$\s/gi, '').replace(/,/gi, ''))
          : disabled
          ? parseInt(cashDown)
          : parseInt(cashDown?.replace(/\$\s/gi, '').replace(/,/gi, '')),
      taxRate:
        key === 'Exemption' && !val
          ? taxRate
          : key === 'Tax Rate'
          ? val?.val
          : taxRate,
    };
    let calculator = getCalculatorValues(values, true);
    if (key === 'Tax Rate') {
      let newCalculator = {
        ...calculator,
        taxRate: val?.val,
      };
      setValues(newCalculator);
    } else {
      if (key === 'Check') {
        let newCalculator = {
          ...calculator,
          isExemptionCheck: val,
        };
        setValues(newCalculator);
      } else {
        let newCalculator = {
          ...calculator,
          taxRate: taxRate,
          isExemptionCheck: isExemptionCheck,
        };
        setValues(newCalculator);
      }
    }
  };
  /**
   * Set values to save data after calculation from calculator
   * @param Cal changed values getting from calculator
   */
  const setValues = (Cal: object) => {
    let frequencyId =
      frequency.current + '' === PAYMENTFREQUENCY[0].name ||
      frequency.current + '' === PAYMENTFREQUENCY[0].id + ''
        ? 12
        : frequency.current + '' === PAYMENTFREQUENCY[1].name ||
          frequency.current + '' === PAYMENTFREQUENCY[1].id + ''
        ? 26
        : 52;
    let frequencyTitle =
      frequency.current + '' === PAYMENTFREQUENCY[0].name ||
      frequency.current + '' === PAYMENTFREQUENCY[0].id + ''
        ? PAYMENTFREQUENCY[0].name
        : frequency.current + '' === PAYMENTFREQUENCY[1].name ||
          frequency.current + '' === PAYMENTFREQUENCY[1].id + ''
        ? PAYMENTFREQUENCY[1].name
        : PAYMENTFREQUENCY[2].name;
    let data = {
      paymentType: paymentType,
      protectionPlanPrice: Cal
        ? Cal?.protectionPlansFull
        : fullPaymentItem?.protectionPlanPrice +
          fullPaymentItem?.accessoriesPrice,
      accessoriesPrice: Cal && Cal.chosenExtras,
      CosmeticRepairs: Cal
        ? Cal?.cosmeticRepair
        : fullPaymentItem?.demagesPrice,
      protectionPlanPerPayment: Cal
        ? Cal?.protectionPlanPer
        : fullPaymentItem?.protectionPlanPrice +
          fullPaymentItem?.accessoriesPrice,
      cosmeticPerPayment: Cal ? Cal?.cosmeticRepair : cosmeticRepairs,
      damagesPerPayment: Cal ? Cal?.damagesPer : fullPaymentItem?.demagesPrice,
      essentials: Cal ? Cal?.essentials : essentials,
      taxRate: Cal ? Cal?.taxRate : taxRate,
      tradeValuation: Cal ? Cal?.tradeValue : tradeValuation,
      deliveryDate: deliveryDate,
      paymentDate: paymentDate,
      lengthOfLoan: Cal ? Cal?.term : term,
      TaxAmount: Cal ? Cal?.tax : taxAmount,
      lienAmount: Cal ? Cal?.lienAmount : lienAmount,
      cashDown: Cal ? Cal?.cashdown : cashDown,
      frequency: frequencyId,
      apr: Cal ? Cal.apr : rate,
      financeCharge: Cal ? Cal?.amountFinanced : amountFinanced,
      monthylPrice: Cal ? Cal?.perPayment : monthlyPayment,
      taxedTotal: Cal && Cal?.taxedTotal,
      estimatedFinancePrice: Cal && Cal?.amountFinanced,
      taxRegistrationPrice: Cal && Cal?.taxTitleReg,
      estimatedTradinInPrice: Cal
        ? Cal?.estimatedTradinInPrice
        : tradeValuation,
      accessoriesPerPayment: Cal && Cal?.accessoriesPer,
      demagesPerPayment: Cal && Cal?.damagesPer,
      perPayment: Cal && Cal?.perPayment.toFixed(2),
      provincialTaxRate: Cal && Cal?.taxRate,
      ppsaFee: Cal && Cal?.ppsaFee,
      financeFeeTotal: Cal && Cal?.financeFeeTotal,
      cashFeeTotal: Cal && Cal?.cashFeeTotal,
      financeFeeTax: Cal && Cal?.financeFeeTax,
      cashFeeTax: Cal && Cal?.cashFeeTax,
      financeCharges: Cal && Cal?.financeCharge,
      subTotal: Cal && Cal?.subTotal,
      provinceBasedTaxAmount: Cal && Cal?.tax,
      totalFee: Cal && Cal?.totalFee,
      taxExemption: Cal && Cal?.isExemptionCheck,
      totalPayment: Cal && Math.ceil(Cal?.totalPayment),
    };

    let monthlyPay = Cal
      ? paymentType === 2
        ? Cal && Math.ceil(Cal?.totalPayment)
        : Cal && Cal?.perPayment
      : paymentType === 2
      ? fullPaymentItem?.totalPayment
      : fullPaymentItem?.perPayment;
    setMonthlyPayment(getCommaSeparatedValue(monthlyPay, true, 2));
    setAmountFinanced(Cal ? Cal?.amountFinanced : amountFinanced);
    setTaxAmount(Cal ? Cal?.tax : taxAmount);
    setEssentials(Cal ? Cal?.fees : essentials);
    setFrequencyTitle(frequencyTitle);
    setSubmitData(data);
  };
  /**
   * For finance rate value changed by user
   * @param text new value to replace the previous one
   */
  const onFinanceRateChanged = (text: String) => {
    text = text?.replace(/\%/gi, '').replace(/^\s+|\s+$/g, '');
    try {
      if (text?.replace(/^\s+|\s+$/g, '') === '') {
        setRate('');
        return;
      } else if (text[text.length - 1] === '.') {
        let length = text.split('.').length;
        if (length < 3) {
          setRate(text + '');
        }
        return;
      }

      let testText = parseFloat(text);

      if (!isNaN(testText)) {
        setRate(testText + '');
      }
    } catch (e) {}
  };
  /**
   * For lien amount value changed by user
   * @param text new value to replace the previous one
   */
  const onLienAmountChagne = (text: String) => {
    onNumberChange(text, setLienAmount, Standards.price);
  };
  /**
   * For cash down value changed by user
   * @param text new value to replace the previous one
   */
  const onCashDownChagne = (text: String) => {
    onNumberChange(text, setCashDown, Standards.price);
  };
  /////////////MAIN RENDER/////////

  return (
    <View style={styles.flatListContainer}>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Vehicle Price'}</Text>
        <Text style={styles.textInputViewModify}>
          $
          {getCommaSeparatedValue(
            fullItem?.orderFunnel?.paymentDetail?.totalPrice
          )}
        </Text>
      </View>
      <View style={styles.MainViewofPayment}>
        <Text style={styles.TextStyle}>{'Chosen Extras + Prot. Plans'}</Text>
        <Text style={styles.textInputViewModify}>
          {choosenExtras
            ? '$ ' + getCommaSeparatedValue(choosenExtras) + ''
            : '$0'}

          {!disabled && (
            <TouchableOpacity
              disabled={disabled}
              onPress={() => openModal('Chosen Extras')}>
              <EditIcon
                style={{marginLeft: 10}}
                height={responsiveFontSize(1.5)}
                width={responsiveFontSize(1.5)}
                fill={Colors.white}
              />
            </TouchableOpacity>
          )}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Cosmetic Repair'}</Text>
        <Text style={styles.textInputViewModify}>
          {cosmeticRepairs
            ? '$ ' + getCommaSeparatedValue(cosmeticRepairs) + ''
            : '$0'}

          {!disabled && (
            <TouchableOpacity
              disabled={disabled}
              onPress={() => openModal('Cosmetic Repair')}>
              <EditIcon
                style={{marginLeft: 10}}
                height={responsiveFontSize(1.5)}
                width={responsiveFontSize(1.5)}
                fill={Colors.white}
              />
            </TouchableOpacity>
          )}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Essentials'}</Text>
        <Text style={styles.textInputViewModify}>
          {essentials
            ? '$' + getCommaSeparatedValue(essentials, false) + ''
            : '$0'}

          {!disabled && (
            <TouchableOpacity
              disabled={disabled}
              onPress={() => openModal('Essentials')}>
              <EditIcon
                style={{marginLeft: 10}}
                height={responsiveFontSize(1.5)}
                width={responsiveFontSize(1.5)}
                fill={Colors.white}
              />
            </TouchableOpacity>
          )}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Exemption'}</Text>
        {disabled ? (
          <CheckBox
            disabled={disabled}
            checked={isExemptionCheck}
            style={styles.checkDisabled}
          />
        ) : (
          <>
            {!disabled && (
              <CheckBox
                checked={isExemptionCheck}
                onPress={() => {
                  onChangeText(!isExemptionCheck, 'Check');
                  setIsExemptionCheck(!isExemptionCheck);
                }}
                style={[
                  isExemptionCheck
                    ? {marginTop: responsiveHeight(1)}
                    : styles.checkDisabled,
                ]}
              />
            )}
            {isExemptionCheck && (
              <PickerCustom
                disabled={!isExemptionCheck || disabled}
                style={styles.picker}
                value={excemptions}
                options={EXCEMPTION}
                onOptionSelect={(val: any) => {
                  onChangeText(val, 'Exemption');
                }}
                containerStyle={styles.pickerContainer}
              />
            )}
          </>
        )}
      </View>
      {!isExemptionCheck && (
        <View
          style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
          <Text style={styles.TextStyle}>{'Tax Rate'}</Text>
          {disabled ? (
            <Text style={styles.textInputViewModify}>{taxRate}%</Text>
          ) : (
            <PickerCustom
              disabled={(isTaxDisabled && isExemptionCheck) || disabled}
              style={styles.picker}
              value={taxRate + '%'}
              headingStyle={{paddingLeft: 0}}
              options={TAXRATE}
              onOptionSelect={(val: any) => {
                onChangeText(val, 'Tax Rate');
              }}
              containerStyle={{flex: 0.81}}
            />
          )}
        </View>
      )}
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Tax Amount'}</Text>
        <Text style={styles.textInputViewModify}>
          {taxAmount ? '$' + getCommaSeparatedValue(taxAmount, true, 2) : '$0'}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Trade Valuation'}</Text>
        <Text style={styles.textInputViewModify}>
          {tradeValuation
            ? '$' + getCommaSeparatedValue(tradeValuation, true, 2) + ''
            : '$0'}

          {!disabled && fullItem?.orderFunnel?.tradeInGarageId && (
            <TouchableOpacity
              disabled={
                disabled || !fullItem?.orderFunnel?.tradeInGarageId
                  ? true
                  : false
              }
              onPress={() => ValueMyVehicle()}>
              <EditIcon
                style={{marginLeft: 10}}
                height={responsiveFontSize(1.5)}
                width={responsiveFontSize(1.5)}
                fill={Colors.white}
              />
            </TouchableOpacity>
          )}
        </Text>
      </View>
      {fullItem?.orderFunnel?.tradeInGarageId && (
        <View
          style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
          <Text style={styles.TextStyle}>{'Lien Amount'}</Text>
          {disabled ? (
            <Text style={styles.textInputViewModify}>${lienAmount}</Text>
          ) : (
            <TextInput
              type="PriceInput"
              disabled={
                disabled && !fullItem?.orderFunnel?.tradeInGarageId
                  ? true
                  : false
              }
              maxLength={12}
              value={lienAmount + ''}
              keyboardType={'decimal-pad'}
              placeholderTextColor={Colors.white}
              style={styles.textInputView}
              onChangeText={(val) => {
                onChangeText(val, 'Lien Amount');
              }}
            />
          )}
        </View>
      )}

      {paymentType === 1 && (
        <>
          <View
            style={
              disabled ? styles.MainViewofPayment : styles.MainViewDisable
            }>
            <Text style={styles.TextStyle}>{'Cash Down'}</Text>
            {disabled ? (
              <Text style={styles.textInputViewModify}>${cashDown}</Text>
            ) : (
              <TextInput
                maxLength={12}
                disabled={disabled}
                type="PriceInput"
                value={cashDown + ''}
                keyboardType={'decimal-pad'}
                onChangeText={(val) => {
                  onChangeText(val, 'Cash Down');
                }}
                placeholderTextColor={Colors.white}
                style={styles.textInputView}
              />
            )}
          </View>
          <View
            style={
              disabled ? styles.MainViewofPayment : styles.MainViewDisable
            }>
            <Text style={styles.TextStyle}>{'Amount Financed'}</Text>
            <Text style={styles.textInputViewModify}>
              {' '}
              {amountFinanced
                ? '$' + getCommaSeparatedValue(amountFinanced, true, 2)
                : '$0'}
            </Text>
          </View>
          <View
            style={
              disabled ? styles.MainViewofPayment : styles.MainViewDisable
            }>
            <Text style={styles.TextStyle}>{'Frequency'}</Text>
            {disabled ? (
              <Text style={styles.textInputViewModify}>{frequencyTitle}</Text>
            ) : (
              <PickerCustom
                disabled={disabled}
                style={styles.picker}
                value={frequencyTitle}
                headingStyle={{paddingLeft: 0}}
                options={PAYMENTFREQUENCY}
                onOptionSelect={(val: any) => {
                  onChangeText(val, 'Frequency');
                }}
                containerStyle={{flex: 0.81}}
              />
            )}
          </View>
          <View
            style={
              disabled ? styles.MainViewofPayment : styles.MainViewDisable
            }>
            <Text style={styles.TextStyle}>{'Term'}</Text>
            {disabled ? (
              <Text style={styles.textInputViewModify}>{term}</Text>
            ) : (
              <PickerCustom
                disabled={disabled}
                style={styles.picker}
                value={term}
                headingStyle={{paddingLeft: 0}}
                options={PRICELIST}
                onOptionSelect={(val: any) => {
                  onChangeText(val, 'Term');
                }}
                containerStyle={{flex: 0.81}}
              />
            )}
          </View>
          <View
            style={
              disabled ? styles.MainViewofPayment : styles.MainViewDisable
            }>
            <Text style={styles.TextStyle}>{'Rate'}</Text>
            {disabled ? (
              <Text style={styles.textInputViewModify}>{rate}%</Text>
            ) : (
              <TextInput
                disabled={disabled}
                type={'PercentageInput'}
                value={rate}
                keyboardType={'decimal-pad'}
                onChangeText={(val) => {
                  onChangeText(val, 'Rate');
                }}
                placeholderTextColor={Colors.white}
                style={styles.textInputView}
              />
            )}
          </View>
        </>
      )}
      {disabled && roleId === UserRole?.venddealler && (
        <View style={styles.MainViewofPayment}>
          <Text style={styles.TextStyle}>{'Deal Type'}</Text>
          <Text style={styles.textInputViewModify}>
            {paymentType === 2 ? 'Cash' : 'Finance'}
          </Text>
        </View>
      )}
      <View style={styles.MainViewofPayment}>
        <Text style={styles.TextStyle}>
          {paymentType === 1 ? 'Payment' : 'Total Payment'}
        </Text>
        <Text style={styles.textInputViewModify}>
          $
          {paymentType === 2
            ? getCommaSeparatedValue(amountFinanced, true, 2)
            : monthlyPayment === 'NaN'
            ? 0
            : monthlyPayment}
        </Text>
      </View>
      <View
        style={[
          disabled ? styles.MainViewofPayment : styles.MainViewDisable,
          {marginTop: responsiveFontSize(4)},
        ]}>
        <Text style={styles.TextStyle}>{'Delivery Date'}</Text>
        <Text style={styles.textInputViewModify}>
          {newDateFormat(deliveryDate)}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Payment Date'}</Text>
        <Text style={styles.textInputViewModify}>
          {paymentType === 1
            ? paymentDateFunding
              ? newDateFormat(paymentDateFunding)
              : 'TBD'
            : paymentDateCash
            ? newDateFormat(paymentDateCash)
            : 'TBD'}
        </Text>
      </View>
      <View
        style={disabled ? styles.MainViewofPayment : styles.MainViewDisable}>
        <Text style={styles.TextStyle}>{'Estimated Profit Share'}</Text>
        <Text style={[styles.textInputViewModify, {color: Colors.paratColor}]}>
          {roleId === UserRole?.venddor
            ? fullItem?.orderFunnel?.agreement?.buyerEstProfit
              ? '$' + fullItem?.orderFunnel?.agreement?.buyerEstProfit
              : '$0'
            : fullItem?.orderFunnel?.agreement?.dealerEstProfit
            ? '$' + fullItem?.orderFunnel?.agreement?.dealerEstProfit
            : '$0'}
        </Text>
      </View>
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  flatListContainer: {
    paddingVertical: responsiveFontSize(3),
    backgroundColor: Colors.primary,
  },
  MainViewofPayment: {
    flexDirection: 'row',
    alignItems: 'center',
    height: responsiveFontSize(3),
    alignSelf: 'center',
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveFontSize(1),
    justifyContent: 'space-between',
    width: '91%',
  },
  MainViewDisable: {
    flexDirection: 'row',
    alignItems: 'center',
    height: responsiveFontSize(4.5),
    alignSelf: 'center',
    marginTop: responsiveFontSize(1),
    fontSize: FONT_SIZE.extraSmall,
    justifyContent: 'space-between',
    width: '90%',
  },
  TextStyle: {
    color: Colors.white,
    width: responsiveWidth(45),
    zIndex: 2,
    fontSize: FONT_SIZE.medium,
  },
  textInputView: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    ...BORDERRADIUS,
    fontSize: FONT_SIZE.medium,
    textAlign: 'right',
    padding: 0,
    width: responsiveWidth(36),
    height: responsiveFontSize(3.5),
  },
  textInputViewModify: {
    fontSize: FONT_SIZE.medium,
    width: responsiveWidth(40),
    marginRight: responsiveWidth(1),
    textAlign: 'right',
    textAlignVertical: 'center',
    color: Colors.white,
  },
  check: {
    position: 'absolute',
    zIndex: 10,
    alignSelf: 'center',
    left: responsiveWidth(41),
    height: responsiveFontSize(2.5),
    width: responsiveWidth(5),
    marginRight: responsiveWidth(2),
  },
  pickerContainer: {flex: 4},
  checkDisabled: {
    position: 'absolute',
    zIndex: 10,
    alignSelf: 'center',
    marginRight: responsiveWidth(1),
    height: responsiveFontSize(3.5),
    width: responsiveFontSize(3.5),
    right: responsiveWidth(0),
  },
  picker: {
    height: responsiveFontSize(8),
    width: responsiveWidth(36.5),
    ...BORDERRADIUS,
  },
});

export default StepComponent;
