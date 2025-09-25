import {IvehicleForTrade} from '../IvehicleForTrade';
import {ReduxValues} from '../ReduxValues';
interface myVehicleForTrade extends ReduxValues {
  data: IvehicleForTrade;
}
interface ItradeStep {
  step: any;
  price: any;
}
export interface Funnel_types {
  getCalculatorValues: ReduxValues;
  getAllPhotos: ReduxValues;
  orderRequiredDetail: ReduxValues;
  getPDF: ReduxValues;
  documentsUpload: ReduxValues;
  cancelOrderFunnel: ReduxValues;
  myVehicleForTrade: myVehicleForTrade;
  vehicleForTrade: myVehicleForTrade;
  tradeStep: ItradeStep;
  garageItem: ReduxValues;
  saveOrderFunnel: ReduxValues;
  addFunnel: ReduxValues;
  funnelMuver: ReduxValues;
  reSubmitAgreement: ReduxValues;
  garageIdDocuments: ReduxValues;
  reloadList: ReduxValues;
  signAgreement: ReduxValues;
  merge: any;
  vehicle_Data: ReduxValues;
}
