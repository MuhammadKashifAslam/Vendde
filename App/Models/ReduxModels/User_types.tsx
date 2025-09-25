import {ReduxValues} from '../ReduxValues';
import {UserData} from '../UserData';

export interface User_types {
  twoFAStep: ReduxValues;
  sendTwoWay: ReduxValues;
  verifyTwoFactor: ReduxValues;
  addAlertsRequest: ReduxValues;
  twoFAEnable: ReduxValues;
  deActivateAccount: ReduxValues;
  user: UserData;
  removeLicenseImages: ReduxValues;
  confirmUserPassword: ReduxValues;
  userFlow: ReduxValues;
  profileUpload: ReduxValues;
  userdetail: ReduxValues;
  getEquiFaxQuestions: ReduxValues;
  adduserdetail: ReduxValues;
  removeuserinfo: ReduxValues;
  saveEquiFaxAnswers: ReduxValues;
  savePreQualification: ReduxValues;
  getScore: ReduxValues;
  getMembersToWhomeAlertsAssigned: ReduxValues;
  addupdateusernotifications: ReduxValues;
  removeConnectedVender: ReduxValues;
  removevehiclefromgarage: ReduxValues;
  connectedsocialaccounts: ReduxValues;
  removeallphotosfromgarage: ReduxValues;
  getMembersOfConnectedMuver: ReduxValues;
  changepassword: ReduxValues;
  uploadusersignature: ReduxValues;
  preQualification: ReduxValues;
  MemberSpecificAlertsByMuver: ReduxValues;
  findMuvers: ReduxValues;
  connectMuver: ReduxValues;
  internet: ReduxValues;
  deleteAlert: ReduxValues;
  getMuverConnectedMember: ReduxValues;
  getIntrestedMember: ReduxValues;
  isVenddorRestricted: ReduxValues;
  addFlinksCredentials: ReduxValues;
  getConnectedAccountDetails: ReduxValues;
  removeFlinksAccount: ReduxValues;
  getOnfidoSDKToken: ReduxValues;
  checkOnfidoResult: ReduxValues;
  getOnfidoStatus: ReduxValues;
  adduseraddress: ReduxValues;
  removeusersignature: ReduxValues;
  merge: any;
  userManagement: IUserManagement;
  getPreQualification: any;
  getUserAttribute: any;
  getWebinarEventDetail: ReduxValues<Event>;
  registerForWebinar: ReduxValues;
}

export interface IUserManagement {
  isPurchasedEnabled: boolean; // (marketplace detail, saved vehicle)
  isTradeEnabled: boolean; // (including valuation cards click event)
  isSellEnabled: boolean;
  isConsignEnabled: boolean;
  isCarFaxReportEnabled: boolean; // (only allowed on prod/live)
  isAddGarageEnable: boolean; // (disabled for venddor and vendealer)
}

export interface Event {
  id: number;
  eventType: number;
  eventCode: string;
  title: string;
  descritpion: string;
  content: string;
  url: string;
  isActive: true;
  reminderCount: number;
  reminderInterval: number;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  hoursRemaining: number;
  minutesRemaining: number;
  remainingTime: string; //added by me in saga
  startTimeLocal: string;
}
