import {IvehicleData} from '../IvehicleData';
import {ReduxValues} from '../ReduxValues';
import {vehiclesMetaData} from '../VehicleMetaData_Types';
interface getCarFax extends ReduxValues {
  data: Array<getCarFaxItem>;
}
interface getCarFaxItem {
  BadgeName: string;
  BadgeType: number;
  BadgeImageUrl: string;
}
interface getMarketPlaceDetailByGarageId extends ReduxValues {
  data: IvehicleData;
}
interface CarDetailShow {
  GarageCarDetailShow: boolean;
  FavouriteCarDetailShow: boolean;
  ListedCarDetailShow: boolean;
  SoldPurchaseCarDetailShow: boolean;
}

interface addVehicleFrom {
  data: string;
}

interface addVehicleStep extends ReduxValues {
  data: IvehicleData;
  error: any;
  payload: any;
  loading1: boolean;
  loading2: boolean;
  loading3: boolean;
  loading4: boolean;
  loading5: boolean;
  loading6: boolean;
  loading7: boolean;
  addVehicleDataChanged: any;
}
export interface DamageItem {
  id: number;
  garageId: number;
  damageDeclarationTypeId: number;
  description: string;
  imageUrl: string;
  garageSideId: string;
  x_Coordinates: number;
  y_Coordinates: number;
  estimatedAmount: any;
  defaultCost: number;
  isPaid: any;
  tobeFixed: any;
  garage: any;
  damageDeclarationTypes: {
    id: number;
    name: string;
    abbreviation: string;
    defaultCost: number;
    garageDamageDeclaration: any;
  };
  name: string;
  abbreviation: string;
  isDeleted: false;
  createdBy: number;
  updatedBy: any;
  createdDate: string;
  updatedDate: any;
  /**
   * i added it for my own logic
   */

  isFixed: boolean;
}
export interface getDamageDeclarationByGarageId extends ReduxValues {
  data: Array<DamageItem>;
}

interface getGarageDisclousure extends ReduxValues {
  vehicleModalData: {
    code: number;
    message: string;
    result: {
      garageDisclosureId: number;
      garageId: number;
      purchaseDate: string;
      purchasePrice: number;
      purchaseFrom: string;
      paymentFrequency: null;
      paymentAmount: number;
      financeRate: number;
      isActive: boolean;
      vehicleFullyPaid: boolean;
      lienAmount: number;
      isDeleted: boolean;
      createdBy: null;
      updatedBy: number;
      createdDate: string;
      updatedDate: string;
    };
    listResult: null;
    isSuccess: boolean;
  };
}

export interface Vehicle {
  addVehicleDataChanged: boolean;
}

export interface Vehicle_types {
  damageDeclarationToBeFixed: ReduxValues;
  getCarFaxReport: ReduxValues;
  getCarFax: getCarFax;
  isDeliveryCheck: boolean;
  getCalculatorValues: ReduxValues;
  getMuversDetailById: ReduxValues;
  getMarketPlaceDetailByGarageId: getMarketPlaceDetailByGarageId;
  getGarageItem: ReduxValues;
  addVehicleFrom: addVehicleFrom;
  saveOrderFunnel: ReduxValues;
  vehicle_Data: IvehicleData;
  vehicleHistory: ReduxValues;
  getGarageDisclousure: getGarageDisclousure;
  LetsRollMuver: ReduxValues;
  addGarageDisclousure: ReduxValues;
  addVehicleAngelImages: ReduxValues;
  toggleFavorite: ReduxValues;
  reloadMarketPlace: ReduxValues;
  reloadGarage: ReduxValues;
  addVehicleStep: addVehicleStep;
  GetValuation: ReduxValues;
  addGarageItem: ReduxValues;
  addVehicle: ReduxValues;
  carOverLaysGlobal: IvehicleData['garageImages'];
  getAllPhotos: ReduxValues;
  marketPlaceListing: ReduxValues;
  marketPlaceMuvers: ReduxValues;
  filtersPayLoad: ReduxValues;
  appliedFilters: ReduxValues;
  reviewListing: ReduxValues;
  muverDetails: ReduxValues;
  getVehicleData: ReduxValues;
  documentsUpload: ReduxValues;
  vehicleMetaData: vehiclesMetaData;
  muverFilterPayLoad: ReduxValues;
  muverAppliedFilters: any;
  myVehicleForTrade: ReduxValues;
  vehicleForTrade: ReduxValues;
  tradeStep: ReduxValues;
  garageValuation: ReduxValues;
  getVehicleMetaData: ReduxValues;
  addGaragePayment: ReduxValues;
  CarDetailShow: CarDetailShow;
  getMarketPlaceStatistic: ReduxValues;
  BookTestDrive: ReduxValues;
  isReviewVehicle: ReduxValues;
  getDamageList: ReduxValues;
  saveDamageDeclaration: ReduxValues;
  getDamageDeclarationByGarageId: getDamageDeclarationByGarageId;
  removeDamagePoint: ReduxValues;
  getCheckListData: ReduxValues;
  changeCheckListStatus: ReduxValues;
  saveCheckList: ReduxValues;
  GetOrderFunnelByGarageAndFunnelType: ReduxValues;
  marketCheckValueRange: ReduxValues;
  saveFixedDamage: ReduxValues;
  merge: any;
  ownerLocation: string;
}
