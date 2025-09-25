import {ReduxValues} from '../ReduxValues';

export interface notificationRow {
  recieverPicture: string;
  senderPicture: string;
  navigateUrl: string;
  navigationId: any;
  selectedPipelineMember: any;
  recieverName: string;
  senderName: string;
  title: string;
  description: string;
  createdDate: string;
  notificationId: number;
  isRead: boolean;
  isSelected: boolean;
  id: number;
  senderRoleId: number;
  notificationType: NotificationType;
}
export enum NotificationType {
  PipeLine = 1,
  OrderFunnel = 2,
  MarketPlace = 3,
  Agreement = 4,
  Chat = 5,
  PipeLineResubmit = 6,
  PipeLineDealPool = 7,
  Resubmit = 8,
  General,
}
interface notificationList extends ReduxValues {
  data: Array<notificationRow>;
}
export interface Notifications_types {
  getNotificationCount: number;
  getNotificationList: notificationList;
  readAllNotificationCount: ReduxValues;
  deleteFcmTokenOnLogout: ReduxValues;
  addUpdateFcmToken: ReduxValues;
  saveFCMToken: ReduxValues;
  getMembersToWhomeAlertsAssigned: ReduxValues;
  merge: any;
}
