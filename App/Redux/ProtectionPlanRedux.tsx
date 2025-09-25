import {cloneDeep} from '../Utilities';
import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {ProtectionPlan_types} from '../Models/ReduxModels/ProtectionPlan_types';

import {getBundleList} from '../Utilities';
/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  getProtectionPlanForBOSRequest: ['payload'],
  getProtectionPlanForBOSSuccess: ['data'],
  getProtectionPlanForBOSFailure: null,
  setProtectionPlanRequest: ['payload', 'items', 'onSuccess'],
  setProtectionPlanSuccess: ['data', 'totalPrice'],
  setProtectionPlanFailure: null,
  getProtectionPlansRequest: ['payload'],
  getProtectionPlansSuccess: ['data'],
  getProtectionPlansFailure: null,
  changedFixedList: ['damagedItem'],
  clearFixedDamagedData: ['clearSelectedData'],
  saveCalculatorValuesLocally: ['data'],
});

export const ProtectionPlanTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  getProtectionPlanForBOS: {
    bundles: null,
    error: null,
    payload: null,
    remainingProductList: [],
    totalPrice: 0,
    loading: false,
  },

  //initial state
  getProtectionPlans: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  setProtectionPlan: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  bundles: [],
  products: [],
  fees: [],
  totalPrice: 0,
  accessoriesTotalPrice: 0,
  accessoriesPrice: 0,
  totalFees: 0,
  count: 0,
  cosmeticRepaiars: 0,
  fixedDeclarationList: [],
  savedDamagedGarageId: -1,
  savedProtectionGarageId: -1,
  calculatorValues: null,
});

/* ------------- Selectors ------------- */

export const ProtectionPlanSelectors = {
  getProtectionPlanForBOS: (state: ProtectionPlan_types) =>
    state.getProtectionPlanForBOS,

  getProtectionPlans: (state: ProtectionPlan_types) => state.getProtectionPlans,
  setProtectionPlan: (state: ProtectionPlan_types) => state.setProtectionPlan,
  cosmeticRepaiars: (state: ProtectionPlan_types) => state.cosmeticRepaiars,
  fixedDeclarationList: (state: ProtectionPlan_types) =>
    state.fixedDeclarationList,

  savedDamagedGarageId: (state: ProtectionPlan_types) =>
    state.savedDamagedGarageId,
  savedProtectionGarageId: (state: ProtectionPlan_types) =>
    state.savedProtectionGarageId,
};

export const getProtectionPlanForBOSRequest = (
  state: ProtectionPlan_types,
  {payload}
) => {
  return state.merge({
    getProtectionPlanForBOS: {
      ...state.getProtectionPlanForBOS,
      loading: true,
      payload: payload,
    },
  });
};

const filterData = (list) => {
  let filteredList = list.filter((item, index) => {
    return item.isBundleProductSelected || item.isPlanSelected;
  });
  return filteredList;
};

export const getProtectionPlanForBOSSuccess = (
  state: ProtectionPlan_types,
  {data}
) => {
  let purchasePrice = [
    {
      text: 'Lien Check (Trade In)',
      value: `${data?.lienAmount || 0}`,
      name: 'lienAmount',
    },
    {
      text: 'Trade In Allowance',
      value: `${data?.estimatedTradinInPrice || 0}`,
      name: 'estimatedTradinInPrice',
    },
    {
      text: 'Taxes (Ontario)',
      value: `${data?.provinceBasedTaxAmount || 0}`,
      name: 'provinceBasedTaxAmount',
    },
    {
      text: 'Cash Down',
      value: '$0',
      name: 'cashDown',
    },
    {
      text: 'Service Fee Not Payable By Cash Customers',
      value: 0,
      name: 'Service Fee Not Payable By Cash Customers',
    },
  ];
  let bundles = data?.bundlesList || [];
  let product = data?.productsList || [];
  let fees = data?.feesList ? [...data?.feesList] : [];
  let combineList = [...bundles];
  let total = 0;

  bundles = filterData(bundles);
  product = filterData(product);

  let remainingProductList = product;

  bundles = getBundleList(bundles, product);

  bundles.forEach((item) => {
    item.productIds.forEach((id) => {
      let productItem = remainingProductList.find((y) => y.id === id);
      if (productItem) {
        let productIndex = remainingProductList.indexOf(productItem);
        if (productIndex > -1) {
          remainingProductList.splice(productIndex, 1);
        }
      }
    });
  });
  combineList = [...combineList, ...remainingProductList];
  let price = 0;

  combineList.forEach((item) => {
    price = item.price || 0;
    if (
      item.discountPercentStr !== '' &&
      !isNaN(parseFloat(item.discountPercentStr))
    ) {
      total += Math.round(
        price - price * (parseFloat(item.discountPercentStr) / 100)
      );
    } else {
      total += price || 0;
    }
  });

  return state.merge({
    getProtectionPlanForBOS: {
      ...state.getProtectionPlanForBOS,
      loading: false,
      bundles: bundles,
      fees: fees || [],
      remainingProductList: remainingProductList,
      totalPrice: total,
      error: null,
    },
  });
};

export const getProtectionPlanForBOSFailure = (state: ProtectionPlan_types) => {
  return state.merge({
    getProtectionPlanForBOS: {
      ...state.getProtectionPlanForBOS,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const getProtectionPlansRequest = (
  state: ProtectionPlan_types,
  {payload}
) => {
  return state.merge({
    savedProtectionGarageId: payload.garageId,
    getProtectionPlans: {
      ...state.getProtectionPlans,
      loading: true,
      payload: payload,
    },
  });
};

export const getProtectionPlansSuccess = (
  state: ProtectionPlan_types,
  {data}
) => {
  let bundles = data?.bundlesList || [];
  let product = data?.productsList || []; //A la Carte

  let fees = data?.feesList || [];
  let isFeesSelected = false;
  let newFees = [];
  fees.forEach((item, index) => {
    if (item.isPlanSelected) {
      isFeesSelected = true;
    }
  });
  if (!isFeesSelected) {
    fees.forEach((item, index) => {
      item.isPlanSelected = true;
      newFees.push(item);
    });
  } else {
    newFees = fees;
  }
  let combineList = [...bundles, ...product, ...newFees];
  let total = 0;
  let accTotal = 0;
  let totalFee = 0;
  combineList.forEach((item) => {
    if (item?.isPlanSelected) {
      if (item.protectionPlanType === 3) {
        totalFee += item?.price;
      } else if (item.protectionPlanType === 4) {
        accTotal += item?.scheduledPayment * 2;
      } else {
        if (
          item.discountPercentStr !== '' &&
          !isNaN(parseFloat(item.discountPercentStr))
        ) {
          total += Math.round(
            item.price -
              item.price * (parseFloat(item.discountPercentStr) / 100)
          );
        } else {
          total += item?.price;
        }
      }
    }
  });

  bundles = getBundleList(bundles, product);
  return state.merge({
    getProtectionPlans: {
      ...state.getProtectionPlans,
      loading: false,
      data: data,
      error: null,
    },
    bundles: bundles || [],
    products: product || [],
    fees: newFees || [],
    totalPrice: total,
    totalFees: totalFee,
    accessoriesTotalPrice: accTotal,
  });
};

export const getProtectionPlansFailure = (state: ProtectionPlan_types) => {
  return state.merge({
    getProtectionPlans: {
      ...state.getProtectionPlans,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setProtectionPlanRequest = (
  state: ProtectionPlan_types,
  {payload, items}
) => {
  if (items.isBundle) {
    let products: any = cloneDeep(state.products);
    let selectedBundles = [];
    let accPrice = 0;
    let count = 0;
    let accessories = 0;
    let totalFees = 0;
    products = products.map((item) => {
      item.isBundle = false;
      item.isBundleProductSelected = false;
      return item;
    });

    if (items?.productIds?.length) {
      items?.productIds?.map((item) => {
        products.map((filterItem) => {
          if (filterItem?.id === item) {
            filterItem.isPlanSelected = false;
            filterItem.isBundle = true;
            filterItem.isBundleProductSelected = true;

            selectedBundles.push(filterItem);
          }
        });
      });
    }
    let newProducts = [...new Set([...selectedBundles, ...products])].sort(
      (a, b) => (a.id < b.id ? -1 : 1)
    );
    newProducts.map((item, index) => {
      if (item?.isPlanSelected) {
        accPrice += item?.scheduledPayment * 2;
        if (item?.protectionPlanType === 4) {
          count++;
          accessories += item?.price;
        }
        if (item?.protectionPlanType === 3) {
          totalFees += item?.price;
        }
      }
    });

    return state.merge({
      bundles: payload,
      products: newProducts,
      totalPrice: items.price,
      accessoriesTotalPrice: accPrice,
      count: count,
      totalFees: totalFees || items.totalFees,
      accessoriesPrice: accessories,
    });
  }

  if (items.type === 2) {
    return state.merge({
      products: payload,
      totalPrice: items.price,
      accessoriesTotalPrice: items.accPrice,
      count: items.count,
      accessoriesPrice: items.accessoriesPrice,
    });
  }
  if (items.type === 3) {
    return state.merge({
      fees: payload,
      totalPrice: items.price,
      totalFees: items.totalFees,
      accessoriesTotalPrice: items.accPrice,
    });
  }

  if (!items.type) {
    return state.merge({
      setProtectionPlan: {
        ...state.setProtectionPlan,
        loading: true,
        payload: payload,
      },
    });
  }
};

export const setProtectionPlanSuccess = (
  state: ProtectionPlan_types,
  {data, totalPrice}
) => {
  return state.merge({
    setProtectionPlan: {
      ...state.setProtectionPlan,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const setProtectionPlanFailure = (state: ProtectionPlan_types) => {
  return state.merge({
    setProtectionPlan: {
      ...state.setProtectionPlan,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const changedFixedList = (
  state: ProtectionPlan_types,
  {damagedItem}
) => {
  let list = [...state.fixedDeclarationList];
  let cosmeticRepaiarsPrice: any = state.cosmeticRepaiars;
  let foundOnIndex = -1;
  let found = list.find((item, index) => {
    if (item.id === damagedItem.id) {
      foundOnIndex = index;
    }
    return item.id === damagedItem.id;
  });

  if (found) {
    list.splice(foundOnIndex, 1);
    cosmeticRepaiarsPrice -=
      damagedItem.estimatedAmount ||
      damagedItem.damageDeclarationTypes.defaultCost;
  } else {
    cosmeticRepaiarsPrice +=
      damagedItem.estimatedAmount ||
      damagedItem.damageDeclarationTypes.defaultCost;
    list.push(damagedItem);
  }

  return state.merge({
    fixedDeclarationList: list,
    cosmeticRepaiars: cosmeticRepaiarsPrice,
    savedDamagedGarageId: damagedItem.garageId,
  });
};

export const clearFixedDamagedData = (
  state: ProtectionPlan_types,
  {clearSelectedData}
) => {
  return state.merge({
    fixedDeclarationList: INITIAL_STATE.fixedDeclarationList,
    cosmeticRepaiars: INITIAL_STATE.cosmeticRepaiars,
    savedDamagedGarageId: INITIAL_STATE.savedDamagedGarageId,
    ...(clearSelectedData
      ? {
          savedProtectionGarageId: INITIAL_STATE.savedProtectionGarageId,
          totalPrice: 0,
          accessoriesTotalPrice: 0,
          accessoriesPrice: 0,
          totalFees: 0,
          count: 0,
          cosmeticRepaiars: 0,

          calculatorValues: null,
        }
      : null),
  });
};

export const saveCalculatorValuesLocally = (
  state: ProtectionPlan_types,
  {data}
) => {
  return state.merge({
    calculatorValues: data,
  });
};

export const reducer = createReducer(INITIAL_STATE, {
  [Types.GET_PROTECTION_PLANS_REQUEST]: getProtectionPlansRequest,
  [Types.GET_PROTECTION_PLANS_SUCCESS]: getProtectionPlansSuccess,
  [Types.GET_PROTECTION_PLANS_FAILURE]: getProtectionPlansFailure,

  [Types.SET_PROTECTION_PLAN_REQUEST]: setProtectionPlanRequest,
  [Types.SET_PROTECTION_PLAN_SUCCESS]: setProtectionPlanSuccess,
  [Types.SET_PROTECTION_PLAN_FAILURE]: setProtectionPlanFailure,

  [Types.GET_PROTECTION_PLAN_FOR_BOS_REQUEST]: getProtectionPlanForBOSRequest,
  [Types.GET_PROTECTION_PLAN_FOR_BOS_SUCCESS]: getProtectionPlanForBOSSuccess,
  [Types.GET_PROTECTION_PLAN_FOR_BOS_FAILURE]: getProtectionPlanForBOSFailure,
  [Types.CHANGED_FIXED_LIST]: changedFixedList,

  [Types.CLEAR_FIXED_DAMAGED_DATA]: clearFixedDamagedData,
  [Types.SAVE_CALCULATOR_VALUES_LOCALLY]: saveCalculatorValuesLocally,
});
