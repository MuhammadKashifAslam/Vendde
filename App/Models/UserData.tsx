export interface UserData {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  password: any;
  imageUrl: any;
  isActivated: boolean;
  isQuizAttemped: boolean;
  middleName: string;
  phoneNumber: string;
  cellNumber: string;
  suffix: string;
  dateOfBirth: string;
  drivingLicence: string;
  memberSince: string;
  userLanguages: Array<any>;
  languageId: 1 | 2 | 3;
  /**
   *  1:English;
   * 2:Francais;
  
   *
   */
  occupationId: 1 | 2 | 3;
  occupation: string;
  userSignature: string;
  sin: string;
  licenseImageBack: string;
  licenseImageFront: string;
  licenseExpireyDate: any;
  rating: 1 | 2 | 3 | 4 | 5;
  userSingatureBase64: string;
  userInitals: string;
  fcmToken: any;
  accountId: number;
  provisonalLicenseNumber: number;
  isPrivate: boolean;
  licenseEarnedDate: Date;
  isOnfidoReportClear: boolean;
  isSchoolCompleted: boolean;
  isReviewd: boolean;
  schoolCompletionDate: boolean;
  userLoginHistory: any;
  preQualificationSettings: any;
  notifications: any;
  userRoleMappings: any;
  userSocialAccounts: any;
  userAddresses: any;
  userNotificationSettings: any;
  garageItems: any;
  userAlerts: [];
  personalityQuizAnswers: any;
  pipeLineDealers: any;
  pipeLineMembers: any;
  pipeLineUsers: any;
  reviews: any;
  listedVehicle: any;
  vuUserLessons: any;
  flinks: any;
  aUser: any;
  associateUser: any;
  userAlertsForMobile: [];
  /**
   *  1:Member;
   * 2:Venddor;
   * 3:Venddealer;
   *
   */
  roleId: 1 | 2 | 3;
  homeAddress: any;
  billingAddress: any;
  shippingAddress: any;
  connectedMuver: any;
  isConnectedMuver: boolean;
  alertsAssignedTo: any;
  membersOfThisMuver: any;
  isReviewed: boolean;
  ratings: any;
  token: any;
  averageRating: any;
  lastLoginModel: any;
  userAddress: userAddress;
  isMessageAdded: boolean;
  isPinned: boolean;
  isSubscribed: boolean;
  isSubscribedByCurrentUser: boolean;
  lastMessage: any;
  isProfileCompleted: boolean;
  isUserWithMultipleRole: boolean;
  is2FARequired: boolean;
  isDeleted: boolean;
  createdBy: number;
  updatedBy: number;
  createdDate: Date;
  updatedDate: Date;
}

interface userAddress {
  userAddressId: number;
  userId: number;
  street: string;
  city: string;
  province: string;
  googleSearchedAddress: any;
  provinceAbrivation: string;
  postalCode: number;
  addressType: number;
  addedBy: any;
  isSameBillingAddress: boolean;
  isSameShippingAddress: boolean;
  latitude: number;
  longitude: number;
  distance: any;
  isDeleted: boolean;
  createdBy: number;
  updatedBy: number;
  createdDate: Date;
  updatedDate: Date;
}
