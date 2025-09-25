import {ReduxValues} from '../ReduxValues';
import {UserData} from '../UserData';

export interface Redux_types {
  getEquiFaxQuestion: IUserManagement;
}

export interface IUserManagement {
  isPurchasedEnabled: boolean; // (marketplace detail, saved vehicle)
  isTradeEnabled: boolean; // (including valuation cards click event)
  isSellEnabled: boolean;
  isConsignEnabled: boolean;
  isCarFaxReportEnabled: boolean; // (only allowed on prod/live)
  isAddGarageEnable: boolean; // (disabled for venddor and vendealer)
}
