import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  GradientButton,
  Image,
  MiddleText,
  Separator,
  ToolTipComponent,
} from '..';
import {ConfirmationModal, Modal, VideoPlayer} from '../../Components';
import {FONT_SIZE, FunnelTypes, toolTipTypes} from '../../Constants';
import {
  EquiFaxActions,
  FunnelActions,
  ProtectionPlanActions,
  UserActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesStyle,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
import {Equifax} from '../../Containers';
import PriceRange from '../../Containers/Filters/FiltersComponents/Price/PriceRange';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  MAINCARDBORDERRADIUS,
  CARDBORDERRADIUS,
  ELEVATION,
  ROW,
  PICKER_STYLE,
} from '../../Themes/Helpers';
import {
  cloneDeep,
  getCommaSeparatedValue,
  PAYMENT_FREQUENCY,
} from '../../Utilities';

import {
  getCalculatorValues,
  getTermValues,
  getVehiclePrice,
} from './CalculatorLogics';

const LGColorList = [Colors.optionsView, '#907D5C'];

export interface Props {
  From?: any;
  closeModal?: any;
  navigation?: any;
  favorite?: any;
  item?: any;
}

const getDefaultCashDown = (price) => {
  let downPayment = Math.round((10 * price) / 100);

  if (downPayment > 5000) {
    downPayment = 5000;
  }

  return downPayment;
};

interface ICriteria {
  from: number;
  to: number;
  min: number;
  max: number;
  default: number;
}

const Calculator: React.FC<Props> = ({
  From,
  // closeModal,
  navigation,
  favorite,
  item,
}) => {
  const termCriteria = useRef<ICriteria>(getTermValues(item?.year)).current;
  const eqScore = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data?.eqDefaultRate
  );

  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state?.user?.user);
  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const fees = useSelector((state: IState) => state?.plans?.fees);

  const calculatorValuesRedux = useSelector(
    (state: IState) => state?.plans?.calculatorValues
  );

  const products = useSelector((state: IState) => state?.plans?.products);
  const preQualification = useSelector(
    (state: IState) => state?.equifax?.getPreQualification
  );

  const provisionalBasedTaxed = useSelector(
    (state: IState) => state?.plans?.getProtectionPlans?.data?.provinceBasedTax
  );

  const calculatorValues = useRef();

  const savedDamagedGarageId = useSelector(
    (state: IState) => state.plans.savedDamagedGarageId
  );
  const fixedDeclarationList = useSelector(
    (state: IState) => state.plans.fixedDeclarationList
  );
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );

  const cosmeticRepaiarAmount = useSelector(
    (state: IState) => state.plans.cosmeticRepaiars
  );
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );
  const getMarketPlaceDetailByGarageId = useSelector(
    (state: IState) => state?.vehicle?.getMarketPlaceDetailByGarageId
  );
  const [selectedTab, setselectedTab] = useState(
    calculatorValuesRedux?.selectedTab || 1
  );

  //Calculatorstate
  const [equifaxConfirmation, setEquifaxConfirmation] = useState(false);
  const [equifaxModal, setEquifaxModal] = useState(false);

  const protectionPlanAmount = useSelector(
    (state: IState) => state.plans.totalPrice
  );

  const accessoriesAmount = useSelector(
    (state: IState) => state.plans.accessoriesPrice
  );
  const [total, settotal] = useState(0);

  const [tradeIn, settradeIn] = useState(
    From === 'TradePurchase'
      ? myVehicleForTrade?.data?.garageValuation?.tradeInEstimatedPrice
        ? myVehicleForTrade?.data?.garageValuation?.tradeInEstimatedPrice
        : 0
      : 0
  );
  // 2500

  ///////////NewStates////////////////////////NewStates////////////////////////NewStates////////////////////////NewStates////////////////////////NewStates/////////////
  const [lienAmount, setlienAmount] = useState(
    myVehicleForTrade?.data?.lienAmount || 0
  );
  const [vehiclePrice, setvehiclePrice] = useState('0');

  const [cashdown, setcashdown] = useState(
    selectedTab === 1
      ? calculatorValuesRedux?.cashdown ||
          getDefaultCashDown(getVehiclePrice(item))
      : 0
  );
  const cashDownBackUp = useRef(cashdown);
  const [titleTaxReg, settitleTaxReg] = useState(0);
  const [term, setterm] = useState(
    calculatorValuesRedux?.term || termCriteria?.default
  );
  const [apr, setapr] = useState(eqScore ? eqScore : 6.99);
  const [paymentFrequency, setpaymentFrequency] = useState(
    PAYMENT_FREQUENCY.monthly
  );
  const [monthlyPayment, setmonthlyPayment] = useState(0);
  const [amountFinanced, setamountFinanced] = useState(0);
  const [protectionPlanAmountMonthly, setProtectionPlanAmountMonthly] =
    useState(0);
  const [choosenAccesAmountMonthly, setChoosenAccesAmountMonthly] = useState(0);
  const [cosmeticRepaiarAmountMonthly, setcosmeticRepaiarAmountMonthly] =
    useState(0);
  useEffect(() => {
    setapr(eqScore ? eqScore : 6.99);
  }, [eqScore]);

  const setPayload = () => {
    let isFixable = vehicleForTrade?.data?.garageId === savedDamagedGarageId;

    if (isFixable && fixedDeclarationList?.length) {
      dispatch(VehicleActions.saveFixedDamageRequest(fixedDeclarationList));
    }
    let newFees = cloneDeep(fees);
    newFees = newFees.filter((item, index) => {
      item.isPlanSelected = true;
      if (selectedTab === 2) {
        if (item?.id === 143 || item?.id === 145) {
          return false;
        } else {
          return true;
        }
      } else {
        return true;
      }
    });

    let combinedData = [...bundles, ...products, ...newFees];
    let selectedList = [];

    combinedData.forEach((item, index) => {
      if (item?.isPlanSelected) {
        selectedList.push({
          protectionPlanId: item?.id,
          price: item?.price,
          isIndividualRecord: true,
          protectionPlanType: item?.protectionPlanType,
          ...(item?.protectionPlanType === 3 ? {productName: item?.sku} : null),
        });
      }
    });

    let payloadNew = {
      orderFunnelId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Trade
          ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
            ? myVehicleForTrade.data.orderFunnel.orderFunnelId
            : 0
          : myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
            FunnelTypes.Trade
          ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
            ? myVehicleForTrade.data.orderFunnel.orderFunnelId
            : 0
          : vehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? vehicleForTrade.data.orderFunnel.orderFunnelId
          : 0,
      garageId: vehicleForTrade?.data?.garageId,
      calculatedDate: new Date(),
      vehicleProtectionPlanDetailList: selectedList,
    };

    dispatch(
      ProtectionPlanActions.setProtectionPlanRequest(payloadNew, '', onSuccess)
    );
  };

  const onSuccess = () => {
    onPressFromTradePurchase();
  };

  const calculatorRow = (leftText, rightText) => {
    return (
      <View style={styles.calculatorRow}>
        <Text
          style={[
            styles.calculatorRowLeftText,
            leftText === 'APR*' ? styles?.apr : null,
          ]}>
          {leftText}
        </Text>

        <View style={styles.dottedLineView}>
          <Text numberOfLines={1} style={styles.dottedLine}>
            _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _
            _ _ _ _ _ _ _ _ _ _
          </Text>
        </View>
        {leftText === 'APR*' ? (
          eqScore ? (
            <Text style={styles.calculatorRowRightText}>{eqScore}</Text>
          ) : (
            <View style={styles.equifaxTooltipWrapper}>
              <Text style={styles.calculatorRowRightText}>
                {eqScore ? eqScore : '6.99'}
              </Text>
              <ToolTipComponent type={toolTipTypes?.APR} />
            </View>
          )
        ) : (
          <Text style={styles.calculatorRowRightText}>{rightText}</Text>
        )}
      </View>
    );
  };

  useEffect(() => {
    dispatch(UserActions.getUserAttributeRequest(user.userId));
    dispatch(EquiFaxActions.getPreQualificationRequest(user?.userId));

    const unsubscribe = navigation.addListener(
      'beforeRemove',
      clearCalculatorValuesIfTrade
    );

    return unsubscribe;
  }, []);
  const clearCalculatorValuesIfTrade = () => {
    if (From === 'TradePurchase') {
      dispatch(ProtectionPlanActions.saveCalculatorValuesLocally(null));
    }
  };

  useEffect(() => {
    let values = {
      item,
      fees,
      provinceBasedTax: (provisionalBasedTaxed || 13) / 100,
      term,
      selectedTab,
      protectionPlanAmount,
      apr,
      paymentFrequency,
      accessoriesAmount,
      cosmeticRepaiarAmount,
      lienAmount,
      tradeIn,
      cashdown,
    };
    let calculator = getCalculatorValues(values);

    setvehiclePrice(calculator.vehiclePricePriceLocal);
    setamountFinanced(calculator.amountFinancedLocalDisplay);

    if (term) {
      setmonthlyPayment(calculator.perPaymentDisplay);
    } else {
      setmonthlyPayment(0);
    }
    settotal(calculator.taxedTotal);
    settitleTaxReg(calculator.taxTitleRegLocalDisplay);
    ~setProtectionPlanAmountMonthly(calculator.protectionPlans);
    setChoosenAccesAmountMonthly(calculator.chosenExtras);
    setcosmeticRepaiarAmountMonthly(calculator.cosmeticRepair);
    calculatorValues.current = calculator;
    dispatch(ProtectionPlanActions.saveCalculatorValuesLocally(calculator));
  }, [
    tradeIn,
    protectionPlanAmount,
    cashdown,
    lienAmount,
    term,
    apr,
    paymentFrequency,
    item,
    fees,
    selectedTab,
    accessoriesAmount,

    cosmeticRepaiarAmount,
    provisionalBasedTaxed,
  ]);

  let DATA = {
    garageId:
      item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
        ? item?.orderFunnel?.tradeInGarageId
          ? item?.orderFunnel?.tradeInGarageId
          : item?.orderFunnel?.garageId
        : item?.orderFunnel?.garageId
        ? item?.orderFunnel?.garageId
        : 0,
    addedById:
      item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
        ? item?.orderFunnel?.tradeInGarageId
          ? user?.userId
          : item?.addedById
        : item?.addedById
        ? item?.addedById
        : 0,
  };
  let dataForSaveOrderFunnel = {
    orderFunnelId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Trade
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          : 0
        : myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Trade
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          : 0
        : vehicleForTrade?.data?.orderFunnel?.orderFunnelId
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
        : 0,

    garageId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? vehicleForTrade?.data?.garageId
          ? vehicleForTrade?.data?.garageId
          : null
        : myVehicleForTrade?.data?.garageId
        ? myVehicleForTrade?.data?.garageId
        : null,
    tradeInGarageId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? myVehicleForTrade?.data?.garageId
          ? myVehicleForTrade?.data?.garageId
          : null
        : vehicleForTrade?.data?.garageId
        ? vehicleForTrade?.data?.garageId
        : null,
    ListingMuverId: vehicleForTrade?.data?.listedBy
      ? vehicleForTrade?.data?.listedBy
      : vehicleForTrade?.data?.approvedById,

    orderFunnelTypeId:
      vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
      FunnelTypes.Purchase
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
          ? vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
          : 0
        : myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
        : 0,
    stepNumber: 4,
    IsCompleted: false,
    paymentDetail: {
      //TODO: add here
      paymentType: calculatorValuesRedux?.selectedTab,
      apr: calculatorValuesRedux?.apr,
      cashDown: calculatorValuesRedux?.cashdown,
      lengthOfLoan: calculatorValuesRedux?.term,
      monthylPrice: calculatorValuesRedux?.perPayment,
      totalPrice: calculatorValuesRedux?.vehiclePrice, //carfaxTotalAmount?0

      estimatedTradinInPrice: calculatorValuesRedux?.tradeValue,
      protectionPlanPrice: calculatorValuesRedux?.protectionPlansFull,
      estimatedFinancePrice: calculatorValuesRedux?.amountFinanced,
      taxRegistrationPrice: calculatorValuesRedux?.taxTitleReg,
      orderFunnelId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
            ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
            : 0
          : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          : 0,

      taxExemption: false,

      taxRate: provisionalBasedTaxed,
      frequency: 12, // TODO: what should we send from here ? calculatorValuesRedux?.term,
      totalFee: 0,
      provincialTaxRate: provisionalBasedTaxed,
      ppsaFee: calculatorValuesRedux?.ppsa,
      financeFeeTotal: calculatorValuesRedux?.financeFeeTotal,
      financeFeeTax: calculatorValuesRedux?.financeFeeTax,
      cashFeeTotal: calculatorValuesRedux?.cashFeeTotal,
      cashFeeTax: calculatorValuesRedux?.cashFeeTax,
      lienAmount: calculatorValuesRedux?.lienAmount,
      demagesPrice: calculatorValuesRedux?.cosmeticRepairFull,
      accessoriesAmount: calculatorValuesRedux?.chosenExtrasFul,
      accessoriesPrice: calculatorValuesRedux?.chosenExtrasFul,

      perPayment: Math.ceil(calculatorValuesRedux?.perPayment),
      protectionPlanPerPayment: calculatorValuesRedux?.protectionPlans,
      accessoriesPerPayment: calculatorValuesRedux?.chosenExtras,
      demagesPerPayment: calculatorValuesRedux?.cosmeticRepair,
      provinceBasedTaxAmount: calculatorValuesRedux?.tax,
      taxedTotal: calculatorValuesRedux?.taxedTotal,
      subTotal: calculatorValuesRedux?.subTotal,
      financeCharge: calculatorValuesRedux?.financeCharge,
      totalPayment: Math.ceil(calculatorValuesRedux?.totalPayment),
      essentials: calculatorValuesRedux?.essentials,
    },
  };

  let getGarageData = {
    garageId:
      From === 'MarketPlace'
        ? item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.tradeInGarageId
            ? item?.orderFunnel?.tradeInGarageId
            : 0
          : item?.orderFunnel?.garageId
          ? item?.orderFunnel?.garageId
          : 0
        : From === 'TradePurchase'
        ? vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Purchase
          ? !vehicleForTrade?.data?.tradeInGarageId
            ? vehicleForTrade?.data?.garageId
            : vehicleForTrade?.data?.tradeInGarageId
          : myVehicleForTrade?.data?.garageId
          ? myVehicleForTrade?.data?.garageId
          : null
        : myVehicleForTrade?.data?.garageId
        ? myVehicleForTrade?.data?.garageId
        : 0,

    Status:
      From === 'MarketPlace'
        ? 'myVehicleForTrade'
        : vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Purchase
        ? !vehicleForTrade?.data?.tradeInGarageId
          ? 'vehicleForTrade'
          : 'myVehicleForTrade'
        : 'myVehicleForTrade',
  };
  const onPressFromTradePurchase = () => {
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: ROUTE.TRADEPURCHASE,
    });

    dispatch(
      FunnelActions.saveOrderFunnelRequest({
        dataForSaveOrderFunnel,
        getGarageData,
      })
    );
  };

  const onPressFromMarketPlace = () => {
    // if (preQualification?.data?.preQualification) {
    dispatch(FunnelActions.setTradeStep('trade-In'));
    favorite('getStarted');

    dispatch(FunnelActions.setMyVehicleForTrade(null));

    setTimeout(() => {
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.TRADEPURCHASE,
      });
    }, 1);
    //    }
    // else {
    //   setEquifaxConfirmation(true);
    // }
  };

  let orderFunnelIds =
    vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
      ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        : 0
      : myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Trade
      ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        ? myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
        : 0
      : vehicleForTrade?.data?.orderFunnel?.orderFunnelId
      ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
      : 0;

  const tabBarButton = (title, isSelected, onPress) => {
    return (
      <GradientButton
        onPress={onPress}
        color={
          isSelected
            ? Colors.primaryGradient
            : ['rgba(255, 255, 255, 0.001)', 'rgba(255, 255, 255, 0.001)'] //TODO: change it
        }
        titleStyle={styles.gradientButtonTitle}
        title={title}
        style={styles.tabButton}
      />
    );
  };

  const isContinueButtonDisable = () => {
    const response =
      From === 'TradePurchase'
        ? false
        : item?.addedById === user?.userId
        ? true
        : item?.vehicleStatus === 2
        ? true
        : getMarketPlaceDetailByGarageId?.loading
        ? true
        : false;
    let data = allowedModulesDisabled(
      userManagement?.isPurchasedEnabled,
      response
    );
    return data;
  };

  const continueButtonStyle = () => {
    const style = [
      styles.getStartedButton,
      item?.addedById === user?.userId ? styles.getStartedButtonDisabled : null,
      From !== 'TradePurchase' && item?.vehicleStatus === 2
        ? styles.lockedButton
        : null,
    ];
    return allowedModulesStyle(userManagement?.isPurchasedEnabled, style);
  };
  const onSkip = () => {
    setEquifaxConfirmation(false);
    dispatch(FunnelActions.setTradeStep('trade-In'));
    dispatch(FunnelActions.setMyVehicleForTrade(null));
    favorite('getStarted');

    setTimeout(() => {
      navigation.pop();
      setTimeout(() => {
        navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.TRADEPURCHASE,
        });
      }, 1);
    }, 1);
  };
  const onPressStart = () => {
    setEquifaxConfirmation(false);
    navigation.navigate(ROUTE.EQUIFAXSTACK, {
      screen: ROUTE.STARTEQUIFAX,
    });
  };

  const getContinueButtonTitle = () => {
    const title =
      From === 'TradePurchase'
        ? 'CONTINUE'
        : item?.vehicleStatus === 2
        ? 'LOCKED'
        : 'Get Started';

    return allowedModulesTitle(userManagement?.isPurchasedEnabled, title);
  };

  const onContinueButtonPressed = () => {
    const onPress = () => {
      From === 'TradePurchase' ? setPayload() : onPressFromMarketPlace();
    };
    allowedModulesOnPress(userManagement?.isPurchasedEnabled, onPress);
  };

  return (
    <View style={styles.container}>
      <View style={styles.paymentTypeView}>
        <MiddleText
          style={{marginTop: responsiveHeight(5)}}
          isBold
          size={2.5}
          text={'Pick Your Payment'}
        />
        <MiddleText
          style={styles.paymentTypeDetail}
          size={1.5}
          textTransform={'none'}
          text={
            'Customize your ideal payment below and we will work towards securing it. '
          }
        />
      </View>

      <View style={styles.tab}>
        {tabBarButton('Finance', selectedTab === 1, () => {
          setselectedTab(1);
          setcashdown(cashDownBackUp.current);
        })}

        {tabBarButton('Cash', selectedTab === 2, () => {
          setselectedTab(2);
          setcashdown(0);
        })}
      </View>

      <View style={styles.rangeView}>
        {selectedTab === 1 ? (
          <View style={styles.dataWrapper}>
            <>
              <PriceRange
                includeLastValue
                containerStyle={styles.rangeSlider}
                labelStyle={styles.labelText}
                label={'Length of Loan'}
                max={termCriteria?.max || 96}
                min={termCriteria?.min || 12}
                step={12}
                style={styles.rangeContainer}
                unSelectedRailColor={Colors.blackLight}
                defaultValue={term}
                labelType={'withoutLabels'}
                customText={'Month'}
                size={responsiveFontSize(2)}
                onValueChange={(low, high) => {
                  setterm(high);
                }}
              />
              <PriceRange
                labelDataType={'Price'}
                commaSeperatedTextInput={true}
                containerStyle={styles.rangeSlider}
                style={styles.rangeContainer}
                unSelectedRailColor={Colors.blackLight}
                includeLastValue
                disabledTextInput={true}
                label={'Cash down'}
                defaultValue={cashdown}
                max={5000}
                step={1}
                textInputViewStyle={styles.textInputView}
                labelType={'withoutLabels'}
                size={responsiveFontSize(2)}
                onValueChange={(low, high) => {
                  setcashdown(high);
                  cashDownBackUp.current = high;
                }}
              />
            </>
          </View>
        ) : null}
        <View>
          {selectedTab === 2 && (
            <View style={styles.cashBottomView}>
              <Text style={styles.cashHeading1}>
                Why Vendde Offers Financing
              </Text>

              <Text style={styles.cashHeading3}>
                {
                  'Conversely to lines of credit or home equity lines, automotive loans provide fixed rate peace of mind, secured against the vehicle rather than your home.\n\nAll of our automotive loans are open ended and payable in full without penalties at any time.'
                }
              </Text>
            </View>
          )}
          <>
            <View style={styles.priceWrapper}>
              <Text style={styles.priceWrapperText1}>
                {`$${getCommaSeparatedValue(
                  Math.ceil(selectedTab === 1 ? monthlyPayment : amountFinanced)
                )}`}

                {/* {`$ ${getCommaSeparatedValue(
                selectedTab === 1 ? monthlyPayment : total
              )}`} */}
                {selectedTab === 1 && (
                  <Text style={styles?.monthlyText}>/month</Text>
                )}
              </Text>
              <Text
                style={[
                  styles.priceWrapperText2,
                  selectedTab === 2 && styles.cashPayment,
                ]}>
                {selectedTab === 1
                  ? `Payment estimate based on ${term} months, $${getCommaSeparatedValue(
                      cashdown
                    )} down payment and ${apr}% APR`
                  : 'Total Payment'}
              </Text>
            </View>
          </>
        </View>

        <View style={styles.valuesContainer}>
          <View style={styles.triangle} />
          {calculatorRow(
            'VEHICLE PRICE',
            `$ ${getCommaSeparatedValue(vehiclePrice) || '0'}`
          )}
          {calculatorRow(
            'PROTECTION PLANS',
            `$ ${
              selectedTab === 1
                ? (getCommaSeparatedValue(
                    Math.ceil(protectionPlanAmountMonthly)
                  ) || '0') + '/month'
                : getCommaSeparatedValue(Math.ceil(protectionPlanAmount)) || '0'
            }`
          )}
          {calculatorRow(
            'Chosen Accessories',
            `$ ${
              selectedTab === 1
                ? (getCommaSeparatedValue(
                    Math.ceil(choosenAccesAmountMonthly)
                  ) || '0') + '/month'
                : getCommaSeparatedValue(Math.ceil(accessoriesAmount)) || '0'
            }`
          )}
          {calculatorRow(
            'Cosmetic Repairs',
            `$ ${
              selectedTab === 1
                ? (getCommaSeparatedValue(
                    Math.ceil(cosmeticRepaiarAmountMonthly)
                  ) || '0') + '/month'
                : getCommaSeparatedValue(Math.ceil(cosmeticRepaiarAmount)) ||
                  '0'
            }`
          )}
          {calculatorRow(
            'TAX, TITLE, & REG.',
            `$ ${getCommaSeparatedValue(Math.ceil(titleTaxReg))}`
          )}
          <Separator style={styles.separator} />

          {selectedTab === 1
            ? calculatorRow(
                'CASH DOWN',
                `$ ${getCommaSeparatedValue(cashdown) || 0}`
              )
            : null}

          {calculatorRow('TRADE VALUE', `$ ${-tradeIn + ''}`)}

          {calculatorRow(
            'Lien Amount',
            `$ ${getCommaSeparatedValue(lienAmount) || 0}`
          )}

          <Separator style={styles.separator} />
          {selectedTab === 1 && calculatorRow('APR*', `${apr}%`)}

          {calculatorRow(
            selectedTab === 1 ? 'ESTIMATED AMOUNT FINANCED' : 'TOTAL PAYMENT',
            `$ ${getCommaSeparatedValue(amountFinanced) || 0}`
          )}
        </View>
        {item?.orderFunnel &&
        From === 'MarketPlace' &&
        item?.vehicleStatus !== 2 ? (
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade ||
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ? (
            <GradientButton
              disabled={item?.orderFunnel?.isCompleted ? true : false}
              onPress={() => {
                item?.orderFunnel?.stepNumber === 4 &&
                  dispatch(
                    FunnelActions.getDocumentByGarageIdRequest({...DATA})
                  );
                item?.orderFunnel?.stepNumber === 2
                  ? dispatch(FunnelActions.setTradeStep('shop'))
                  : item?.orderFunnel?.stepNumber === 3
                  ? dispatch(
                      FunnelActions.setTradeStep(
                        'Pick your payment & protection'
                      )
                    )
                  : item?.orderFunnel?.stepNumber === 4
                  ? dispatch(FunnelActions.setTradeStep('Upload Documents'))
                  : item?.orderFunnel?.stepNumber === 5
                  ? dispatch(FunnelActions.setTradeStep('Delivery preference'))
                  : item?.orderFunnel?.stepNumber === 6
                  ? dispatch(FunnelActions.setTradeStep('Bill of Sale'))
                  : null;
                dispatch(FunnelActions.setMyVehicleForTrade(null));
                dispatch(FunnelActions.setVehicleForTrade(item));
                item?.orderFunnel?.tradeInGarageId
                  ? dispatch(
                      FunnelActions.getGarageItemByIdRequest(getGarageData)
                    )
                  : null;

                navigation.navigate(ROUTE.FunnelsStack, {
                  screen: ROUTE.TRADEPURCHASE,
                });
              }}
              title={
                item?.orderFunnel?.isCompleted
                  ? `${
                      item?.orderFunnel?.orderFunnelTypeId ===
                      FunnelTypes.Purchase
                        ? 'purchase'
                        : 'Trade'
                    }  Pending`
                  : `${
                      item?.orderFunnel?.orderFunnelTypeId ===
                      FunnelTypes.Purchase
                        ? 'purchase'
                        : 'Trade'
                    } ${item?.orderFunnel?.stepNumber}/6`
              }
              style={[
                styles.getStartedButton,
                {backgroundColor: Colors.primaryButton},
              ]}
              titleStyle={styles.getStartedButtonText}
            />
          ) : null
        ) : (
          <GradientButton
            disabled={isContinueButtonDisable()}
            style={(continueButtonStyle(), {width: '93%'})}
            titleStyle={styles.getStartedButtonText}
            onPress={onContinueButtonPressed}
            title={getContinueButtonTitle()}
          />
        )}
        <Modal visible={equifaxConfirmation} closeModal={onSkip}>
          <ConfirmationModal
            closeModal={onSkip}
            onPressYes={onPressStart}
            titleStyle={styles.modalTitleStyle}
            LeftButtonTitle={"LET'S DO IT!"}
            RightButtonTitle={'SKIP'}
            title={
              'If you want to have a more personally accurate payment, we recommend getting pre-qualified before initiating your Purchase process.'
            }
          />
        </Modal>
        <View style={styles.bottomView}>
          <Text style={styles.bottomText}>
            *Interest based on your Equifax credit snapshot. If you feel this is
            inaccurate, you can update your information by clicking the Equifax
            logo on your profile. If you have not been qualified, a default rate
            of 6.99% will be used until qualified.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(95),
    alignSelf: 'center',
    ...MAINCARDBORDERRADIUS,
    marginTop: responsiveHeight(2),
    backgroundColor: 'rgba(239, 239, 239, 0.05)',
  },
  rangeContainer: {marginTop: responsiveHeight(-2.5)},
  seeMoreButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
    alignSelf: 'center',
    marginVertical: responsiveFontSize(5),
  },
  itemContainer: {
    paddingTop: responsiveFontSize(6),
    paddingBottom: responsiveFontSize(2),
  },
  seeMore: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.light,
  },
  rangeSlider: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    margin: responsiveWidth(1),
    height: responsiveHeight(14),
    ...BORDERRADIUSNew,
  },
  labelText: {textTransform: 'none'},
  creditSnapshot: {
    width: '90%',
    alignSelf: 'center',
  },
  description: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },
  heading1: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },
  heading2: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.ls,
    marginTop: responsiveFontSize(2),
  },
  heading3: {
    color: Colors.golden,
  },
  cashBottomView: {
    backgroundColor: 'rgb(85,84,91)',
    borderTopLeftRadius: responsiveHeight(2),
    borderTopRightRadius: responsiveHeight(2),
  },
  cashHeading1: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x1Large,
    marginTop: responsiveFontSize(4),
    width: responsiveWidth(75),
    alignSelf: 'center',
  },
  cashHeading2: {
    color: Colors.golden,
    marginTop: responsiveFontSize(2),
    fontSize: FONT_SIZE.large,
    textAlign: 'justify',
    width: responsiveWidth(85),
    alignSelf: 'center',
  },
  cashHeading3: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
    textAlign: 'justify',
    width: responsiveWidth(75),
    lineHeight: responsiveFontSize(2.8),
    marginTop: responsiveFontSize(2),
    alignSelf: 'center',
  },

  bottomText: {
    color: Colors.white,
    fontSize: FONT_SIZE.extraSmall,
    lineHeight: responsiveFontSize(1.5),
    margin: responsiveWidth(2),
  },
  arrowIcon: {
    height: responsiveFontSize(3),
    width: responsiveFontSize(3),
    tintColor: Colors.lightYellow,
  },

  buttonTitle: {
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    fontSize: responsiveFontSize(1.5),
  },
  button: {
    width: '90%',
    backgroundColor: Colors.darkBlack,
    alignSelf: 'center',
    ...BORDERRADIUS,
    paddingVertical: responsiveFontSize(2),
    marginVertical: responsiveFontSize(0.2),
  },
  icon: {
    height: responsiveFontSize(2.5),
    width: responsiveFontSize(2.5),
  },
  checkIconStyle: {
    tintColor: Colors.darkSkyBlue,
  },
  message: {
    fontSize: responsiveFontSize(1.2),
    marginRight: '5%',
    fontFamily: Fonts.light,
    color: Colors.PrimaryWhite,
  },
  paymentTypeView: {
    ...ELEVATION,
    backgroundColor: Colors.transparent,
    paddingBottom: '12%',
  },

  tab: {
    ...ROW,
    width: '95%',
    alignSelf: 'center',
    paddingHorizontal: 0,
  },
  gradientButtonTitle: {fontSize: FONT_SIZE.large},
  tabButton: {
    backgroundColor: 'rgb(70,68,73)',
    ...BORDERRADIUSNew,
    width: '49.5%',
    justifyContent: 'center',

    alignItems: 'center',
    height: responsiveFontSize(6),
    fontSize: FONT_SIZE.large,
  },
  tabTitleStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
  },

  selectedTab: {
    borderBottomWidth: responsiveFontSize(0.15),
    paddingVertical: '2%',
    borderBottomColor: Colors.darkSkyBlue,
    paddingHorizontal: '5%',
  },

  tabButtonSelected: {
    backgroundColor: Colors.tabbarIndicator,
  },
  monthlyText: {
    fontSize: FONT_SIZE.x7Large,
  },

  priceWrapper: {
    alignItems: 'center',
    backgroundColor: 'rgb(85,84,91)',
    top: -1,
    paddingBottom: responsiveFontSize(1),
  },

  priceWrapperText1: {
    fontSize: FONT_SIZE.x7Large,
    fontFamily: Fonts.bold,
    color: Colors.white,
    marginTop: responsiveHeight(5.5),
  },
  priceWrapperText2: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(80),
    marginVertical: responsiveHeight(1.8),
    alignSelf: 'center',
    textAlign: 'center',
  },
  cashPayment: {fontSize: FONT_SIZE.large},
  triangle: {
    width: 0,
    height: 0,
    borderStyle: 'solid',
    borderLeftWidth: responsiveFontSize(3),
    borderRightWidth: responsiveFontSize(3),
    borderBottomWidth: responsiveFontSize(3),
    borderTopColor: 'red',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: 'rgb(85,84,91)',
    transform: [{rotate: '180deg'}],
    alignSelf: 'center',
    position: 'absolute',
    zIndex: 10,
  },
  middleText: {
    marginLeft: '5%',
  },
  valuesContainer: {
    paddingTop: '10%',
    bottom: responsiveFontSize(1),
  },

  flatList: {paddingHorizontal: '3%'},
  columnWrapperStyle: {flex: 1},
  rangeView: {
    backgroundColor: '#272727',
    ...CARDBORDERRADIUS,
    margin: responsiveWidth(2),
    marginBottom: responsiveHeight(1.5),
    overflow: 'hidden',
  },
  dataWrapper: {
    borderTopLeftRadius: responsiveHeight(2),
    borderTopRightRadius: responsiveHeight(2),
    padding: responsiveHeight(0.5),
    backgroundColor: 'rgb(85,84,91)',
  },
  picker: {
    paddingHorizontal: '5%',
    backgroundColor: 'transparent',
    marginVertical: '5%',
  },

  getStartedButton: {
    marginTop: responsiveFontSize(5),
    backgroundColor: Colors.primaryButton,
    width: '93%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  getStartedButtonDisabled: {
    marginTop: responsiveFontSize(5),
    backgroundColor: Colors.dimWhite,
    alignSelf: 'center',
    width: '93%',
    // alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  getStartedButtonText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
  },

  lockedButton: {
    backgroundColor: Colors.favorite,
  },

  calculatorRow: {
    flexDirection: 'row',
    marginBottom: '1%',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
  calculatorRowLeftText: {
    fontSize: FONT_SIZE.large,
    color: Colors.white,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
  apr: {
    textTransform: 'uppercase',
  },
  dottedLineView: {flex: 1, overflow: 'hidden', marginHorizontal: '2%'},
  dottedLine: {
    position: 'absolute',
    width: '150%',
    fontSize: FONT_SIZE.extraSmall,
    lineHeight: FONT_SIZE.large,
    color: Colors.primaryBorderColor,
  },
  estTradeValue: {
    fontSize: responsiveFontSize(1.7),
    color: Colors.white,
    fontFamily: Fonts.regular,
  },
  calculatorRowRightText: {
    fontSize: FONT_SIZE.large,
    textAlign: 'right',
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginRight: responsiveWidth(1),
  },
  equifaxTooltipWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentTypeDetail: {
    width: responsiveWidth(80),
    alignSelf: 'center',
    lineHeight: responsiveHeight(2),
    marginBottom: 0,
  },
  cashDownTextInputViewWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',

    width: '90%',
    justifyContent: 'space-between',
  },
  modalTitleStyle: {textAlign: 'center'},
  bottomView: {
    width: responsiveWidth(90),
    height: responsiveHeight(14),
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#272727',
    marginBottom: responsiveHeight(1),
    borderBottomLeftRadius: responsiveHeight(3),
    borderBottomRightRadius: responsiveHeight(3),
  },
  cashDownMinus: {
    flexDirection: 'row',
    alignItems: 'center',
    color: Colors.white,
    fontSize: responsiveFontSize(2.5),
  },

  claimAmmount: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: '5%',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.greyText,
    ...BORDERRADIUS,
    backgroundColor: Colors.primaryBgColor,
  },
  dollar: {
    color: Colors.white,
    marginHorizontal: responsiveWidth(1),
  },
  textInput: {
    fontSize: responsiveFontSize(1.3),
    color: Colors.lightYellow,
    width: responsiveWidth(20),
  },

  textInputView: {
    lineHeight: responsiveHeight(3),
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors.transparent,
    borderColor: Colors.darkGrayNew,
    height: responsiveHeight(4.5),
  },

  separator: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: '5%',
    backgroundColor: Colors.transparent,
  },
  buttonComponentContainer: {
    width: '90%',
    alignSelf: 'center',
  },
  iconWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonComponentIcon: {
    height: responsiveFontSize(5),
    width: responsiveFontSize(5),
    marginRight: '3%',
  },
  buttonComponentText: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.6),
    flex: 1,
  },
  btn: {
    width: responsiveWidth(90),
    height: responsiveFontSize(12),
    alignItems: 'center',
    backgroundColor: Colors.secondaryButtonDark,
    ...BORDERRADIUS,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  btnText: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.small,
  },
  buttonTitle: {
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    fontSize: responsiveFontSize(1.5),
  },

  buttonInComponent: {
    backgroundColor: Colors.primaryButtonDark,
    marginVertical: '5%',
    ...BORDERRADIUS,
  },

  tradePurchase: {paddingVertical: '10%', marginHorizontal: '10%'},

  button: {
    width: '90%',
    backgroundColor: Colors.primaryLight,
    alignSelf: 'center',
    ...BORDERRADIUS,
    height: responsiveFontSize(7),
    marginVertical: responsiveFontSize(0.2),
  },
});

export default Calculator;
