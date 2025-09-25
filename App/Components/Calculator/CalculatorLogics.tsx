// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {IvehicleData} from '../../Models/IvehicleData';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {Fee_Type} from '../../Models/ReduxModels/ProtectionPlan_types';
import {PAYMENT_FREQUENCY} from '../../Utilities';

const calculatePerPayment = (
  af: number,
  apr: number,
  t: number,
  frequency: string | number,
) => {
  let ans = 0;

  if (frequency === PAYMENT_FREQUENCY.monthly || frequency === 12) {
    let upperValue = af * (apr / 12);
    let lowerValue = 1 - Math.pow(1 + apr / 12, -t);
    ans = upperValue / lowerValue;
  } else if (frequency === PAYMENT_FREQUENCY.biWeekly || frequency === 26) {
    let upperValue = af * (apr / 26);
    let lowerValue = 1 - Math.pow(1 + apr / 26, -26 * (t / 12));
    ans = upperValue / lowerValue;
  } else if (frequency === PAYMENT_FREQUENCY.weekly || frequency === 52) {
    let upperValue = af * (apr / 52);
    let lowerValue = 1 - Math.pow(1 + apr / 52, -52 * (t / 12));
    ans = upperValue / lowerValue;
  }
  return parseFloat(ans.toFixed(2));
};

const getVehiclePrice = (item: IvehicleData) => {
  return item?.totalPrice || item?.listingPrice || item?.approvedPrice;
  /*
  vehicleForTrade &&
    vehicleForTrade.data &&
    vehicleForTrade.data.garageValuation
    ? vehicleForTrade.data.garageValuation.tradeInEstimatedPrice
    : item?.listingPrice;
   */
};

// calculateGarageFeeAmount(){

//   let filteredFinanceFees = this.planFees.filter(x => x.sku != 'VNDE-PPSA');
//   this.financeFeeTotal = (filteredFinanceFees.reduce((acc, val) => acc += val.price, 0));

//   let filteredFinanceTaxedFees =  this.planFees.filter(x => x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL');
//   let financeFeesPriceForTax = (filteredFinanceTaxedFees.reduce((acc, val) => acc += val.price, 0));
//   this.financeFeeTax = parseFloat((financeFeesPriceForTax * this.provinceBasedTax / 100).toFixed(2));

//   let filteredCashFees = this.planFees.filter(x => x.sku != 'VNDE-PPSA' && x.sku != 'VNDE-ADMIN');
//   this.cashFeeTotal = (filteredCashFees.reduce((acc, val) => acc += val.price, 0));

//   let filteredCashTaxedFees =  this.planFees.filter(x => x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL');
//   let cashFeesPriceForTax = (filteredCashTaxedFees.reduce((acc, val) => acc += val.price, 0));
//   this.cashFeeTax = parseFloat((cashFeesPriceForTax * this.provinceBasedTax / 100).toFixed(2));
// }

// old const getAllFees = (
//   feesList: Array<Fee_Type> = [],
//   provinceBasedTax: number = 0,
//   term = 0
// ) => {
//   let financeFeeTax = 0;
//   let cashFeeTotal = 0;
//   let cashFeeTax = 0;
//   let ppsaFee = (84 + 8 * (term / 12)) * 1.13;
//   let financeFeeTotal = 0;

//   feesList = feesList.filter((x) => x.sku !== 'VNDE-PPSA');
//   // let p = 0;
//   // feesList.forEach((element) => {

//   //   p += element.price;
//   // });
//   let list = [
//     {
//       sku: 'VNDE-CF',
//       price: 59,
//     },
//     {
//       sku: 'VNDE-RECON',
//       price: 199,
//     },
//     {
//       sku: 'VNDE-FUEL',
//       price: 59,
//     },
//     {
//       sku: 'VNDE-OMVIC',
//       price: 10,
//     },
//     {
//       sku: 'VNDE-ADMIN',
//       price: 499,
//     },
//     {
//       sku: 'VNDE-PPSA',
//       price: 21,
//     },
//     {
//       sku: 'VNDE-DELIVERY',
//       price: 30,
//     },
//   ];
//   // if (ppsaFee === 0 || ppsaFee === null) {
//   //   let planFees = feesList.find((x) => x.sku === 'VNDE-PPSA');
//   //   if (planFees != undefined && planFees != null) {
//   //     ppsaFee = 149;
//   //     //feesList.find((x) => x.sku === 'VNDE-PPSA').price;
//   //   }
//   // } after dynamic ppsa commented it

//   // let filteredFinanceFees = feesList.filter((x) => x.sku != 'VNDE-PPSA');
//   financeFeeTotal = feesList.reduce((acc, val) => (acc += val.price), 0);
//   let financeFee = financeFeeTotal;
//   financeFeeTotal += ppsaFee;
//   let filteredFinanceTaxedFees = feesList.filter(
//     (x) => x.sku === 'VNDE-RECON' || x.sku === 'VNDE-ADMIN'
//   );

//   let financeFeesPriceForTax = filteredFinanceTaxedFees.reduce(
//     (acc, val) => (acc += val.price),
//     0
//   );

//   financeFeeTax = parseFloat(
//     (financeFeesPriceForTax * provinceBasedTax).toFixed(2)
//   );

//   let filteredCashFees = feesList.filter(
//     (x) => x.sku != 'VNDE-PPSA' && x.sku != 'VNDE-ADMIN'
//   );
//   cashFeeTotal = filteredCashFees.reduce((acc, val) => (acc += val.price), 0);

//   let filteredCashTaxedFees = feesList.filter((x) => x.sku === 'VNDE-RECON');
//   let cashFeesPriceForTax = filteredCashTaxedFees.reduce(
//     (acc, val) => (acc += val.price),
//     0
//   );
//   cashFeeTax = parseFloat((cashFeesPriceForTax * provinceBasedTax).toFixed(2));
//   return {
//     financeFeeTax: financeFeeTax,
//     cashFeeTotal: cashFeeTotal,
//     cashFeeTax: cashFeeTax,
//     ppsaFee: ppsaFee,
//     financeFeeTotal: financeFeeTotal,
//     financeFee,
//   };
// };

const getAllFees = (
  feesList: Array<Fee_Type> = [],
  provinceBasedTax: number = 0,
  term = 0,
  usedInPipeLine = false,
  selectedTab
) => {
  let filteredFinanceFees;
  let cashFeesPriceForTax;
  let filteredCashTaxedFees;
  let financeFeesPriceForTax;
  let filteredFinanceTaxedFees;
  let financeFeeTax = 0;
  let filteredCashFees;
  let financeFee;
  let cashFeeTotal = 0;
  let cashFeeTax = 0;
  let ppsaFee = selectedTab === 1 ? (84 + 8 * (term / 12)) * 1.13 : 0;
  let financeFeeTotal = 0;
  let deliveryFee = feesList.find((x) => x.sku === 'VNDE-DELIVERY');
  deliveryFee = deliveryFee?.price;

  if (usedInPipeLine) {
    feesList = feesList.filter((x) => x.isPlanSelected === true);
  }
  let list = [
    {
      sku: 'VNDE-CF',
      price: 59,
    },
    {
      sku: 'VNDE-RECON',
      price: 199,
    },
    {
      sku: 'VNDE-FUEL',
      price: 59,
    },
    {
      sku: 'VNDE-OMVIC',
      price: 10,
    },
    {
      sku: 'VNDE-ADMIN',
      price: 499,
    },
    {
      sku: 'VNDE-PPSA',
      price: 21,
    },
    {
      sku: 'VNDE-DELIVERY',
      price: 30,
    },
  ];

  //   financeFeeTotal = feesList.reduce((acc, val) => (acc += val.price), 0);
  //   financeFee = financeFeeTotal;
  //   financeFeeTotal += ppsaFee;
  //   filteredFinanceTaxedFees = feesList.filter(
  //     (x) =>
  //       x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL'
  //   );

  //   financeFeesPriceForTax = filteredFinanceTaxedFees.reduce(
  //     (acc, val) => (acc += val.price),
  //     0
  //   );

  //   financeFeeTax = parseFloat(
  //     (financeFeesPriceForTax * provinceBasedTax).toFixed(2)
  //   );

  //   filteredCashFees = feesList.filter(
  //     (x) => x.sku !== 'VNDE-PPSA' && x.sku !== 'VNDE-ADMIN'
  //   );
  //   cashFeeTotal = filteredCashFees.reduce((acc, val) => (acc += val.price), 0);

  // filteredCashTaxedFees = feesList.filter(
  //     (x) =>
  //       x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL'
  //   );

  // cashFeesPriceForTax = filteredCashTaxedFees.reduce(
  //     (acc, val) => (acc += val.price),
  //     0
  //   );
  //   cashFeeTax = parseFloat((cashFeesPriceForTax * provinceBasedTax).toFixed(2));

  filteredFinanceFees = feesList.filter((x) => x.sku !== 'VNDE-PPSA');
  financeFeeTotal = filteredFinanceFees.reduce(
    (acc, val) => (acc += val.price),
    0
  );

  financeFeeTotal += ppsaFee;

  filteredFinanceTaxedFees = feesList.filter(
    (x) =>
      x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL'
  );
  financeFeesPriceForTax = filteredFinanceTaxedFees.reduce(
    (acc, val) => (acc += val.price),
    0
  );
  financeFeeTax = parseFloat(
    (financeFeesPriceForTax * provinceBasedTax).toFixed(2)
  );
  filteredCashFees = feesList.filter(
    (x) => x.sku !== 'VNDE-PPSA' && x.sku !== 'VNDE-ADMIN'
  );
  cashFeeTotal = filteredCashFees.reduce((acc, val) => (acc += val.price), 0);

  filteredCashTaxedFees = feesList.filter(
    (x) =>
      x.sku === 'VNDE-INSPCT' || x.sku === 'VNDE-CF' || x.sku === 'VNDE-FUEL'
  );
  cashFeesPriceForTax = filteredCashTaxedFees.reduce(
    (acc, val) => (acc += val.price),
    0
  );
  cashFeeTax = parseFloat((cashFeesPriceForTax * provinceBasedTax).toFixed(2));
  let result = {
    financeFeeTax: financeFeeTax,
    cashFeeTotal: cashFeeTotal,
    cashFeeTax: cashFeeTax,
    ppsaFee: ppsaFee,
    financeFeeTotal: financeFeeTotal,
    financeFee,
    deliveryFee,
  };

  return result;
};

const getPPSA = (feesList: Array<Fee_Type>) => {
  let ppsaFee;
  let planFees = feesList.find((x) => x.sku === 'VNDE-PPSA');
  if (planFees != undefined && planFees != null) {
    ppsaFee = feesList.find((x) => x.sku === 'VNDE-PPSA').price;
  }
  return ppsaFee;
};

const getTaxAmount = () => {
  return 100;
};

const getCalculatorValues = (
  {
    item,
    fees,
    provinceBasedTax,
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
    isTaxExcempted,
  },
  usedInPipeLine
) => {
  let vehiclePricePriceLocal = getVehiclePrice(item);
  let allFees = getAllFees(
    fees,
    provinceBasedTax,
    term,
    usedInPipeLine,
    selectedTab
  );

  let {
    financeFeeTax,
    cashFeeTax,
    ppsaFee,
    financeFeeTotal,
    financeFee,
    cashFeeTotal,
    deliveryFee,
  } = allFees;
  // let localFee = selectedTab === 1 ? financeFeeTax : cashFeeTax;
  let essentials = parseFloat(
    (selectedTab === 1 ? financeFeeTotal : cashFeeTotal).toFixed(2)
  );
  let essentialsTax = selectedTab === 1 ? financeFeeTax : cashFeeTax;

  let protectionPlanAmountUsed = usedInPipeLine
    ? protectionPlanAmount
    : calculatePerPayment(
        protectionPlanAmount,
        apr / 100,
        term,
        paymentFrequency
      );
  let choosenAccesAmountUsed = usedInPipeLine
    ? accessoriesAmount
    : calculatePerPayment(accessoriesAmount, apr / 100, term, paymentFrequency);
  let cosmeticRepaiarAmountUsed = usedInPipeLine
    ? cosmeticRepaiarAmount
    : calculatePerPayment(
        cosmeticRepaiarAmount,
        apr / 100,
        term,
        paymentFrequency,
        true
      );

  let subTotal =
    vehiclePricePriceLocal +
    protectionPlanAmount +
    accessoriesAmount +
    cosmeticRepaiarAmount +
    essentials;
  let tax = !isTaxExcempted
    ? (subTotal - essentials) * provinceBasedTax + essentialsTax
    : 0;
  if (tradeIn && !isTaxExcempted) {
    tax -= tradeIn * provinceBasedTax;
  }
  //tradeIn TODO:
  let taxedTotal = tax + subTotal;
  let taxTitleRegLocal = essentials + tax;
  //let taxTitleRegLocal = Math.round((essentials + tax) * 100) / 100;

  // let taxTitleRegLocal = essentials + tax;

  let netTrade = tradeIn - lienAmount;
  let netDown = cashdown + netTrade;
  let amountFinancedLocal = parseFloat((taxedTotal - netDown).toFixed(2));

  let perPayment = calculatePerPayment(
    amountFinancedLocal,
    apr / 100,
    term,
    paymentFrequency,
    true
  );
  let taxTitleRegLocalDisplay = parseFloat(taxTitleRegLocal || 0);
  let perPaymentDisplay = perPayment.toFixed(2);

  let amountFinancedLocalDisplay = Math.ceil(amountFinancedLocal);
  let paymentFrequencyNew =
    paymentFrequency === PAYMENT_FREQUENCY.monthly || paymentFrequency === 12
      ? 12
      : paymentFrequency === PAYMENT_FREQUENCY.biWeekly ||
        paymentFrequency === 26
      ? 26
      : 52;
  let financeCharge =
    paymentFrequencyNew === 12
      ? perPayment * term - amountFinancedLocal
      : perPayment * (paymentFrequencyNew * (term / 12)) - amountFinancedLocal;

  financeCharge = parseFloat(financeCharge.toFixed(2));
  let totalPayment =
    selectedTab === 1
      ? amountFinancedLocal + financeCharge
      : amountFinancedLocal;

  let calculator = {
    vehiclePrice: vehiclePricePriceLocal,
    protectionPlans: protectionPlanAmountUsed,
    protectionPlanPer: calculatePerPayment(
      protectionPlanAmount,
      apr / 100,
      term,
      paymentFrequency
    ),
    damagesPer: calculatePerPayment(
      cosmeticRepaiarAmount,
      apr / 100,
      term,
      paymentFrequency,
      true
    ),
    accessoriesPer: calculatePerPayment(
      accessoriesAmount,
      apr / 100,
      term,
      paymentFrequency
    ),
    chosenExtras: choosenAccesAmountUsed,
    cosmeticRepair: cosmeticRepaiarAmountUsed,
    protectionPlansFull: protectionPlanAmount,
    chosenExtrasFul: accessoriesAmount,
    cosmeticRepairFull: cosmeticRepaiarAmount,
    fees: essentials,
    subTotal: subTotal,
    ppsa: ppsaFee,
    tax: tax,
    taxRate: provinceBasedTax * 100,
    taxedTotal: taxedTotal,
    isExemptionCheck: isTaxExcempted,
    taxTitleReg: taxTitleRegLocalDisplay,
    cashdown: cashdown,
    tradeValue: tradeIn,
    lienAmount: lienAmount,
    netTrade: netTrade,
    netDown: netDown,
    amountFinanced: amountFinancedLocal,
    term: term,
    apr: apr,
    paymentFrequency: paymentFrequency,
    perPayment: perPayment,
    financeCharge: financeCharge,
    totalPayment: totalPayment,
    selectedTab: selectedTab,

    financeFeeTax: financeFeeTax,
    cashFeeTax: cashFeeTax,
    ppsaFee: ppsaFee,
    financeFeeTotal: financeFeeTotal - ppsaFee,
    // financeFeeTotal: financeFee,
    cashFeeTotal: cashFeeTotal,
    essentials: essentials,
    vehiclePricePriceLocal: vehiclePricePriceLocal,
    amountFinancedLocalDisplay: amountFinancedLocalDisplay,
    perPaymentDisplay: perPaymentDisplay,
    taxTitleRegLocalDisplay: taxTitleRegLocalDisplay,
    deliveryFee: deliveryFee,
  };
  // __DEV__ && console.log(JSON.stringify(calculator, null, 8));
  return calculator;
};

const getTermValues = (year) => {
  let termCriteria = [
    {
      from: 2021,
      to: new Date().getFullYear(),
      min: 12,
      max: 96,
      default: 96,
    },
    {
      from: 2018,
      to: 2020,
      min: 12,
      max: 84,
      default: 84,
    },

    {
      from: 2016,
      to: 2017,
      min: 12,
      max: 72,
      default: 72,
    },
    {
      from: 2015,

      min: 12,
      max: 60,
      default: 60,
    },
    {
      from: 2014,

      min: 12,
      max: 48,
      default: 48,
    },
    {
      from: 2013,

      min: 12,
      max: 36,
      default: 36,
    },
    {
      from: 1980,
      to: 2012,
      min: 12,
      max: 24,
      default: 24,
    },
  ];

  let selectedTermCriteria = {};

  for (const item of termCriteria) {
    if (year >= item?.from) {
      if (item?.to && year <= item?.to) {
        selectedTermCriteria = item;
        return selectedTermCriteria;
      } else {
        selectedTermCriteria = item;
        return selectedTermCriteria;
      }
    }
  }
};

export {
  calculatePerPayment,
  getTaxAmount,
  getVehiclePrice,
  getAllFees,
  getPPSA,
  getCalculatorValues,
  getTermValues,
};
