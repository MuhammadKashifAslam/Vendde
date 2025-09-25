import {DamageItem} from './Vehicle_types';
import {ReduxValues} from '../ReduxValues';
interface bundles extends ReduxValues {
  id: number;
  protectionPlanType: number;
  sku: string;
  name: string;
  price: number;
  description: null;
  mediaLink: null;
  imageUrl: null;
  bodyTypePickListId: number;
  bodyTypePickListDetailIds: null;
  productIds: Array<ids>;
  isPlanSelected: false;
  isBundleProductSelected: false;
  scheduledPayment: number;
  coverageDistanceStr: string;
  coverageDurationStr: string;
  milageRangeStr: string;
  discountPercentStr: number;
  taxRateStr: number;
  paymentType: string;
  isAlwaysIncluded: string;
  products: string;
}

interface ids {}
export interface Fee_Type {
  id: number;
  protectionPlanType: number;
  sku: string;
  name: string;
  price: number;
  description: string;
  mediaLink: string;
  imageUrl: string;
  bodyTypePickListId: number;
  bodyTypePickListDetailIds: Array<number>;
  productIds: any;
  isPlanSelected: boolean;
  isBundleProductSelected: boolean;
  scheduledPayment: any;
  coverageDistanceStr: string;
  coverageDurationStr: string;
  milageRangeStr: string;
  discountPercentStr: string;
  taxRateStr: string;
  paymentType: any;
  isAlwaysIncluded: boolean;
  products: any;
}

export interface calculator_Type {
  vehiclePrice: number;
  protectionPlans: number;
  chosenExtras: number;
  cosmeticRepair: number;
  fees: number;
  subtotal: number;
  ppsa: number;
  tax: number;
  taxedTotal: number;
  taxTitleReg: number;
  cashdown: number;
  tradeValue: number;
  lienAmount: number;
  netTrade: number;
  netDown: number;
  amountFinanced: number;
  term: number;
  apr: number;
  paymentFrequency: number;
  perPayment: number;
  financeCharge: number;
  totalPayment: number;
  selectedTab: number;
  financeFeeTax: number;
  cashFeeTax: number;
  ppsaFee: number;
  financeFeeTotal: number;
  cashFeeTotal: number;
  essentials: number;
}
export interface ProtectionPlan_types {
  getProtectionPlanForBOS: ReduxValues;
  getProtectionPlans: ReduxValues;
  setProtectionPlan: ReduxValues;
  cosmeticRepaiars: number;
  fixedDeclarationList: Array<DamageItem>;
  savedDamagedGarageId: number;
  savedProtectionGarageId: number;
  accessoriesTotalPrice: number;
  totalPrice: number;
  bundles: Array<bundles>;
  products: Array<bundles>;
  fees: Array<Fee_Type>;
  merge: any;
  accessoriesPrice: number;
  count: number;
  totalFees:number,
  calculatorValues: calculator_Type;
}
