import {Interface} from 'readline';
import {IorderFunnel} from '../IorderFunnel';
import {IvehicleData} from '../IvehicleData';
import {ReduxValues} from '../ReduxValues';
import {UserData} from '../UserData';

interface pipeLineOverView extends ReduxValues {
  data: Array<pipeLineOverViewItems>;
}
interface pipeLineStatusItems {
  selectedPipelineMember: number;
  pipeLineStatuss: number;
  pipeLineDetailId: number;
  funnelTypeId: number;
  notification: true;
}
interface pipeLineOverViewItems {
  id: number;
  lastComp: Date;
  name: string;
  profilePicture: string;
  userId: number;
  city: string;
  state: string;
  notification: true;
  notificationCount: number;
  make: string;
  model: string;
  pipeLineStatus: Array<pipeLineStatusItems>;
  pipeLineDealStatuses: any;
  pipeLineStatusCount: number;
  funnelTypeId: number;
  muverProfilePicture: string;
  orderDetailUserAddressId: string;
  timeOnMarket: any;
}
/////////////SELECTED PIPELINE DETAIL///////////////
interface selectedPipeLine extends ReduxValues {
  data: pipelineDetailItems;
  orderFunnel: IorderFunnel;
}

/////////////PIPELINE DETAIL///////////////
interface pipeLineOverViewDetails extends ReduxValues {
  data: pipeLineOverViewDetails;
}
interface pipeLineOverViewDetails {
  id: number;
  lastComp: Date;
  isNotificationRecieved: true;
  notificationCount: number;
  member: UserData;
  inProcessPipeLineGarageList: Array<pipelineDetailItems>;
  pipeLineGarageList: Array<pipelineDetailItems>;
}
interface pipelineDetailItems {
  id: number;
  garageId: number;
  pipeLineId: number;
  garagePipelineStatusId: number;
  pipeLineDealStatusId: number;
  orderFunnelId: number;
  inProcessGarage: false;
  inDispute: false;
  hasNoTrade: false;
  garageItem: IvehicleData;
  orderFunnel: IorderFunnel;
  pipeLineDealStatus: pipeLineDealStatuses;
  assignedUser: UserData;
  listedVehicle: IvehicleData;
  dealerId: number;
}

interface pipeLineDealStatuses {
  id: number;
  dealId: number;
  garagePipelineStatusId: number;
  isActive: boolean;
  isCompleted: false;
  orderApprovalPaymentDetailId: number;
  deliveryProcessStatus: any;
  isPickupScheduled: any;
  isOnRouteToInspection: any;
  isDelivered: any;
  isVehicleAsDescribed: boolean;
  isBankDetailsConfirmed: any;
  isPaymentSentReceived: any;
  isDayCallback: any;
  isWeekCallback: any;
  isMonthCallback: any;
  orderApprovalPaymentDetail: any;
  pipeLineDetails: pipeLineDetails;
  modificationType:
    | 'VENDDOR'
    | 'VENDEE-TAB'
    | 'VENDEE-POOL-TAB'
    | 'VENDOR-TAB'
    | 'MEMBER-TAB'
    | 'MUVER-TAB'
    | 'MUVER'
    | 'MEMBER DEALS'
    | 'VENDDOR DEALS'
    | 'ALL VENDDE DEALS'
    | 'MUVER-INPROCESS-UPDATE'
    | 'MUVER-INPROCESS-MODIFIED'
    | 'LIST-CAR'
    | 'MUVOLOGIST-APPROVED'
    | 'MUVOLOGIST-REJECT'
    | 'MUVER-UPDATE'
    | 'MUVOLOGIST-UPDATE';
  orderFunnelId: any;
  isDeleted: false;
  createdBy: number;
  updatedBy: number;
  createdDate: Date;
  updatedDate: Date;
}
interface pipeLineDetails {
  id: number;
  garageId: number;
  pipeLineId: number;
  garagePipelineStatusId: number;
  orderFunnelId: number;
  inProcessGarage: boolean;
  inDispute: null;
  pipeLineDealStatusId: number;
  dealerId: number;
  dealer: null;
  hasNoTrade: boolean;
  garage: IvehicleData;
  pipeline: null;
  orderFunnel: IorderFunnel;
  notifications: null;
  orderPaymentDetails: null;
  isDeleted: boolean;
  createdBy: number;
  updatedBy: null;
  createdDate: Date;
  updatedDate: null;
}
/////////////PIPELINEID///////////////

interface pipeLineIdItems {
  id: any;
  vehicleForNotification: any;
}

/////////////setSelectedMemberPipeline/////////
interface setSelectedMemberPipeline {
  type: any;
}
////////////pipeLineMemberOverview/////////
interface pipeLineMemberOverview extends ReduxValues {
  data: Array<pipeLineOverViewItems>;
}

//////////pipeLineVendorOverview//////////
interface pipeLineVendorOverview extends ReduxValues {
  data: Array<pipeLineOverViewItems>;
}

/////////pipeLineVendeeOverview//////
interface pipeLineVendeeOverview extends ReduxValues {
  data: Array<pipeLineOverViewItems>;
}

interface getValuationMarketInfo extends ReduxValues {
  data: getValuationMarketInfoDetails;
}
interface getValuationMarketInfoDetails extends ReduxValues {
  timeOnMarket: {
    car: number;
    localAvg: number;
    nationalAvg: number;
  };
  carDemand: {
    availableUnits: number;
    marketDaysSupply: number;
    soldUnit: number;
  };
}

//////////////getBankDetails///////
interface getBankDetails extends ReduxValues {
  orderFunnelId: number;
  garageId: number;
  calculatedDate: Date;
  vehicleProtectionPlanDetailList: Array<vehicleProtectionPlanDetailList>;
}
interface vehicleProtectionPlanDetailList {
  protectionPlanId: number;
  price: number;
  isIndividualRecord: boolean;
}
export interface Pipeline_types {
  updateOwnerShip: ReduxValues;
  istingToggle: ReduxValues;
  getFavourite: ReduxValues;
  selectedGarageIndex: number;
  selectedInProcessIndex: number;
  selectedPipelineMember: pipeLineIdItems;
  setSelectedMemberPipeline: setSelectedMemberPipeline;
  setDeal: ReduxValues;
  listingToggle: ReduxValues;
  selectedIndex: number;
  selectedIndexInprocess: number;
  getBankDetails: getBankDetails;
  saveFunding: ReduxValues;

  getFunding: ReduxValues;
  getPickDeliveryDetails: ReduxValues;
  selectedPipeLine: selectedPipeLine;
  getValuationMarketInfo: getValuationMarketInfo;
  updatePipeLineDealStatusByGarage: ReduxValues;
  pipeLineOverView: pipeLineOverView;
  pipeLineOverViewDetails: pipeLineOverViewDetails;

  pipeLineVendeeOverview: pipeLineVendeeOverview;
  pipeLineVendorOverview: pipeLineVendorOverview;
  pipeLineMemberOverview: pipeLineMemberOverview;

  pipeLineDetailInProcess: pipeLineOverViewDetails;
  setPickUpAddress: ReduxValues;
  favourite: pipelineDetailItems;

  updatePipeLine: ReduxValues;
  getDeliveryAddress: ReduxValues;
  updateDealStatus: ReduxValues;
  getFavouriteGarages: ReduxValues;
  addUpdatePipelineDealStatus: ReduxValues;
  getAllDocuments: ReduxValues;
  getDeliveryStatus: ReduxValues;
  getMemberAddress: ReduxValues;
  merge: any;
}
