import {Auth_types} from './ReduxModels/Auth_types';
import {Category_types} from './ReduxModels/Category_types';
import {Chat_types} from './ReduxModels/Chat_types';
import {Funnel_types} from './ReduxModels/Funnel_types';
import {LifeStyleQuiz_types} from './ReduxModels/LifeStyleQuiz_types';
import {MuverReview_types} from './ReduxModels/MuverReview_types';
import {Notifications_types} from './ReduxModels/Notifications_types';
import {ProtectionPlan_types} from './ReduxModels/ProtectionPlan_types';
import {User_types} from './ReduxModels/User_types';
import {Vehicle_types} from './ReduxModels/Vehicle_types';
import {VenddeUniversity_types} from './ReduxModels/VenddeUniversity_types';
import {equifax} from './ReduxModels/EquiFax_types';
export interface IState {
  auth: Auth_types;
  category: Category_types;
  vehicle: Vehicle_types;
  user: User_types;
  funnel: Funnel_types;
  pipeline: pipeLine;
  MuverReview: MuverReview_types;
  notifications: Notifications_types;
  Quiz: LifeStyleQuiz_types;
  chat: Chat_types;
  VenddeUniversity: VenddeUniversity_types;
  plans: ProtectionPlan_types;
  selectedPipelineMember: selectedPipelineMember;
  getPreQualification: any;
  equifax: equifax;
}

export interface AllInterface {
  state: IState;
  user: User_types;
}
export interface pipeLine {
  pipeLineOverViewDetails: any;
  setSelectedMemberPipeline: any;
  selectedPipelineMember: selectedPipelineMember;
  selectedIndex: any;
  setPickUpAddress: any;
  getDeliveryAddressModal: any;
  getMemberAddress: any;
  pipeLineDetailInProcess: any;
  getDeliveryStatus: any;
  getPickDeliveryDetails: any;
  getFavouriteGarages: any;
  selectedIndexInprocess: any;
  getFunding: any;
  getBankDetails: any;
  addUpdatePipelineDealStatus: any;
  pipeLineOverView: any;
  pipeLineMemberOverview: any;
  pipeLineVendorOverview: any;
  pipeLineVendeeOverview: any;
  selectedPipeLine: any;
  getDeliveryAddress: any;
  getValuationMarketInfo: any;
}
export interface selectedPipelineMember {
  id: any;
  name: any;
  vehicleForNotification: any;
  profilePicture: any;
  imageUrl: any;
  userId: any;
  funnelTypeId: any;
}

export type Venddor_Action_ModalTypes = 'SwitchVenddor' | 'Match' | 'UnMatch';
