import {IGarage_Vehicle_Data} from '../IGarage_Vehicle_Data';
import {ReduxValues} from '../ReduxValues';

interface IgarageVehiclesList extends ReduxValues {
  paginationLoading: false;
  totalItems: 0;
  noMoreData: false;
}

export interface Category_types {
  list: ReduxValues;
  removeGarageVehicle: ReduxValues;
  garageVehiclesList: IgarageVehiclesList;
  garageVehicleListForFunnel: ReduxValues;
  favouriteVehiclesList: IgarageVehiclesList;
  listedVehiclesList: IgarageVehiclesList;
  getItemByGarageId: IGarage_Vehicle_Data;
  listedVehiclesListPayload: ReduxValues;
  favouriteVehiclesListPayload: ReduxValues;
  garageVehiclesListPayload: ReduxValues;
  garageVehicleImages: ReduxValues;
  soldPurchaseList:ReduxValues;
  merge: any;
}
