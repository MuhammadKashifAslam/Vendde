import {FunnelTypes} from '../Constants';

export const setNotificationPayload = (
  formUser,
  toUser,
  item,
  type,
  forBoth = false,
  member = false
) => {
  let isTradaIn =
    item?.orderFunnel?.tradeInGarageId != null &&
    item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase;
  let notifications = {
    forBoth: forBoth,
    notification1: {
      fromUserId: formUser?.userId,
      toUserId: toUser?.userId,
      secondaryUserId: member ? 0 : item?.assignedUser?.userId,
      garageId: item?.garageItem?.garageId,
      pipelineId: member ? 0 : toUser?.id || item?.id,
      funnelType: item?.orderFunnel?.orderFunnelTypeId,
      userRole: toUser?.roleId ? toUser?.roleId : 1,
      notificationCaseType: type,
      criteriaType: 'Garage',
      fromUserName: formUser?.firstName + ' ' + formUser?.lastName,
      toUserName: member
        ? toUser?.firstName + ' ' + toUser?.lastName
        : toUser?.name,
      secondaryUserName: member
        ? ''
        : item?.assignedUser?.firstName + ' ' + item?.assignedUser?.lastName ||
          '',
      YearMakeModel: member
        ? item?.year + ' ' + item?.makeName + ' ' + item?.modelName
        : item?.garageItem?.year +
          ' ' +
          item?.garageItem?.makeName +
          ' ' +
          item?.garageItem?.modelName,
    },
    notification2: {
      fromUserId: formUser?.userId,
      toUserId: item?.assignedUser?.userId,
      secondaryUserId: toUser?.userId,
      garageId: item?.garageItem?.garageId,
      pipelineId: toUser?.id || item?.id,
      funnelType: item?.orderFunnel?.orderFunnelTypeId,
      userRole: 2,
      notificationCaseType: type,
      criteriaType: 'Garage',
      fromUserName: formUser?.firstName + ' ' + formUser?.lastName,
      toUserName:
        item?.assignedUser?.firstName + ' ' + item?.assignedUser?.lastName,
      secondaryUserName: toUser?.name,
      YearMakeModel:
        item?.garageItem?.year +
        ' ' +
        item?.garageItem?.makeName +
        ' ' +
        item?.garageItem?.modelName,
    },
  };
  return notifications;
};

// export const setNotificationPayload = (
//   formUser,
//   toUser,
//   item,
//   type,
//   forBoth = false,
//   member = false
// ) => {
//   let isTradaIn =
//     item?.orderFunnel?.tradeInGarageId != null &&
//     item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade;

//   let notifications = {
//     forBoth: forBoth,
//     notification1: {
//       fromUserId: formUser?.userId,
//       toUserId: toUser?.userId,
//       secondaryUserId: member ? 0 : item?.assignedUser?.userId,
//       garageId: member
//         ? isTradaIn
//           ? item?.orderFunnel?.tradeInGarageId
//           : item?.orderFunnel?.garageId
//         : item?.orderFunnel?.garageId,
//       pipelineId: member ? 0 : toUser?.id,
//       funnelType: item?.orderFunnel?.orderFunnelTypeId,
//       userRole: toUser?.roleId ? toUser?.roleId : 1,
//       notificationCaseType: type,
//       criteriaType: 'Garage',
//       fromUserName: formUser?.firstName + ' ' + formUser?.lastName,
//       toUserName: member
//         ? toUser?.firstName + ' ' + toUser?.lastName
//         : toUser?.name,
//       secondaryUserName: member
//         ? ''
//         : item?.assignedUser?.firstName + ' ' + item?.assignedUser?.lastName ||
//           '',
//       YearMakeModel: member
//         ? item?.year + ' ' + item?.makeName + ' ' + item?.modelName
//         : item?.garageItem?.year +
//           ' ' +
//           item?.garageItem?.makeName +
//           ' ' +
//           item?.garageItem?.modelName,
//     },
//     notification2: {
//       fromUserId: formUser?.userId,
//       toUserId: item?.assignedUser?.userId,
//       secondaryUserId: toUser?.userId,
//       garageId: item?.orderFunnel?.garageId,
//       pipelineId: toUser?.id,
//       funnelType: item?.orderFunnel?.orderFunnelTypeId,
//       userRole: 2,
//       notificationCaseType: type,
//       criteriaType: 'Garage',
//       fromUserName: formUser?.firstName + ' ' + formUser?.lastName,
//       toUserName:
//         item?.assignedUser?.firstName + ' ' + item?.assignedUser?.lastName,
//       secondaryUserName: toUser?.name,
//       YearMakeModel:
//         item?.garageItem?.year +
//         ' ' +
//         item?.garageItem?.makeName +
//         ' ' +
//         item?.garageItem?.modelName,
//     },
//   };
//   return notifications;
// };
