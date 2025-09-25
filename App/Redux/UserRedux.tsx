import {createReducer, createActions} from 'reduxsauce';
import Immutable from 'seamless-immutable';
import {ASYNC_VAR} from '../Constants';
import {User_Allowed_Modules} from '../Constants/UserManagement';

import {User_types} from '../Models/ReduxModels/User_types';
import {cloneDeep, saveInAsyncStorage} from '../Utilities';

/* ------------- Types and Action Creators ------------- */

const {Types, Creators} = createActions({
  twoFAStepRequest: ['payload'],

  sendTwoWayRequest: ['payload'],
  sendTwoWaySuccess: ['data'],
  sendTwoWayFailure: null,
  twoFAEnableRequest: ['payload'],
  twoFAEnableSuccess: ['data'],
  twoFAEnableFailure: null,
  deActivateAccountRequest: ['onSuccess', 'onFailure'],
  deActivateAccountSuccess: ['data'],
  deActivateAccountFailure: null,

  confirmUserPasswordRequest: ['payload', 'onSuccess'],
  confirmUserPasswordSuccess: ['data'],
  confirmUserPasswordFailure: ['payload'],

  setUser: ['payload', 'replaceFullObject'],
  verifyTwoFactorRequest: ['payload', 'show2FAModal', 'onBecomeVenddor'],
  verifyTwoFactorSuccess: ['data'],
  verifyTwoFactorFailure: null,
  restrictVenddor: null,
  resetUserRedux: null,
  updateUser: ['data'],
  setUserFlow: ['payload'],
  setInternet: ['payload'],

  uploadProfilePictureRequest: ['payload', 'updateEveryTimeProfile'],
  uploadProfilePictureSuccess: ['data'],
  uploadProfilePictureFailure: null,

  removeConnectedVenderRequest: ['payload'],
  removeConnectedVenderSuccess: ['data'],
  removeConnectedVenderFailure: null,

  uploadImageRequest: ['payload'],
  uploadImageSuccess: ['data'],
  uploadImageFailure: null,

  addAlertsRequest: ['payload'],
  addAlertsSuccess: ['data'],
  addAlertsFailure: null,

  userdetailRequest: ['closeModal'],
  userdetailSuccess: ['data'],
  userdetailFailure: null,

  adduserdetailRequest: ['payload'],
  adduserdetailSuccess: ['data'],
  adduserdetailFailure: null,

  adduseraddressRequest: ['payload', 'closeModal'],
  adduseraddressSuccess: ['data'],
  adduseraddressFailure: null,

  addupdatenotificationsRequest: ['payload'],
  addupdatenotificationsSuccess: ['data'],
  addupdatenotificationsFailure: null,

  getconnectedsocialaccountsRequest: ['payload'],
  getconnectedsocialaccountsSuccess: ['data'],
  getconnectedsocialaccountsFailure: null,

  removeuserinfoRequest: ['payload'],
  removeuserinfoSuccess: ['data'],
  removeuserinfoFailure: null,

  removevehiclefromgarageRequest: ['payload'],
  removevehiclefromgarageSuccess: ['data'],
  removevehiclefromgarageFailure: null,

  removeallphotosfromgarageRequest: ['payload'],
  removeallphotosfromgarageSuccess: ['data'],
  removeallphotosfromgarageFailure: null,

  changeuserpasswordRequest: ['payload'],
  changeuserpasswordSuccess: ['data'],
  changeuserpasswordFailure: null,

  uploadusersignatureRequest: ['payload', 'onSuccess'],
  uploadusersignatureSuccess: ['data'],
  uploadusersignatureFailure: null,

  removeUserSignatureRequest: ['payload'],
  removeUserSignatureSuccess: ['data'],
  removeUserSignatureFailure: null,

  addPreQualificationRequest: ['payload'],
  addPreQualificationSuccess: ['data'],
  addPreQualificationFailure: null,

  getMemberSpecificAlertsByMuverRequest: ['payload'],
  getMemberSpecificAlertsByMuverSuccess: ['data'],
  getMemberSpecificAlertsByMuverFailure: null,

  findMuversRequest: ['payload'],
  findMuversSuccess: ['data'],
  findMuversFailure: null,

  connectMuverRequest: ['payload'],
  connectMuverSuccess: ['data'],
  connectMuverFailure: null,

  getMembersOfConnectedMuverRequest: ['payload'],
  getMembersOfConnectedMuverSuccess: ['data'],
  getMembersOfConnectedMuverFailure: null,

  getMembersToWhomeAlertsAssignedRequest: ['payload'],
  getMembersToWhomeAlertsAssignedSuccess: ['data'],
  getMembersToWhomeAlertsAssignedFailure: null,

  deleteAlertRequest: ['payload', 'onSuccess'],
  deleteAlertSuccess: ['data'],
  deleteAlertFailure: null,
  getMuverConnectedMemberRequest: ['payload', 'isPagination'],
  getMuverConnectedMemberSuccess: ['data', 'isPagination'],
  getMuverConnectedMemberFailure: null,

  getIntrestedMemberRequest: ['payload'],
  getIntrestedMemberSuccess: ['data'],
  getIntrestedMemberFailure: null,

  removeLicenseImagesRequest: ['payload'],
  removeLicenseImagesSuccess: ['data'],
  removeLicenseImagesFailure: null,

  addFlinksCredentialsRequest: ['payload', 'onSuccess'],
  addFlinksCredentialsSuccess: ['data'],
  addFlinksCredentialsFailure: null,

  getConnectedAccountDetailsRequest: ['payload', 'flinksOnSuccess'],
  getConnectedAccountDetailsSuccess: ['data'],
  getConnectedAccountDetailsFailure: null,
  removeFlinksAccountRequest: ['payload'],
  removeFlinksAccountSuccess: ['data'],
  removeFlinksAccountFailure: null,

  getOnfidoSDKTokenRequest: ['payload'],
  getOnfidoSDKTokenSuccess: ['data'],
  getOnfidoSDKTokenFailure: null,

  checkOnfidoResultRequest: ['payload', 'onBackCallOnfidoStatus'],
  checkOnfidoResultSuccess: ['data'],
  checkOnfidoResultFailure: null,

  getOnfidoStatusRequest: ['payload', 'setOnfidoResultstatically'],
  getOnfidoStatusSuccess: ['data'],
  getOnfidoStatusFailure: null,
  becomeAVenddorRequest: ['payload'],
  becomeAVenddorSuccess: ['data'],
  becomeAVenddorFailure: null,

  getEquiFaxQuestionsRequest: ['payload'],
  getEquiFaxQuestionsSuccess: ['data'],
  getEquiFaxQuestionsFailure: null,

  // saveEquiFaxAnswersRequest: ['payload', 'onSuccess'],
  // saveEquiFaxAnswersSuccess: ['data'],
  // saveEquiFaxAnswersFailure: null,

  // savePreQualificationRequest: ['payload', 'onSuccess'],
  // savePreQualificationSuccess: ['data'],
  // savePreQualificationFailure: null,

  // getPreQualificationRequest: ['payload'],
  // getPreQualificationSuccess: ['data'],
  // getPreQualificationFailure: null,

  closeMyAccountRequest: ['onSuccess', 'onFailed'],
  closeMyAccountSuccess: ['data'],
  closeMyAccountFailure: null,

  getSpecialEventsRequest: ['payload'],
  getSpecialEventsSuccess: ['data'],
  getSpecialEventsFailure: null,

  subscribeEventRequest: ['payload'],
  subscribeEventSuccess: ['data'],
  subscribeEventFailure: null,

  // getScoreRequest: ['payload'],
  // getScoreSuccess: ['data'],
  // getScoreFailure: null,

  getAssociatedUserRequest: ['payload'],
  getAssociatedUserSuccess: ['data'],
  getAssociatedUserFailure: null,

  getUserAttributeRequest: ['payload'],
  getUserAttributeSuccess: ['data'],
  getUserAttributeFailure: null,

  versionNumber: ['payload'],
  isConnectedVenddor: ['data'],

  saveUserLanguage: ['payload'],

  getVenddorsDetailRequest: ['payload'],
  getVenddorsDetailSuccess: ['data'],
  getVenddorsDetailFailure: null,

  getVenddorListingVehicleRequest: ['payload', 'isPagination'],
  getVenddorListingVehicleSuccess: ['data', 'isPagination'],
  getVenddorListingVehicleFailure: null,

  getPrivateProfileInfoRequest: ['payload'],
  getPrivateProfileInfoSuccess: ['data'],
  getPrivateProfileInfoFailure: null,

  getAssociatedMemberRequest: ['payload'],
  getAssociatedMemberSuccess: ['data'],
  getAssociatedMemberFailure: null,

  getWebinarEventDetailRequest: ['payload'],
  getWebinarEventDetailSuccess: ['data'],
  getWebinarEventDetailFailure: null,

  registerForWebinarRequest: ['payload', 'openVideo'],
  registerForWebinarSuccess: ['data'],
  registerForWebinarFailure: null,
});

export const UserTypes = Types;
export default Creators;

/* ------------- Initial State ------------- */

export const INITIAL_STATE = Immutable({
  twoFAStep: {
    data: null,
    error: null,
    step: 3,
    loading: false,
  },
  getScore: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getUserAttribute: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getPreQualification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  isConnectedVenddor: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  sendTwoWay: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  twoFAEnable: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  verifyTwoFactor: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  deActivateAccount: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  user: {},
  userManagement: {
    isPurchasedEnabled: false, // (marketplace detail, saved vehicle)
    isTradeEnabled: false, // (including valuation cards click event)
    isSellEnabled: false,
    isCarFaxReportEnabled: false, // (only allowed on prod/live)
    isAddGarageEnable: false, // (disabled for venddor and vendealer)
  },
  confirmUserPassword: {
    value: null,
    Sin: null,
    DL: null,
    error: null,
    payload: null,
    type: null,
    loading: false,
  },
  userFlow: null,
  internet: '78787887',
  getMembersToWhomeAlertsAssigned: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  removeConnectedVender: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  imageUpload: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getAssociatedUser: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  profileUpload: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  removeLicenseImages: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  addAlertsRequest: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  userdetail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  adduserdetail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  adduseraddress: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  addupdateusernotifications: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  removeuserinfo: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  removevehiclefromgarage: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  connectedsocialaccounts: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  removeallphotosfromgarage: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  changepassword: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  uploadusersignature: {data: null, error: null, payload: null, loading: false},
  removeusersignature: {data: null, error: null, payload: null, loading: false},
  preQualification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  MemberSpecificAlertsByMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  findMuvers: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  connectMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getMembersOfConnectedMuver: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  deleteAlert: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getMuverConnectedMember: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },

  getIntrestedMember: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },
  getVenddorListingVehicle: {
    data: null,
    error: null,
    payload: null,
    loading: false,
    paginationLoading: false,
    totalItems: 0,
    noMoreData: false,
  },

  isVenddorRestricted: false,

  addFlinksCredentials: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getConnectedAccountDetails: {
    data: null,
    isFlinksConnected: false,
    numberOfAccounts: 0,
    error: null,
    payload: null,
    loading: false,
  },

  removeFlinksAccount: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getOnfidoSDKToken: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  checkOnfidoResult: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getOnfidoStatus: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  becomeAVenddor: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getEquiFaxQuestions: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  saveEquiFaxAnswers: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  savePreQualification: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  closeMyAccount: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getSpecialEvents: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  subscribeEvent: {
    data: null,
    error: null,
    payload: null,
    loading: true,
  },

  versionNumber: {
    data: null,
  },

  getVenddorsDetail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getPrivateProfileInfo: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
  getAssociatedMember: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  getWebinarEventDetail: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },

  registerForWebinar: {
    data: null,
    error: null,
    payload: null,
    loading: false,
  },
});

/* ------------- Selectors ------------- */

export const UserSelectors = {
  twoFAStep: (state: User_types) => state.twoFAStep,
  sendTwoWay: (state: User_types) => state.sendTwoWay,
  verifyTwoFactor: (state: User_types) => state.verifyTwoFactor,

  twoFAEnable: (state: User_types) => state.twoFAEnable,
  deActivateAccount: (state: User_types) => state.deActivateAccount,
  user: (state: User_types) => state.user,
  removeLicenseImages: (state: User_types) => state.removeLicenseImages,
  confirmUserPassword: (state: User_types) => state.confirmUserPassword,
  userFlow: (state: User_types) => state.userFlow,
  profileUpload: (state: User_types) => state.profileUpload,
  userdetail: (state: User_types) => state.userdetail,
  adduserdetail: (state: User_types) => state.adduserdetail,
  removeuserinfo: (state: User_types) => state.removeuserinfo,
  getMembersToWhomeAlertsAssigned: (state: User_types) =>
    state.getMembersToWhomeAlertsAssigned,
  removeConnectedVender: (state: User_types) => state.removeConnectedVender,

  removevehiclefromgarage: (state: User_types) => state.removevehiclefromgarage,
  connectedsocialaccounts: (state: User_types) => state.connectedsocialaccounts,
  removeallphotosfromgarage: (state: User_types) =>
    state.removeallphotosfromgarage,
  changepassword: (state: User_types) => state.changepassword,
  uploadusersignature: (state: User_types) => state.uploadusersignature,
  preQualification: (state: User_types) => state.preQualification,
  MemberSpecificAlertsByMuver: (state: User_types) =>
    state.MemberSpecificAlertsByMuver,
  findMuvers: (state: User_types) => state.findMuvers,
  connectMuver: (state: User_types) => state.connectMuver,
  internet: (state: User_types) => state.internet,
  deleteAlert: (state: User_types) => state.deleteAlert,
  getMuverConnectedMember: (state: User_types) => state.getMuverConnectedMember,
  getIntrestedMember: (state: User_types) => state.getIntrestedMember,

  isVenddorRestricted: (state: User_types) => state.isVenddorRestricted,
  addFlinksCredentials: (state: User_types) => state.addFlinksCredentials,
  getConnectedAccountDetails: (state: User_types) =>
    state.getConnectedAccountDetails,
  removeFlinksAccount: (state: User_types) => state.removeFlinksAccount,

  getOnfidoSDKToken: (state: User_types) => state.getOnfidoSDKToken,
  checkOnfidoResult: (state: User_types) => state.checkOnfidoResult,
  getOnfidoStatus: (state: User_types) => state.getOnfidoStatus,
};

export const updateUser = (state: User_types, {data}) => {
  let newUser = {
    ...state.user,
    ...data,
  };
  saveInAsyncStorage(ASYNC_VAR.USER, newUser);

  return state.merge({
    user: newUser,
  });
};
export const twoFAStepRequest = (state: User_types, {payload}) => {
  return state.merge({
    twoFAStep: {
      ...state.twoFAStep,
      loading: true,
      step: payload,
    },
  });
};

export const sendTwoWayRequest = (state: User_types, {payload}) => {
  return state.merge({
    sendTwoWay: {
      ...state.sendTwoWay,
      loading: true,
      payload: payload,
    },
  });
};

export const sendTwoWaySuccess = (state: User_types, {data}) => {
  return state.merge({
    sendTwoWay: {
      ...state.sendTwoWay,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const saveUserLanguage = (state: User_types, {payload}) => {
  let newLanguage = cloneDeep(state.user);
  newLanguage.userLanguages = payload;

  return state.merge({
    user: newLanguage,
  });
};

export const sendTwoWayFailure = (state: User_types) => {
  return state.merge({
    sendTwoWay: {
      ...state.sendTwoWay,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const verifyTwoFactorRequest = (state: User_types, {payload}) => {
  return state.merge({
    verifyTwoFactor: {
      ...state.verifyTwoFactor,
      loading: true,
      payload: payload,
    },
  });
};

export const verifyTwoFactorSuccess = (state: User_types, {data}) => {
  return state.merge({
    verifyTwoFactor: {
      ...state.verifyTwoFactor,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const verifyTwoFactorFailure = (state: User_types) => {
  return state.merge({
    verifyTwoFactor: {
      ...state.verifyTwoFactor,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const twoFAEnableRequest = (state: User_types, {payload}) => {
  return state.merge({
    twoFAEnable: {
      ...state.twoFAEnable,
      loading: true,
      payload: payload,
    },
  });
};

export const twoFAEnableSuccess = (state: User_types, {data}) => {
  return state.merge({
    twoFAEnable: {
      ...state.twoFAEnable,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const twoFAEnableFailure = (state: User_types) => {
  return state.merge({
    twoFAEnable: {
      ...state.twoFAEnable,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const deActivateAccountRequest = (state: User_types) => {
  return state.merge({
    deActivateAccount: {
      ...state.deActivateAccount,
      loading: true,
    },
  });
};

export const deActivateAccountSuccess = (state: User_types, {data}) => {
  return state.merge({
    deActivateAccount: {
      ...state.deActivateAccount,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const deActivateAccountFailure = (state: User_types) => {
  return state.merge({
    deActivateAccount: {
      ...state.deActivateAccount,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
/* ------------- Reducers ------------- */
export const confirmUserPasswordRequest = (state: User_types, {payload}) => {
  return state.merge({
    confirmUserPassword: {
      ...state.confirmUserPassword,
      // Sin: null,
      // DL: null,
      value: null,
      type: null,
      loading: true,
      payload: payload,
    },
  });
};

export const confirmUserPasswordSuccess = (state: User_types, {data}) => {
  return state.merge({
    confirmUserPassword: {
      ...state.confirmUserPassword,
      Sin: data?.type === 1 ? data?.value : state.confirmUserPassword.Sin,
      DL: data?.type === 2 ? data?.value : state.confirmUserPassword.DL,
      value: data,
      type: data.type,
      loading: false,
      error: null,
    },
  });
};

export const confirmUserPasswordFailure = (state: User_types, {payload}) => {
  return state.merge({
    confirmUserPassword: {
      ...state.confirmUserPassword,
      Sin: payload?.type === 1 ? null : state.confirmUserPassword.Sin,
      DL: payload?.type === 2 ? null : state.confirmUserPassword.DL,
      value: null,
      type: null,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const removeConnectedVenderRequest = (state: User_types, {payload}) => {
  return state.merge({
    removeConnectedVender: {
      ...state.removeConnectedVender,
      loading: true,
      payload: payload,
    },
  });
};

export const removeConnectedVenderSuccess = (state: User_types, {data}) => {
  return state.merge({
    removeConnectedVender: {
      ...state.removeConnectedVender,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const removeConnectedVenderFailure = (state: User_types) => {
  return state.merge({
    removeConnectedVender: {
      ...state.removeConnectedVender,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const setUserFlow = (state: User_types, {payload}) => {
  return state.merge({
    userFlow: payload,
  });
};

export const versionNumber = (state: User_types, {payload}) => {
  return state.merge({
    versionNumber: payload,
  });
};

export const setInternet = (state: User_types, {payload}) => {
  return state.merge({
    internet: payload,
  });
};
export const resetUserRedux = (state: User_types) => {
  state = INITIAL_STATE;
  return state;
};

export const setUser = (
  state: User_types,
  {payload = {}, replaceFullObject}
) => {
  let user = cloneDeep(payload);

  if (typeof user === 'object') {
    user.permissions = {
      ...User_Allowed_Modules?.permissions,
      ...user?.permissions,

      ...(User_Allowed_Modules?.useLocalPermissions
        ? User_Allowed_Modules?.permissions
        : null),
    };
  }

  //TODO: remove this check
  saveInAsyncStorage(ASYNC_VAR.USER, {
    ...(!replaceFullObject ? state.user : null),
    ...user,
  });

  return state.merge({
    user: {
      ...(!replaceFullObject ? user : null),
      ...user,
    },
    userManagement: {
      ...user?.permissions,
    },
  });
};

export const restrictVenddor = (state: User_types) => {
  return state.merge({
    isVenddorRestricted: true,
  });
};

export const uploadProfilePictureRequest = (state: User_types, {payload}) => {
  return state.merge({
    profileUpload: {
      ...state.profileUpload,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const uploadProfilePictureSuccess = (state: User_types, {data}) => {
  let newUser = {
    ...state.user,
    ...data,
  };

  saveInAsyncStorage(ASYNC_VAR.USER, newUser);

  return state.merge({
    profileUpload: {
      ...state.profileUpload,
      loading: false,
      error: null,
    },
    user: newUser,
  });
};

export const uploadProfilePictureFailure = (state: User_types) => {
  return state.merge({
    profileUpload: {
      ...state.profileUpload,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const uploadImageRequest = (state: User_types, {payload}) => {
  return state.merge({
    imageUpload: {
      ...state.imageUpload,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const uploadImageSuccess = (state: User_types, {data}) => {
  return state.merge({
    imageUpload: {
      ...state.imageUpload,
      loading: false,
      error: null,
    },
    user: {
      ...data,
    },
  });
};

export const uploadImageFailure = (state: User_types) => {
  return state.merge({
    imageUpload: {
      ...state.imageUpload,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addAlertsRequest = (state: User_types, {payload}) => {
  return state.merge({
    addAlertsRequest: {
      ...state.addAlertsRequest,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const addAlertsSuccess = (state: User_types, {data}) => {
  return state.merge({
    addAlertsRequest: {
      ...state.addAlertsRequest,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addAlertsFailure = (state: User_types) => {
  return state.merge({
    addAlertsRequest: {
      ...state.addAlertsRequest,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const userdetailRequest = (state: User_types, {payload}) => {
  return state.merge({
    userdetail: {
      ...state.userdetail,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const userdetailSuccess = (state: User_types, {data}) => {
  let newUser = {
    ...state.user,
    ...data,
  };

  if (!(newUser && newUser?.userLanguages)) {
    newUser.userLanguages = [];
    //Added it because it will creash build if backend is not deployed
  }

  saveInAsyncStorage(ASYNC_VAR.USER, newUser);
  return state.merge({
    userdetail: {
      ...state.userdetail,
      loading: false,
      data: newUser,
      error: null,
    },
    user: newUser,
  });
};

export const userdetailFailure = (state: User_types) => {
  return state.merge({
    userdetail: {
      ...state.userdetail,
      loading: false,
      error: true,
    },
  });
};

export const adduserdetailRequest = (state: User_types, {payload}) => {
  return state.merge({
    adduserdetail: {
      ...state.adduserdetail,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const adduserdetailSuccess = (state: User_types) => {
  return state.merge({
    adduserdetail: {
      ...state.adduserdetail,
      loading: false,
      data: null,
      error: null,
    },
  });
};

export const adduserdetailFailure = (state: User_types) => {
  return state.merge({
    adduserdetail: {
      ...state.adduserdetail,
      loading: false,
      error: true,
    },
  });
};

export const adduseraddressRequest = (state: User_types, {payload}) => {
  return state.merge({
    adduseraddress: {
      ...state.adduseraddress,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const adduseraddressSuccess = (state: User_types) => {
  return state.merge({
    adduseraddress: {
      ...state.adduseraddress,
      loading: false,
      data: null,
      error: null,
    },
  });
};

export const adduseraddressFailure = (state: User_types) => {
  return state.merge({
    adduseraddress: {
      ...state.adduseraddress,
      loading: false,
      error: true,
    },
  });
};

export const addupdatenotificationsRequest = (state: User_types, {payload}) => {
  return state.merge({
    addupdateusernotifications: {
      ...state.addupdateusernotifications,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const addupdatenotificationsSuccess = (state: User_types) => {
  return state.merge({
    addupdateusernotifications: {
      ...state.addupdateusernotifications,
      loading: false,
      data: null,
      error: null,
    },
  });
};

export const addupdatenotificationsFailure = (state: User_types) => {
  return state.merge({
    addupdateusernotifications: {
      ...state.addupdateusernotifications,
      loading: false,
      error: true,
    },
  });
};

export const removeuserinfoRequest = (state: User_types, {payload}) => {
  return state.merge({
    removeuserinfo: {
      ...state.removeuserinfo,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const removeuserinfoSuccess = (state: User_types, {data}) => {
  return state.merge({
    removeuserinfo: {
      ...state.removeuserinfo,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const removeuserinfoFailure = (state: User_types) => {
  return state.merge({
    removeuserinfo: {
      ...state.removeuserinfo,
      loading: false,
      error: true,
    },
  });
};

export const removevehiclefromgarageRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    removevehiclefromgarage: {
      ...state.removevehiclefromgarage,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const removevehiclefromgarageSuccess = (state: User_types, {data}) => {
  return state.merge({
    removevehiclefromgarage: {
      ...state.removevehiclefromgarage,
      loading: false,
      data: data,
      error: null,
    },
  });
};
export const removevehiclefromgarageFailure = (state: User_types) => {
  return state.merge({
    removevehiclefromgarage: {
      ...state.removevehiclefromgarage,
      loading: false,
      error: true,
    },
  });
};

export const getconnectedsocialaccountsRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    connectedsocialaccounts: {
      ...state.connectedsocialaccounts,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const getconnectedsocialaccountsSuccess = (
  state: User_types,
  {data}
) => {
  return state.merge({
    connectedsocialaccounts: {
      ...state.connectedsocialaccounts,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getconnectedsocialaccountsFailure = (state: User_types) => {
  return state.merge({
    connectedsocialaccounts: {
      ...state.connectedsocialaccounts,
      loading: false,
      error: true,
    },
  });
};

export const removeallphotosfromgarageRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    removeallphotosfromgarage: {
      ...state.removeallphotosfromgarage,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const removeallphotosfromgarageSuccess = (state: User_types, {data}) => {
  return state.merge({
    removeallphotosfromgarage: {
      ...state.removeallphotosfromgarage,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const removeallphotosfromgarageFailure = (state: User_types) => {
  return state.merge({
    removeallphotosfromgarage: {
      ...state.removeallphotosfromgarage,
      loading: false,
      error: true,
    },
  });
};

export const changeuserpasswordRequest = (state: User_types, {payload}) => {
  return state.merge({
    changepassword: {
      ...state.changepassword,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const changeuserpasswordSuccess = (state: User_types, {data}) => {
  return state.merge({
    changepassword: {
      ...state.changepassword,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const changeuserpasswordFailure = (state: User_types) => {
  return state.merge({
    changepassword: {
      ...state.changepassword,
      loading: false,
      error: true,
    },
  });
};

export const uploadusersignatureRequest = (state: User_types, {payload}) => {
  return state.merge({
    uploadusersignature: {
      ...state.uploadusersignature,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const uploadusersignatureSuccess = (state: User_types, {data}) => {
  return state.merge({
    uploadusersignature: {
      ...state.uploadusersignature,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const uploadusersignatureFailure = (state: User_types) => {
  return state.merge({
    uploadusersignature: {
      ...state.uploadusersignature,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const removeUserSignatureRequest = (state: User_types, {payload}) => {
  return state.merge({
    removeusersignature: {
      ...state.removeusersignature,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const removeUserSignatureSuccess = (state: User_types, {data}) => {
  return state.merge({
    removeusersignature: {
      ...state.removeusersignature,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const removeUserSignatureFailure = (state: User_types) => {
  return state.merge({
    removeusersignature: {
      ...state.removeusersignature,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addPreQualificationRequest = (state: User_types, {payload}) => {
  return state.merge({
    preQualification: {
      ...state.preQualification,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const addPreQualificationSuccess = (state: User_types, {data}) => {
  return state.merge({
    preQualification: {
      ...state.preQualification,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const addPreQualificationFailure = (state: User_types) => {
  return state.merge({
    preQualification: {
      ...state.preQualification,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMemberSpecificAlertsByMuverRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    MemberSpecificAlertsByMuver: {
      ...state.MemberSpecificAlertsByMuver,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const getMemberSpecificAlertsByMuverSuccess = (
  state: User_types,
  {data}
) => {
  return state.merge({
    MemberSpecificAlertsByMuver: {
      ...state.MemberSpecificAlertsByMuver,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMemberSpecificAlertsByMuverFailure = (state: User_types) => {
  return state.merge({
    MemberSpecificAlertsByMuver: {
      ...state.MemberSpecificAlertsByMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const findMuversRequest = (state: User_types, {payload}) => {
  return state.merge({
    findMuvers: {
      ...state.findMuvers,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const findMuversSuccess = (state: User_types, {data}) => {
  return state.merge({
    findMuvers: {
      ...state.findMuvers,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const findMuversFailure = (state: User_types) => {
  return state.merge({
    findMuvers: {
      ...state.findMuvers,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const connectMuverRequest = (state: User_types, {payload}) => {
  return state.merge({
    connectMuver: {
      ...state.connectMuver,
      loading: true,
      payload: payload,
    },
  });
};

// successful api lookup
export const connectMuverSuccess = (state: User_types, {data}) => {
  return state.merge({
    connectMuver: {
      ...state.connectMuver,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const connectMuverFailure = (state: User_types) => {
  return state.merge({
    connectMuver: {
      ...state.connectMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMembersOfConnectedMuverRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    getMembersOfConnectedMuver: {
      ...state.getMembersOfConnectedMuver,
      loading: true,
      payload: payload,
    },
  });
};

export const getMembersOfConnectedMuverSuccess = (
  state: User_types,
  {data}
) => {
  return state.merge({
    getMembersOfConnectedMuver: {
      ...state.getMembersOfConnectedMuver,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMembersOfConnectedMuverFailure = (state: User_types) => {
  return state.merge({
    getMembersOfConnectedMuver: {
      ...state.getMembersOfConnectedMuver,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const deleteAlertRequest = (state: User_types, {payload}) => {
  return state.merge({
    deleteAlert: {
      ...state.deleteAlert,
      loading: true,
      payload: payload,
    },
  });
};

export const deleteAlertSuccess = (state: User_types, {data}) => {
  return state.merge({
    deleteAlert: {
      ...state.deleteAlert,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const deleteAlertFailure = (state: User_types) => {
  return state.merge({
    deleteAlert: {
      ...state.deleteAlert,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMembersToWhomeAlertsAssignedRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    getMembersToWhomeAlertsAssigned: {
      ...state.getMembersToWhomeAlertsAssigned,
      loading: true,
      payload: payload,
    },
  });
};

export const getMembersToWhomeAlertsAssignedSuccess = (
  state: User_types,
  {data}
) => {
  return state.merge({
    getMembersToWhomeAlertsAssigned: {
      ...state.getMembersToWhomeAlertsAssigned,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getMembersToWhomeAlertsAssignedFailure = (state: User_types) => {
  return state.merge({
    getMembersToWhomeAlertsAssigned: {
      ...state.getMembersToWhomeAlertsAssigned,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getMuverConnectedMemberRequest = (
  state: User_types,
  {payload}
) => {
  return state.merge({
    getMuverConnectedMember: {
      ...state.getMuverConnectedMember,
      loading: true,
      payload: payload,
    },
  });
};

export const getMuverConnectedMemberSuccess = (
  state: User_types,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getMuverConnectedMember.data, ...data?.items]
    : data?.items;

  const noRemainingData = list?.length >= data?.totalItems;
  return state.merge({
    getMuverConnectedMember: {
      ...state.getMuverConnectedMember,
      loading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getMuverConnectedMemberFailure = (state: User_types) => {
  return state.merge({
    getMuverConnectedMember: {
      ...state.getMuverConnectedMember,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getIntrestedMemberRequest = (state: User_types, {payload}) => {
  return state.merge({
    getIntrestedMember: {
      ...state.getIntrestedMember,
      loading: true,
      payload: payload,
    },
  });
};

export const getIntrestedMemberSuccess = (state: User_types, {data}) => {
  return state.merge({
    getIntrestedMember: {
      ...state.getIntrestedMember,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getIntrestedMemberFailure = (state: User_types) => {
  return state.merge({
    getIntrestedMember: {
      ...state.getIntrestedMember,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const removeLicenseImagesRequest = (state: User_types, {payload}) => {
  return state.merge({
    removeLicenseImages: {
      ...state.removeLicenseImages,
      loading: true,
      payload: payload,
    },
  });
};

export const removeLicenseImagesSuccess = (state: User_types, {data}) => {
  saveInAsyncStorage(ASYNC_VAR.USER, data);
  return state.merge({
    removeLicenseImages: {
      ...state.removeLicenseImages,
      loading: false,
      data: data,
      error: null,
    },
    user: {
      ...state.user,
      ...data,
    },
  });
};

export const removeLicenseImagesFailure = (state: User_types) => {
  return state.merge({
    removeLicenseImages: {
      ...state.removeLicenseImages,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const addFlinksCredentialsRequest = (state: User_types, {payload}) => {
  return state.merge({
    addFlinksCredentials: {
      ...state.addFlinksCredentials,
      loading: true,
      payload: payload,
    },
  });
};

export const addFlinksCredentialsSuccess = (state: User_types, {data}) => {
  return state.merge({
    addFlinksCredentials: {
      ...state.addFlinksCredentials,
      loading: false,
      data: data,
      error: null,
    },

    getConnectedAccountDetails: {
      ...state.getConnectedAccountDetails,
      isFlinksConnected: true,
      numberOfAccounts: state.getConnectedAccountDetails.numberOfAccounts + 1,
    },
  });
};

export const addFlinksCredentialsFailure = (state: User_types) => {
  return state.merge({
    addFlinksCredentials: {
      ...state.addFlinksCredentials,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getConnectedAccountDetailsRequest = (
  state: User_types,
  {payload, flinksOnSuccess}
) => {
  return state.merge({
    getConnectedAccountDetails: {
      ...state.getConnectedAccountDetails,
      loading: flinksOnSuccess ? false : true,
      payload: payload,
    },
  });
};

export const getConnectedAccountDetailsSuccess = (
  state: User_types,
  {data}
) => {
  return state.merge({
    getConnectedAccountDetails: {
      ...state.getConnectedAccountDetails,
      loading: false,
      data: data,
      isFlinksConnected: data?.isConnected,
      numberOfAccounts: data?.numberOfAccounts,
      error: null,
    },
  });
};

export const getConnectedAccountDetailsFailure = (state: User_types) => {
  return state.merge({
    getConnectedAccountDetails: {
      ...state.getConnectedAccountDetails,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const removeFlinksAccountRequest = (state: User_types, {payload}) => {
  return state.merge({
    removeFlinksAccount: {
      ...state.removeFlinksAccount,
      loading: true,
      payload: payload,
    },
  });
};

export const removeFlinksAccountSuccess = (state: User_types, {data}) => {
  return state.merge({
    removeFlinksAccount: {
      ...state.removeFlinksAccount,
      loading: false,
      data: data,
      error: null,
    },

    getConnectedAccountDetails: {
      ...state.getConnectedAccountDetails,
      loading: false,
      data: [],
      isFlinksConnected: false,
      numberOfAccounts: 0,
      error: null,
    },
  });
};

export const removeFlinksAccountFailure = (state: User_types) => {
  return state.merge({
    removeFlinksAccount: {
      ...state.removeFlinksAccount,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getOnfidoSDKTokenRequest = (state: User_types, {payload}) => {
  return state.merge({
    getOnfidoSDKToken: {
      ...state.getOnfidoSDKToken,
      loading: true,
      payload: payload,
    },
  });
};

export const getOnfidoSDKTokenSuccess = (state: User_types, {data}) => {
  return state.merge({
    getOnfidoSDKToken: {
      ...state.getOnfidoSDKToken,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getOnfidoSDKTokenFailure = (state: User_types) => {
  return state.merge({
    getOnfidoSDKToken: {
      ...state.getOnfidoSDKToken,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const checkOnfidoResultRequest = (state: User_types, {payload}) => {
  return state.merge({
    checkOnfidoResult: {
      ...state.checkOnfidoResult,
      loading: true,
      payload: payload,
    },
  });
};

export const checkOnfidoResultSuccess = (state: User_types, {data}) => {
  return state.merge({
    checkOnfidoResult: {
      ...state.checkOnfidoResult,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const checkOnfidoResultFailure = (state: User_types) => {
  return state.merge({
    checkOnfidoResult: {
      ...state.checkOnfidoResult,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getOnfidoStatusRequest = (
  state: User_types,
  {payload, setOnfidoResultstatically}
) => {
  return state.merge({
    getOnfidoStatus: {
      ...state.getOnfidoStatus,
      loading: setOnfidoResultstatically ? false : true,
      payload: payload,
    },
  });
};

export const getOnfidoStatusSuccess = (state: User_types, {data}) => {
  return state.merge({
    getOnfidoStatus: {
      ...state.getOnfidoStatus,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getOnfidoStatusFailure = (state: User_types) => {
  return state.merge({
    getOnfidoStatus: {
      ...state.getOnfidoStatus,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const becomeAVenddorRequest = (state: User_types, {payload}) => {
  return state.merge({
    becomeAVenddor: {
      ...state.becomeAVenddor,
      loading: true,
      payload: payload,
    },
  });
};

export const becomeAVenddorSuccess = (state: User_types, {data}) => {
  return state.merge({
    becomeAVenddor: {
      ...state.becomeAVenddor,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const becomeAVenddorFailure = (state: User_types) => {
  return state.merge({
    becomeAVenddor: {
      ...state.becomeAVenddor,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getEquiFaxQuestionsRequest = (state: User_types, {payload}) => {
  return state.merge({
    getEquiFaxQuestions: {
      ...state.getEquiFaxQuestions,
      loading: true,
      payload: payload,
    },
  });
};

export const getEquiFaxQuestionsSuccess = (state: User_types, {data}) => {
  return state.merge({
    getEquiFaxQuestions: {
      ...state.getEquiFaxQuestions,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getEquiFaxQuestionsFailure = (state: User_types) => {
  return state.merge({
    getEquiFaxQuestions: {
      ...state.getEquiFaxQuestions,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

// export const saveEquiFaxAnswersRequest = (state: User_types, {payload}) => {
//   return state.merge({
//     saveEquiFaxAnswers: {
//       ...state.saveEquiFaxAnswers,
//       loading: true,
//       payload: payload,
//     },
//   });
// };

// export const saveEquiFaxAnswersSuccess = (state: User_types, {data}) => {
//   return state.merge({
//     saveEquiFaxAnswers: {
//       ...state.saveEquiFaxAnswers,
//       loading: false,
//       data: data,
//       error: null,
//     },
//   });
// };

// export const saveEquiFaxAnswersFailure = (state: User_types) => {
//   return state.merge({
//     saveEquiFaxAnswers: {
//       ...state.saveEquiFaxAnswers,
//       loading: false,
//       payload: null,
//       error: true,
//     },
//   });
// };

// export const savePreQualificationRequest = (state: User_types, {payload}) => {
//   return state.merge({
//     savePreQualification: {
//       ...state.savePreQualification,
//       loading: true,
//       payload: payload,
//     },
//   });
// };

// export const savePreQualificationSuccess = (state: User_types, {data}) => {
//   return state.merge({
//     savePreQualification: {
//       ...state.savePreQualification,
//       loading: false,
//       data: data,
//       error: null,
//     },
//   });
// };

// export const savePreQualificationFailure = (state: User_types) => {
//   return state.merge({
//     savePreQualification: {
//       ...state.savePreQualification,
//       loading: false,
//       payload: null,
//       error: true,
//     },
//   });
// };

// export const getPreQualificationRequest = (state: User_types, {payload}) => {
//   return state.merge({
//     getPreQualification: {
//       ...state.getPreQualification,
//       loading: true,
//       payload: payload,
//     },
//   });
// };

// export const getPreQualificationSuccess = (state: User_types, {data}) => {
//   return state.merge({
//     getPreQualification: {
//       ...state.getPreQualification,
//       loading: false,
//       data: data,
//       error: null,
//     },
//   });
// };

// export const getPreQualificationFailure = (state: User_types) => {
//   return state.merge({
//     getPreQualification: {
//       ...state.getPreQualification,
//       loading: false,
//       payload: null,
//       error: true,
//     },
//   });
// };

export const closeMyAccountRequest = (state: User_types, {}) => {
  return state.merge({
    closeMyAccount: {
      ...state.closeMyAccount,
      loading: true,
    },
  });
};

export const closeMyAccountSuccess = (state: User_types, {data}) => {
  return state.merge({
    closeMyAccount: {
      ...state.closeMyAccount,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const closeMyAccountFailure = (state: User_types) => {
  return state.merge({
    closeMyAccount: {
      ...state.closeMyAccount,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getSpecialEventsRequest = (state: Interface, {payload}) => {
  return state.merge({
    getSpecialEvents: {
      ...state.getSpecialEvents,
      loading: true,
      payload: payload,
    },
  });
};

export const getSpecialEventsSuccess = (state: User_types, {data}) => {
  return state.merge({
    getSpecialEvents: {
      ...state.getSpecialEvents,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getSpecialEventsFailure = (state: User_types) => {
  return state.merge({
    getSpecialEvents: {
      ...state.getSpecialEvents,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const subscribeEventRequest = (state: User_types, {payload}) => {
  return state.merge({
    subscribeEvent: {
      ...state.subscribeEvent,
      loading: true,
      payload: payload,
    },
  });
};

export const subscribeEventSuccess = (state: User_types, {data}) => {
  return state.merge({
    subscribeEvent: {
      ...state.subscribeEvent,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const subscribeEventFailure = (state: User_types) => {
  return state.merge({
    subscribeEvent: {
      ...state.subscribeEvent,
      loading: false,
      payload: null,
      error: true,
      data: null,
    },
  });
};

// export const getScoreRequest = (state: Interface, {payload}) => {
//   return state.merge({
//     getScore: {
//       ...state.getScore,
//       loading: true,
//       payload: payload,
//     },
//   });
// };

// export const getScoreSuccess = (state: Interface, {data}) => {
//   return state.merge({
//     getScore: {
//       ...state.getScore,
//       loading: false,
//       data: data,
//       error: null,
//     },
//   });
// };

// export const getScoreFailure = (state: Interface) => {
//   return state.merge({
//     getScore: {
//       ...state.getScore,
//       loading: false,
//       payload: null,
//       error: true,
//     },
//   });
// };

export const getAssociatedUserRequest = (state: Interface, {payload}) => {
  return state.merge({
    getAssociatedUser: {
      ...state.getAssociatedUser,
      loading: true,
      payload: payload,
    },
  });
};

export const getAssociatedUserSuccess = (state: Interface, {data}) => {
  return state.merge({
    getAssociatedUser: {
      ...state.getAssociatedUser,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAssociatedUserFailure = (state: Interface) => {
  return state.merge({
    getAssociatedUser: {
      ...state.getAssociatedUser,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getUserAttributeRequest = (state: Interface, {payload}) => {
  return state.merge({
    getUserAttribute: {
      ...state.getUserAttribute,
      loading: true,
      payload: payload,
    },
  });
};

export const getUserAttributeSuccess = (state: Interface, {data}) => {
  return state.merge({
    getUserAttribute: {
      ...state.getUserAttribute,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getUserAttributeFailure = (state: Interface) => {
  return state.merge({
    getUserAttribute: {
      ...state.getUserAttribute,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getVenddorsDetailRequest = (state: Interface, {payload}) => {
  return state.merge({
    getVenddorsDetail: {
      ...state.getVenddorsDetail,
      loading: true,
      payload: payload,
    },
  });
};

export const getVenddorsDetailSuccess = (state: Interface, {data}) => {
  return state.merge({
    getVenddorsDetail: {
      ...state.getVenddorsDetail,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getVenddorsDetailFailure = (state: Interface) => {
  return state.merge({
    getVenddorsDetail: {
      ...state.getVenddorsDetail,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getVenddorListingVehicleRequest = (
  state: Interface,
  {payload, isPagination}
) => {
  return state.merge({
    getVenddorListingVehicle: {
      ...state.getVenddorListingVehicle,
      loading: isPagination ? false : true,
      paginationLoading: isPagination ? true : false,
      payload: payload,
    },
  });
};

export const getVenddorListingVehicleSuccess = (
  state: Interface,
  {data, isPagination}
) => {
  const list = isPagination
    ? [...state.getVenddorListingVehicle.data, ...data?.items]
    : data?.items;

  const noRemainingData = list?.length >= data?.totalItems;

  return state.merge({
    getVenddorListingVehicle: {
      ...state.getVenddorListingVehicle,
      loading: false,
      paginationLoading: false,
      totalItems: data?.totalItems,
      noMoreData: noRemainingData,
      data: list,
      error: null,
    },
  });
};

export const getVenddorListingVehicleFailure = (state: Interface) => {
  return state.merge({
    getVenddorListingVehicle: {
      ...state.getVenddorListingVehicle,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getPrivateProfileInfoRequest = (state: Interface, {payload}) => {
  return state.merge({
    getPrivateProfileInfo: {
      ...state.getPrivateProfileInfo,
      loading: true,
      payload: payload,
    },
  });
};

export const getPrivateProfileInfoSuccess = (state: Interface, {data}) => {
  return state.merge({
    getPrivateProfileInfo: {
      ...state.getPrivateProfileInfo,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getPrivateProfileInfoFailure = (state: Interface) => {
  return state.merge({
    getPrivateProfileInfo: {
      ...state.getPrivateProfileInfo,
      loading: false,
      payload: null,
      error: true,
    },
  });
};
export const isConnectedVenddor = (state: Interface, {data}) => {
  return state.merge({
    isConnectedVenddor: {
      ...state.isConnectedVenddor,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAssociatedMemberRequest = (state: Interface, {payload}) => {
  return state.merge({
    getAssociatedMember: {
      ...state.getAssociatedMember,
      loading: true,
      payload: payload,
    },
  });
};

export const getAssociatedMemberSuccess = (state: Interface, {data}) => {
  return state.merge({
    getAssociatedMember: {
      ...state.getAssociatedMember,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getAssociatedMemberFailure = (state: Interface) => {
  return state.merge({
    getAssociatedMember: {
      ...state.getAssociatedMember,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const getWebinarEventDetailRequest = (state: Interface, {payload}) => {
  return state.merge({
    getWebinarEventDetail: {
      ...state.getWebinarEventDetail,
      loading: true,
      payload: payload,
    },
  });
};

export const getWebinarEventDetailSuccess = (state: Interface, {data}) => {
  return state.merge({
    getWebinarEventDetail: {
      ...state.getWebinarEventDetail,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const getWebinarEventDetailFailure = (state: Interface) => {
  return state.merge({
    getWebinarEventDetail: {
      ...state.getWebinarEventDetail,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

export const registerForWebinarRequest = (state: Interface, {payload}) => {
  return state.merge({
    registerForWebinar: {
      ...state.registerForWebinar,
      loading: true,
      payload: payload,
    },
  });
};

export const registerForWebinarSuccess = (state: Interface, {data}) => {
  return state.merge({
    registerForWebinar: {
      ...state.registerForWebinar,
      loading: false,
      data: data,
      error: null,
    },
  });
};

export const registerForWebinarFailure = (state: Interface) => {
  return state.merge({
    registerForWebinar: {
      ...state.registerForWebinar,
      loading: false,
      payload: null,
      error: true,
    },
  });
};

/* ------------- Hookup Reducers To Types ------------- */

export const reducer = createReducer(INITIAL_STATE, {
  [Types.UPDATE_USER]: updateUser,

  [Types.IS_CONNECTED_VENDDOR]: isConnectedVenddor,
  [Types.RESTRICT_VENDDOR]: restrictVenddor,
  [Types.SET_USER]: setUser,
  [Types.SET_USER_FLOW]: setUserFlow,
  [Types.SET_INTERNET]: setInternet,
  [Types.RESET_USER_REDUX]: resetUserRedux,
  [Types.TWO_FA_ENABLE_REQUEST]: twoFAEnableRequest,
  [Types.TWO_FA_ENABLE_SUCCESS]: twoFAEnableSuccess,
  [Types.TWO_FA_ENABLE_FAILURE]: twoFAEnableFailure,

  [Types.UPLOAD_PROFILE_PICTURE_REQUEST]: uploadProfilePictureRequest,
  [Types.UPLOAD_PROFILE_PICTURE_SUCCESS]: uploadProfilePictureSuccess,
  [Types.UPLOAD_PROFILE_PICTURE_FAILURE]: uploadProfilePictureFailure,

  [Types.UPLOAD_IMAGE_REQUEST]: uploadImageRequest,
  [Types.UPLOAD_IMAGE_SUCCESS]: uploadImageSuccess,
  [Types.UPLOAD_IMAGE_FAILURE]: uploadImageFailure,

  [Types.ADD_ALERTS_REQUEST]: addAlertsRequest,
  [Types.ADD_ALERTS_SUCCESS]: addAlertsSuccess,
  [Types.ADD_ALERTS_FAILURE]: addAlertsFailure,

  [Types.USERDETAIL_REQUEST]: userdetailRequest,
  [Types.USERDETAIL_SUCCESS]: userdetailSuccess,
  [Types.USERDETAIL_FAILURE]: userdetailFailure,

  [Types.ADDUSERDETAIL_REQUEST]: adduserdetailRequest,
  [Types.ADDUSERDETAIL_SUCCESS]: adduserdetailSuccess,
  [Types.ADDUSERDETAIL_FAILURE]: adduserdetailFailure,

  [Types.ADDUSERADDRESS_REQUEST]: adduseraddressRequest,
  [Types.ADDUSERADDRESS_SUCCESS]: adduseraddressSuccess,
  [Types.ADDUSERADDRESS_FAILURE]: adduseraddressFailure,

  [Types.ADDUPDATENOTIFICATIONS_REQUEST]: addupdatenotificationsRequest,
  [Types.ADDUPDATENOTIFICATIONS_SUCCESS]: addupdatenotificationsSuccess,
  [Types.ADDUPDATENOTIFICATIONS_FAILURE]: addupdatenotificationsFailure,

  [Types.REMOVEUSERINFO_REQUEST]: removeuserinfoRequest,
  [Types.REMOVEUSERINFO_SUCCESS]: removeuserinfoSuccess,
  [Types.REMOVEUSERINFO_FAILURE]: removeuserinfoFailure,

  [Types.GET_ASSOCIATED_MEMBER_REQUEST]: getAssociatedMemberRequest,
  [Types.GET_ASSOCIATED_MEMBER_SUCCESS]: getAssociatedMemberSuccess,
  [Types.GET_ASSOCIATED_MEMBER_FAILURE]: getAssociatedMemberFailure,

  [Types.REMOVEVEHICLEFROMGARAGE_REQUEST]: removevehiclefromgarageRequest,
  [Types.REMOVEVEHICLEFROMGARAGE_SUCCESS]: removevehiclefromgarageSuccess,
  [Types.REMOVEVEHICLEFROMGARAGE_FAILURE]: removevehiclefromgarageFailure,

  [Types.GETCONNECTEDSOCIALACCOUNTS_REQUEST]: getconnectedsocialaccountsRequest,
  [Types.GETCONNECTEDSOCIALACCOUNTS_SUCCESS]: getconnectedsocialaccountsSuccess,
  [Types.GETCONNECTEDSOCIALACCOUNTS_FAILURE]: getconnectedsocialaccountsFailure,

  [Types.REMOVEALLPHOTOSFROMGARAGE_REQUEST]: removeallphotosfromgarageRequest,
  [Types.REMOVEALLPHOTOSFROMGARAGE_SUCCESS]: removeallphotosfromgarageSuccess,
  [Types.REMOVEALLPHOTOSFROMGARAGE_FAILURE]: removeallphotosfromgarageFailure,

  [Types.CHANGEUSERPASSWORD_REQUEST]: changeuserpasswordRequest,
  [Types.CHANGEUSERPASSWORD_SUCCESS]: changeuserpasswordSuccess,
  [Types.CHANGEUSERPASSWORD_FAILURE]: changeuserpasswordFailure,

  [Types.UPLOADUSERSIGNATURE_REQUEST]: uploadusersignatureRequest,
  [Types.UPLOADUSERSIGNATURE_SUCCESS]: uploadusersignatureSuccess,
  [Types.UPLOADUSERSIGNATURE_FAILURE]: uploadusersignatureFailure,

  [Types.REMOVE_USER_SIGNATURE_REQUEST]: removeUserSignatureRequest,
  [Types.REMOVE_USER_SIGNATURE_SUCCESS]: removeUserSignatureSuccess,
  [Types.REMOVE_USER_SIGNATURE_FAILURE]: removeUserSignatureFailure,

  [Types.ADD_PRE_QUALIFICATION_REQUEST]: addPreQualificationRequest,
  [Types.ADD_PRE_QUALIFICATION_SUCCESS]: addPreQualificationSuccess,
  [Types.ADD_PRE_QUALIFICATION_FAILURE]: addPreQualificationFailure,

  [Types.FIND_MUVERS_REQUEST]: findMuversRequest,
  [Types.FIND_MUVERS_SUCCESS]: findMuversSuccess,
  [Types.FIND_MUVERS_FAILURE]: findMuversFailure,

  [Types.CONNECT_MUVER_REQUEST]: connectMuverRequest,
  [Types.CONNECT_MUVER_SUCCESS]: connectMuverSuccess,
  [Types.CONNECT_MUVER_FAILURE]: connectMuverFailure,

  [Types.GET_MEMBER_SPECIFIC_ALERTS_BY_MUVER_REQUEST]:
    getMemberSpecificAlertsByMuverRequest,
  [Types.GET_MEMBER_SPECIFIC_ALERTS_BY_MUVER_SUCCESS]:
    getMemberSpecificAlertsByMuverSuccess,
  [Types.GET_MEMBER_SPECIFIC_ALERTS_BY_MUVER_FAILURE]:
    getMemberSpecificAlertsByMuverFailure,

  [Types.GET_MEMBERS_OF_CONNECTED_MUVER_REQUEST]:
    getMembersOfConnectedMuverRequest,
  [Types.GET_MEMBERS_OF_CONNECTED_MUVER_SUCCESS]:
    getMembersOfConnectedMuverSuccess,
  [Types.GET_MEMBERS_OF_CONNECTED_MUVER_FAILURE]:
    getMembersOfConnectedMuverFailure,

  [Types.DELETE_ALERT_REQUEST]: deleteAlertRequest,
  [Types.DELETE_ALERT_SUCCESS]: deleteAlertSuccess,
  [Types.DELETE_ALERT_FAILURE]: deleteAlertFailure,
  [Types.GET_MEMBERS_TO_WHOME_ALERTS_ASSIGNED_REQUEST]:
    getMembersToWhomeAlertsAssignedRequest,
  [Types.GET_MEMBERS_TO_WHOME_ALERTS_ASSIGNED_SUCCESS]:
    getMembersToWhomeAlertsAssignedSuccess,
  [Types.GET_MEMBERS_TO_WHOME_ALERTS_ASSIGNED_FAILURE]:
    getMembersToWhomeAlertsAssignedFailure,

  [Types.GET_MUVER_CONNECTED_MEMBER_REQUEST]: getMuverConnectedMemberRequest,
  [Types.GET_MUVER_CONNECTED_MEMBER_SUCCESS]: getMuverConnectedMemberSuccess,
  [Types.GET_MUVER_CONNECTED_MEMBER_FAILURE]: getMuverConnectedMemberFailure,

  [Types.REMOVE_CONNECTED_VENDER_REQUEST]: removeConnectedVenderRequest,
  [Types.REMOVE_CONNECTED_VENDER_SUCCESS]: removeConnectedVenderSuccess,
  [Types.REMOVE_CONNECTED_VENDER_FAILURE]: removeConnectedVenderFailure,

  [Types.GET_INTRESTED_MEMBER_REQUEST]: getIntrestedMemberRequest,
  [Types.GET_INTRESTED_MEMBER_SUCCESS]: getIntrestedMemberSuccess,
  [Types.GET_INTRESTED_MEMBER_FAILURE]: getIntrestedMemberFailure,

  [Types.CONFIRM_USER_PASSWORD_REQUEST]: confirmUserPasswordRequest,
  [Types.CONFIRM_USER_PASSWORD_SUCCESS]: confirmUserPasswordSuccess,
  [Types.CONFIRM_USER_PASSWORD_FAILURE]: confirmUserPasswordFailure,

  [Types.REMOVE_LICENSE_IMAGES_REQUEST]: removeLicenseImagesRequest,
  [Types.REMOVE_LICENSE_IMAGES_SUCCESS]: removeLicenseImagesSuccess,
  [Types.REMOVE_LICENSE_IMAGES_FAILURE]: removeLicenseImagesFailure,

  [Types.ADD_FLINKS_CREDENTIALS_REQUEST]: addFlinksCredentialsRequest,
  [Types.ADD_FLINKS_CREDENTIALS_SUCCESS]: addFlinksCredentialsSuccess,
  [Types.ADD_FLINKS_CREDENTIALS_FAILURE]: addFlinksCredentialsFailure,

  [Types.GET_CONNECTED_ACCOUNT_DETAILS_REQUEST]:
    getConnectedAccountDetailsRequest,
  [Types.GET_CONNECTED_ACCOUNT_DETAILS_SUCCESS]:
    getConnectedAccountDetailsSuccess,
  [Types.GET_CONNECTED_ACCOUNT_DETAILS_FAILURE]:
    getConnectedAccountDetailsFailure,

  [Types.REMOVE_FLINKS_ACCOUNT_REQUEST]: removeFlinksAccountRequest,
  [Types.REMOVE_FLINKS_ACCOUNT_SUCCESS]: removeFlinksAccountSuccess,
  [Types.REMOVE_FLINKS_ACCOUNT_FAILURE]: removeFlinksAccountFailure,

  [Types.DE_ACTIVATE_ACCOUNT_REQUEST]: deActivateAccountRequest,
  [Types.DE_ACTIVATE_ACCOUNT_SUCCESS]: deActivateAccountSuccess,
  [Types.DE_ACTIVATE_ACCOUNT_FAILURE]: deActivateAccountFailure,
  [Types.GET_ONFIDO_SDK_TOKEN_REQUEST]: getOnfidoSDKTokenRequest,
  [Types.GET_ONFIDO_SDK_TOKEN_SUCCESS]: getOnfidoSDKTokenSuccess,
  [Types.GET_ONFIDO_SDK_TOKEN_FAILURE]: getOnfidoSDKTokenFailure,

  [Types.CHECK_ONFIDO_RESULT_REQUEST]: checkOnfidoResultRequest,
  [Types.CHECK_ONFIDO_RESULT_SUCCESS]: checkOnfidoResultSuccess,
  [Types.CHECK_ONFIDO_RESULT_FAILURE]: checkOnfidoResultFailure,

  [Types.GET_ONFIDO_STATUS_REQUEST]: getOnfidoStatusRequest,
  [Types.GET_ONFIDO_STATUS_SUCCESS]: getOnfidoStatusSuccess,
  [Types.GET_ONFIDO_STATUS_FAILURE]: getOnfidoStatusFailure,

  [Types.VERIFY_TWO_FACTOR_REQUEST]: verifyTwoFactorRequest,
  [Types.VERIFY_TWO_FACTOR_SUCCESS]: verifyTwoFactorSuccess,
  [Types.VERIFY_TWO_FACTOR_FAILURE]: verifyTwoFactorFailure,

  [Types.SEND_TWO_WAY_REQUEST]: sendTwoWayRequest,
  [Types.SEND_TWO_WAY_SUCCESS]: sendTwoWaySuccess,
  [Types.SEND_TWO_WAY_FAILURE]: sendTwoWayFailure,
  [Types.TWO_FA_STEP_REQUEST]: twoFAStepRequest,

  [Types.GET_EQUI_FAX_QUESTIONS_REQUEST]: getEquiFaxQuestionsRequest,
  [Types.GET_EQUI_FAX_QUESTIONS_SUCCESS]: getEquiFaxQuestionsSuccess,
  [Types.GET_EQUI_FAX_QUESTIONS_FAILURE]: getEquiFaxQuestionsFailure,

  [Types.BECOME_A_VENDDOR_REQUEST]: becomeAVenddorRequest,
  [Types.BECOME_A_VENDDOR_SUCCESS]: becomeAVenddorSuccess,
  [Types.BECOME_A_VENDDOR_FAILURE]: becomeAVenddorFailure,

  // [Types.SAVE_EQUI_FAX_ANSWERS_REQUEST]: saveEquiFaxAnswersRequest,
  // [Types.SAVE_EQUI_FAX_ANSWERS_SUCCESS]: saveEquiFaxAnswersSuccess,
  // [Types.SAVE_EQUI_FAX_ANSWERS_FAILURE]: saveEquiFaxAnswersFailure,

  // [Types.SAVE_PRE_QUALIFICATION_REQUEST]: savePreQualificationRequest,
  // [Types.SAVE_PRE_QUALIFICATION_SUCCESS]: savePreQualificationSuccess,
  // [Types.SAVE_PRE_QUALIFICATION_FAILURE]: savePreQualificationFailure,

  // [Types.GET_PRE_QUALIFICATION_REQUEST]: getPreQualificationRequest,
  // [Types.GET_PRE_QUALIFICATION_SUCCESS]: getPreQualificationSuccess,
  // [Types.GET_PRE_QUALIFICATION_FAILURE]: getPreQualificationFailure,

  [Types.CLOSE_MY_ACCOUNT_REQUEST]: closeMyAccountRequest,
  [Types.CLOSE_MY_ACCOUNT_SUCCESS]: closeMyAccountSuccess,
  [Types.CLOSE_MY_ACCOUNT_FAILURE]: closeMyAccountFailure,

  [Types.GET_SPECIAL_EVENTS_REQUEST]: getSpecialEventsRequest,
  [Types.GET_SPECIAL_EVENTS_SUCCESS]: getSpecialEventsSuccess,
  [Types.GET_SPECIAL_EVENTS_FAILURE]: getSpecialEventsFailure,

  [Types.SUBSCRIBE_EVENT_REQUEST]: subscribeEventRequest,
  [Types.SUBSCRIBE_EVENT_SUCCESS]: subscribeEventSuccess,
  [Types.SUBSCRIBE_EVENT_FAILURE]: subscribeEventFailure,

  // [Types.GET_SCORE_REQUEST]: getScoreRequest,
  // [Types.GET_SCORE_SUCCESS]: getScoreSuccess,
  // [Types.GET_SCORE_FAILURE]: getScoreFailure,

  [Types.GET_ASSOCIATED_USER_REQUEST]: getAssociatedUserRequest,
  [Types.GET_ASSOCIATED_USER_SUCCESS]: getAssociatedUserSuccess,
  [Types.GET_ASSOCIATED_USER_FAILURE]: getAssociatedUserFailure,

  [Types.GET_USER_ATTRIBUTE_REQUEST]: getUserAttributeRequest,
  [Types.GET_USER_ATTRIBUTE_SUCCESS]: getUserAttributeSuccess,
  [Types.GET_USER_ATTRIBUTE_FAILURE]: getUserAttributeFailure,

  [Types.VERSION_NUMBER]: versionNumber,
  [Types.SAVE_USER_LANGUAGE]: saveUserLanguage,

  [Types.GET_VENDDORS_DETAIL_REQUEST]: getVenddorsDetailRequest,
  [Types.GET_VENDDORS_DETAIL_SUCCESS]: getVenddorsDetailSuccess,
  [Types.GET_VENDDORS_DETAIL_FAILURE]: getVenddorsDetailFailure,

  [Types.GET_VENDDOR_LISTING_VEHICLE_REQUEST]: getVenddorListingVehicleRequest,
  [Types.GET_VENDDOR_LISTING_VEHICLE_SUCCESS]: getVenddorListingVehicleSuccess,
  [Types.GET_VENDDOR_LISTING_VEHICLE_FAILURE]: getVenddorListingVehicleFailure,

  [Types.GET_PRIVATE_PROFILE_INFO_REQUEST]: getPrivateProfileInfoRequest,
  [Types.GET_PRIVATE_PROFILE_INFO_SUCCESS]: getPrivateProfileInfoSuccess,
  [Types.GET_PRIVATE_PROFILE_INFO_FAILURE]: getPrivateProfileInfoFailure,

  [Types.GET_WEBINAR_EVENT_DETAIL_REQUEST]: getWebinarEventDetailRequest,
  [Types.GET_WEBINAR_EVENT_DETAIL_SUCCESS]: getWebinarEventDetailSuccess,
  [Types.GET_WEBINAR_EVENT_DETAIL_FAILURE]: getWebinarEventDetailFailure,

  [Types.REGISTER_FOR_WEBINAR_REQUEST]: registerForWebinarRequest,
  [Types.REGISTER_FOR_WEBINAR_SUCCESS]: registerForWebinarSuccess,
  [Types.REGISTER_FOR_WEBINAR_FAILURE]: registerForWebinarFailure,
});
