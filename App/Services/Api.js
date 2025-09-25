import apisauce from 'apisauce';
import {Platform} from 'react-native';
import {IOS} from '../Constants';
import {BASEURL} from '../Constants/BaseUrl';

const create = (baseURL = BASEURL) => {
  // const token = await AsyncStorage.getItem('token');
  const api = apisauce.create({
    baseURL,
    headers: {
      'Cache-Control': 'no-cache',
      timeZoneOffset: new Date().getTimezoneOffset(), //to helpBackEnd to get client side time according to their time zone
      clientPlatForm: Platform.OS,
    },
    timeout: 60000,
  });
  const setAuthToken = (token) => {
    api.setHeader('Authorization', token);
  };
  const deActivateAccountRequest = () => {
    return api.post('/mobile/user/DeactiveAccount');
  };
  const registerRequest = (payload) => {
    return api.post('/mobile/Account/Register', payload);
  };
  const getValuationRequest = (payload) => {
    return api.post('/mobile/ThirdParty/GetVehicleEstimation', payload);
  };
  const loginRequest = (payload) => {
    return api.post('/mobile/Account/Login', payload);
  };
  const forgotRequest = (payload) => {
    return api.post('/mobile/Account/ForgotPassword', payload);
  };
  const fetchListRequest = (payload) => {
    // return api.get('/mobile/User/GetUsersGarageItems', payload);
    return api.post('/mobile/user/GetUserVehicles', payload);
  };
  const garageVehicleListForFunnelRequest = (payload) => {
    // return api.get('/mobile/User/GetUsersGarageItems', payload);
    return api.post('/mobile/garage/GetValuedVehicle', payload);
  };
  const twoFAEnableRequest = (payload) => {
    return api.get(
      '/mobile/account/EnableTwoWay?password=' +
        payload?.password +
        '&alter2way=' +
        payload?.alter2way
    );
  };

  const verifyTwoFactorRequest = (payload) => {
    return api.get(
      '/mobile/account/VerifyTwoWay/?userId=' +
        payload?.user?.userId +
        '&code=' +
        payload?.code
    );
  };
  const sendTwoWayRequest = (payload) => {
    return api.get('/mobile/account/SendTwoWay?userId=' + payload);
  };

  const addVehicleRequest = (payload) => {
    return api.post('/mobile/garage/AddGarageWithAngleImages', payload);
  };
  const addGarageItemRequest = (payload) => {
    return api.post('/mobile/Garage/AddGarage', payload);
  };
  const addGarageDisclousureRequest = (payload) => {
    return api.post('/mobile/Garage/AddGarageDisclosure', payload);
  };
  const getGarageDisclousureRequest = (payload) => {
    return api.get('/mobile/Garage/GetGarageDisclosure?garageId=' + payload);
  };
  const vehicleHistoryRequest = (payload) => {
    return api.get('/mobile/history/GetGarageVinHistory?garageId=' + payload);
  };
  const uploadGarageImages = (payload) => {
    return api.post('/mobile/Garage/UploadGarageImages', payload, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  };
  const getMarketPlaceListing = (payload) => {
    return api.post('/mobile/Marketplace/MarketplaceList', payload);
  };

  const getMarketPlaceMuvers = (payload) => {
    return api.post('mobile/Marketplace/VenddorList', payload);
  };
  const getBestMatchVenddorRequest = (payload) => {
    return api.get('mobile/User/FindMuvers', payload);
  };

  const getMarketPlaceListingSearch = (payload) => {
    return api.get('/mobile/Garage/MarketPlaceListingSearch' + payload);
  };

  const getAllPhotos = (payload) => {
    return api.get('mobile/Garage/GetGarageImagesById?garageId=' + payload);
  };
  const getMuverDetailsById = (payload) => {
    return api.get('/mobile/User/GetMuverDetailsById?id=' + payload);
  };

  const getGarageItemByVin = (payload) => {
    return api.get('/mobile/Garage/GetGarageItemByVin?vin=' + payload);
  };

  const getMuversDetailByIdRequest = (payload) => {
    return api.get('/mobile/Marketplace/VenddorDetailById/' + payload);
  };
  const getuserDetail = () => {
    return api.get('/mobile/User/GetUserDetails');
  };

  const adduserDetails = (payload) => {
    return api.post('/mobile/User/AddProfileDetails', payload);
  };
  const addPersonaAddress = (payload) => {
    return api.post('/mobile/User/AddUpdateUserAddress', payload);
  };
  const addupdatenotifications = (payload) => {
    return api.post('/mobile/Settings/AddUpdateNotification', payload);
  };
  const removeuserinfo = (payload) => {
    return api.post('/mobile/Settings/RemovePersonalInformation', payload);
  };
  const removevehiclefromgarage = (payload) => {
    return api.post('/mobile/Settings/RemoveVehicleFromGarage', payload);
  };
  const removeallphotosfromgarage = (payload) => {
    return api.post('/mobile/Settings/RemoveAllPhotosByGarageId', payload);
  };

  const getsocialaccounts = (payload) => {
    return api.post('/mobile/Settings/GetSocialAccounts?UserId=' + payload);
  };
  const changepassword = (payload) => {
    return api.post('/mobile/User/ChangePassword', payload);
  };
  const uploadsignature = (payload) => {
    return api.post(
      `/mobile/ImageUpload/UploadImage?imageUploadType=${payload.type}`,
      payload.image,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
  };
  const removesignature = (payload) => {
    return api.post('/mobile/User/RemoveUserSignature', payload);
  };
  const uploadImage = (payload) => {
    let url = payload.garageId ? `garageId=${payload.garageId}&` : ``;

    return api.post(
      `/mobile/ImageUpload/UploadImage?${url}imageUploadType=${payload.type} `,
      payload.image,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
  };

  const getConfigurableValues = (payload) => {
    return api.get('/mobile/ConfigurableValues/GetConfigurableValues');
  };

  const addAlerts = (payload) => {
    return api.post('/mobile/Alerts/AddAlert', payload);
  };

  const addVehicleStep = (payload) => {
    return api.post('/mobile/Garage/AddUpdateGarageInSteps', payload);
  };

  const getVehicleMetaData = (payload) => {
    return api.get('/mobile/vehicle/AllVehiclesWithMetaData');
  };
  const getLetsRollMuver = () => {
    return api.get('/mobile/User/FindMuvers/?searchType=SBS');
  };

  const fetchCarDetailRequest = (garage_id) => {
    return api.get(`mobile/Garage/GetGarageImagesById?garageId=${garage_id}`);
  };
  const soldPurchaseListRequest = (garage_id) => {
    return api.get(`mobile/garage/GetSoldPurchaseVehicle`);
  };
  const returnTransactionRequest = (payload) => {
    return api.post(`mobile/garage/SubmitReturnRequest`, payload);
  };

  const approveTransactionRequest = (payload) => {
    return api.post(`mobile/Garage/ChangeGarageStatus`, payload);
  };
  const addPreQualification = (payload) => {
    return api.post(
      'mobile/Settings/AddUpdatePreQualificationDetails',

      payload
    );
  };
  const getEquiFaxQuestionRequest = (payload) => {
    return api.post('mobile/thirdparty/EiDVerifierStep1', payload);
  };
  const saveEquiFaxAnswersRequest = (payload) => {
    return api.post('mobile/thirdparty/EiDVerifierStep2', payload);
  };
  const savePreQualificationRequest = (payload) => {
    return api.post(
      'mobile/Settings/AddUpdatePrequalificationAfterCredit',
      payload
    );
  };
  const updatePipeLineDealStatusByGarageRequest = (payload) => {
    return api.get(
      '/mobile/Pipeline/UpdatePipeLineDealStatusByGarage?garageId=' +
        payload.garageId +
        '&LinkPipelineDealsStatusId=' +
        payload.LinkPipelineDealsStatusId
    );
  };

  const getMemberSpecificAlertsByMuver = (payload) => {
    return api.get(
      '/mobile/User/GetMemberSpecificAlertsByMuver?assignedUserId=' + payload
    );
  };
  const getPreQualificationRequest = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
      return api.get(
        'mobile/Settings/GetPrequalificationReportData?userId=' + payload
      );
    }
    return api.get(
      'mobile/Settings/GetPrequalificationReportData?userId=' + payload
    );
  };
  const findMuversRequest = (payload) => {
    return api.get('/mobile/User/FindMuvers/?searchType=SBS');
  };
  const searchMuverRequest = (payload) => {
    return api.post('/mobile/User/FindMuversPaginatedSearch', payload);
  };
  const saveOrderFunnel = (payload) => {
    return api.post('/mobile/OrderFunnel/SaveOrderFunnel', payload);
  };
  const getPDFRequest = (payload) => {
    return api.post('/mobile/Common/GenerateDocument', payload);
  };
  const getDocumentByGarageId = (payload) => {
    return api.get(
      '/mobile/ImageUpload/GetAllUserAndGarageIdAttachment?garageId=' +
        payload.garageId +
        '&userId=' +
        payload.addedById
    );
  };

  const getListedVehicleRequest = (payload) => {
    return api.get(
      '/mobile/Pipeline/GetListedVehicle?buyerId=' +
        payload.buyerId +
        '&garageId=' +
        payload.garageId
    );
  };

  const connectMuverRequest = (payload) => {
    return api.post('/mobile/User/ConnectMuver', payload);
  };

  const addGarageValuationRequest = (payload) => {
    return api.post('/mobile/Garage/AddGarageValuation', payload);
  };

  const getGarageItemById = (payload) => {
    return api.get('/mobile/Garage/GetGarageItemById?garageId=' + payload);
  };

  const onFavoriteVehicle = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/FavouriteVehicle/ToggelFavouriteVehicle', payload);
  };

  const simpleGarageImageUpload = (payload, token) => {
    // return api.post('/mobile/Garage/UploadGarageImages', payload, {
    //   headers: {
    //     'Content-Type': 'application/x-www-form-urlencoded',
    //   },
    // })

    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/Garage/UploadGarageImages', payload, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  };

  const simpleImageUpload = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/garage/SignatureUpload', payload);
  };

  const signAgreementRequest = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/OrderFunnel/SignAgreement', payload);
  };

  const searchMembersFromMuverAlerts = (payload) => {
    return api.get('/mobile/User/SearchMembersFromMuverAlerts?name=' + payload);
  };
  const deleteAlertRequest = (payload) => {
    return api.post('/mobile/alerts/DeleteAlert', payload);
  };
  const pipeLineRequest = (payload) => {
    return api.post('/mobile/Pipeline/GetPaginatedUserPipeLines', payload);
  };

  const pipeLineDetailsRequest = (payload) => {
    // let newPayLoad = cloneDeep(payload);
    // newPayLoad.isMobile = true;

    //TODO: remove it after eid

    return api.post('/mobile/Pipeline/GetPipeLineDetail', payload);
  };
  const AddUpdatePipelineDealStatus = (payload) => {
    return api.post('/mobile/Pipeline/AddUpdatePipelineDealStatus', payload);
  };
  const getFavouriteRequest = (payload) => {
    return api.post('/mobile/FavouriteVehicle/GetFavourites?userId=' + payload);
  };
  const updateValuationRequest = (payload) => {
    return api.post('/mobile/Garage/UpdateGarageWithValuation', payload);
  };
  const updatePipelineDeal = (payload) => {
    return api.post('/mobile/pipeline/UpdatePipeLineDeal', payload);
  };
  const updateDealStatus = (payload) => {
    return api.post('/mobile/pipeline/UpdatePipeLineDealStatusValue', payload);
  };
  const updateDealStatusRequest = (payload) => {
    return api.post('/mobile/pipeline/UpdatePipeLineDealStatusValue', payload);
  };

  const getFavouriteGaragesRequest = (payload) => {
    return api.get(
      'mobile/FavouriteVehicle/GetFavouriteVehiclesByUserId?userId=' +
        payload +
        '&currentPageSize=1000'
    );
  };

  const cancelOrderFunnelRequest = (payload) => {
    return api.post('mobile/OrderFunnel/DeleteOrderFunnel', payload);
  };

  const getAllVendealersRequest = (payload) => {
    return api.get('/mobile/Chat/GetAllVenddealers');
  };

  const getMuverReviewByMember = (payload) => {
    return api.post('/mobile/Review/GetReviewsByMuverIdPaginated', payload);
  };

  const getReviewGivenToMuver = (payload) => {
    return api.post('/mobile/Review/GetReviewByUserIdPaginated', payload);
  };

  const addReviewToMuverRequest = (payload) => {
    return api.post('/mobile/Review/AddUpdateReview', payload);
  };
  const getReviewOfMuverById = (payload) => {
    return api.get('mobile/Review/GetReviewsByMuverId?muverId=' + payload);
  };

  const getMembersToWhomeAlertsAssigned = (payload) => {
    return api.post(
      'mobile/alerts/GetUsersToWhomALertsAssigned?muverId=' + payload
    );
  };
  const getOneReviewOfMuverById = (payload) => {
    return api.get('mobile/Review/GetReviewsByUserToMuver?muverId=' + payload);
  };

  const getNotificationCountRequest = (payload) => {
    return api.get('mobile/notifications/GetNotificationCount');
  };

  const getNotificationListRequest = (payload) => {
    return api.get('mobile/notifications/GetNotificationMessages');
  };

  const readSingleNotificationRequest = (payload) => {
    return api.get(
      'mobile/notifications/ReadSingleNotification?notficationId=' + payload
    );
  };

  const onLicenseScan = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/User/AddProfileDetails', payload);
  };

  const readAllNotificationCountRequest = (payload) => {
    return api.get('mobile/notifications/ReadAllNotificationsCount');
  };

  const deleteFcmTokenOnLogoutRequest = (payload) => {
    return api.post('mobile/firebase/DeleteFcmToken', payload);
  };

  const addUpdateFcmTokenRequest = (payload) => {
    return api.post('mobile/firebase/AddUpdateFcmToken', payload);
  };

  const getMuverConnectedMemberRequest = (payload) => {
    return api.post('mobile/User/GetAssociatedMembers', payload);
  };
  const removeConnectedVenderRequest = (payload) => {
    return api.get('/mobile/settings/RemoveAssociatedMuver');
  };

  const getIntrestedMemberRequest = (payload) => {
    return api.post('/mobile/FavouriteVehicle/GetInterestedMembers', payload);
  };
  const getQuizForSellRequest = (payload) => {
    return api.get(
      '/mobile/PersonalityQuiz/GetPersonalityQuiz/?quizType=' +
        payload?.quizType +
        '&userId=' +
        payload?.userId
    );
  };
  const setQuizForSellRequest = (payload) => {
    return api.post('/mobile/PersonalityQuiz/SubmitPersonalityQuiz', payload);
  };
  const confirmUserPasswordRequest = (payload) => {
    return api.post('/mobile/Account/ConfirmUserPassword', payload);
  };
  const orderRequiredDetailRequest = (payload) => {
    return api.get(
      '/mobile/OrderFunnel/getOrderFunnelDetailById?id=' + payload.detailId
    );
  };
  // '&orderDetailType=' +
  // payload.orderDetailType
  const getOrderFunnelDetailByIdRequest = (payload) => {
    return api.get(
      '/mobile/OrderFunnel/getOrderFunnelDetailById?id=' + payload.orderFunnelId
    );
  };

  const getDamageListRequest = () => {
    return api.get('/mobile/Garage/getDamageDeclarationTypes');
  };

  const saveDamageDeclarationRequest = (payload) => {
    return api.post('/mobile/Garage/AddGarageDamageDeclaration', payload);
  };

  const saveFixedDamageRequest = (payload) => {
    return api.post('/mobile/Garage/fixDamageDeclaration', payload);
  };

  const getDamageDeclarationByGarageIdRequest = (action) => {
    const {payload, removePointsOnRequest} = action;
    return api.get(
      `/mobile/Garage/getGarageDamageDeclaration?garageId= ${payload} ${
        removePointsOnRequest ? '&isMarketPlace=true' : ''
      } `
    );
  };
  const damageDeclarationToBeFixedRequest = (payload) => {
    return api.get(
      '/mobile/Garage/DamagedeclarationToBeFixed?garageId=' + payload
    );
  };
  const removeDamagePointRequest = (payload) => {
    return api.get(
      `/mobile/Garage/deleteDamageDeclaration?DamageDeclarationid=${payload.id}&garageId=${payload.garageId}`
    );
  };

  const upLoadPhotosRequest = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/User/ImageUpload', payload?.image, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
  };

  const initiateChatRequest = (payload) => {
    // return api.get('/mobile/Chat/GetAssociateUsersByUserId?userid=' + payload);
    // return api.get('/mobile/Chat/GetProfileImageByEmailId?userid=' + payload);

    return api.get(
      `/mobile/Chat/InitiateChatToken?userid=${payload?.userId || 0}&OSType=${
        IOS ? 1 : 2
      } &param=${payload?.param}`
    );
  };
  const getChatTokenRequest = (payload, token) => {
    // return api.get('/mobile/Chat/GetAssociateUsersByUserId?userid=' + payload);
    // return api.get('/mobile/Chat/GetProfileImageByEmailId?userid=' + payload);
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.get(
      `/mobile/Chat/InitiateChatToken?userid=${payload?.userId || 0}&OSType=${
        IOS ? 1 : 2
      } &param=${payload?.param}`,
      payload?.image,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );
  };
  const getVendealerChatUserRequest = (payload) => {
    return api.get('/mobile/Chat/GetVendealerChatUsers');
  };
  const chatMemberListRequest = (payload) => {
    return api.get('/mobile/Chat/GetAssociateUsersByUserId?userid=' + payload);
  };
  const addFirstMessageBitTrueRequest = (payload) => {
    return payload?.param
      ? api.get(
          '/mobile/Chat/AddFirstMessageBitTrue?instance=' +
            payload?.instance +
            '&message=' +
            payload?.message +
            '&param=' +
            payload?.param
        )
      : api.get(
          '/mobile/Chat/AddFirstMessageBitTrue?instance=' +
            payload?.instance +
            '&message=' +
            payload?.message
        );
  };

  ///chat/PinChat?userId=193
  const pinChatRequest = (payload) => {
    return api.get(
      `/mobile/chat/TogglePinChat?userId= ${payload?.userId} &pinnedBy=${payload?.pinnedBy}`
    );
  };

  const chatSubscribeRequest = (payload) => {
    return api.get(
      '/mobile/chat/ToggleSubscribeChat?userId=' +
        payload?.userId +
        '&isSubscribe=' +
        payload?.isSubscribed
    );
  };
  const getCheckListDataRequest = (payload) => {
    return api.get(
      '/mobile/Garage/getCheckListDataRequest?garageId=' + payload
    );
  };

  const saveCheckListRequest = (payload) => {
    return api.post('mobile/Pipeline/updateDeliveryAdress', payload);
  };

  const getDeliveryAddress = (payload) => {
    return api.get(
      '/mobile/Pipeline/getCheckListValues?orderfunnelid=' +
        payload.orderFunnelId +
        '&deliveryAddressType=' +
        payload.type
    );
  };
  const getValuationMarketInfoRequest = (payload) => {
    return api.post('/mobile/ThirdParty/GetValuationMarketinfo', payload);
  };
  const setPickUpAddressRequest = (payload) => {
    return api.post('/mobile/Pipeline/updateDeliveryAdress', payload);
  };

  const changeCheckListStatusRequest = (payload) => {
    return api.post(
      '/mobile/pipeline/AddUpdatetPipelineDeliveryStatus',
      payload
    );
  };

  const getMemberAddressRequest = (payload) => {
    return api.get('/mobile/User/GetUserAddress/?userId=' + payload);
  };

  const getDeliveryStatusRequest = (payload) => {
    return api.get(
      '/mobile/pipeline/GetDeliveryStatus?PipelineDealStatusId=' +
        payload.pipeLineDealStatusId +
        '&&DeliveryStatusType=' +
        payload.deliveryStatusType
    );
  };
  const getPickDeliveryDetailsRequest = (payload) => {
    return api.get(
      '/mobile/pipeline/getPickDeliveryDetails?pipelineDealStatusId=' +
        payload.pipeLineDealStatusId +
        '&&DeliveryStatusType=' +
        payload.deliveryStatusType
    );
  };
  const getAllModuleRequest = (payload) => {
    return api.get('/mobile/VenddeUniversity/GetAllModulesDetail');
  };
  const getAllClassesByModuleIdRequest = (payload) => {
    return api.get(
      '/mobile/VenddeUniversity/GetAllClassesByModuleId?moduleId=' + payload
    );
  };
  const getAllLessonByClassIdRequest = (payload) => {
    return api.get(
      '/mobile/VenddeUniversity/GetAllLessonsByClassId?classId=' + payload
    );
  };

  const getNextLessonRequest = (payload) => {
    return api.get(
      '/mobile/venddeuniversity/GetNextLesson?lessonId=' + payload
    );
  };
  const getPreviousLessonRequest = (payload) => {
    return api.get(
      '/mobile/venddeuniversity/GetPreviousLessons?lessonId=' + payload
    );
  };
  const getLessonQuizRequest = (payload) => {
    return api.get(
      '/mobile/venddeuniversity/GetQuizByLessonId?lessonId=' + payload
    );
  };

  const setLessonRequest = (payload) => {
    return api.post('/mobile/venddeuniversity/SubmitQuiz', payload);
  };

  const addUpdateUserLessonRequest = (payload) => {
    return api.post('/mobile/venddeuniversity/AddUpdateUserLesson', payload);
  };

  const GetOrderFunnelByGarageAndFunnelTypeRequest = (payload) => {
    return api.get(
      '/mobile/OrderFunnel/GetOrderFunnelByGarageAndFunnelType/?garageId=' +
        payload.garageId +
        '&funnelTypeId=' +
        payload.funnelTypeId
    );
  };

  const getDriverLicense = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }

    return api.get(
      '/mobile/User/GetLicenseByUserId?userId=' + payload.addedById
    );
  };
  const getMarketPlaceDetailByGarageIdRequest = (payload) => {
    return api.get('mobile/Marketplace/MarketplaceDetailByGarageId?' + payload);
  };

  const getProtectionPlansRequest = (payload) => {
    return api.post('/mobile/ProtectionPlan/GetProtectionPlans', payload);
  };
  const setProtectionPlanRequest = (payload) => {
    return api.post(
      '/mobile/ProtectionPlan/UpdateVehicleProtectionPlans',
      payload
    );
  };
  //getProtectionPlanForBOSRequest
  const getProtectionPlanForBOSRequest = (payload) => {
    return api.post('/mobile/ProtectionPlan/GetProtectionPlans', payload);
  };
  const RemoveLicenseImages = (payload) => {
    return api.get('/mobile/User/RemoveLicenseImages?type=' + payload);
  };

  const setDealRequest = (payload) => {
    return api.post('/mobile/Pipeline/UpdateDealPool', payload);
  };
  const getBankDetailsRequest = (payload) => {
    return api.get('/mobile/pipeline/GetBanksDetails');
  };
  const getFundingRequest = (payload) => {
    return api.get('/mobile/Pipeline/getPipelineFundingStatus/?id=' + payload);
  };
  const saveFundingRequest = (payload) => {
    return api.post('/mobile/orderfunnel/SaveFunding', payload);
  };

  const addFlinksCredentialsRequest = (payload) => {
    return api.post('/mobile/ThirdParty/AddFlinksCredentials', payload);
  };

  const getConnectedAccountDetailsRequest = (payload) => {
    return api.get(
      '/mobile/ThirdParty/GetConnectedAccountDetail/?userId=' + payload
    );
  };

  const removeFlinksAccountRequest = (payload) => {
    return api.delete(
      '/mobile/ThirdParty/DeleteFlinkConnectedAccount/?flinkLoginId=' + payload
    );
  };
  const getOnfidoSDKTokenRequest = (payload) => {
    return api.get(
      '/mobile/ThirdParty/GetOnfidoSDKToken/?application_id=' + payload
    );
  };

  const CheckOnfidoResult = (payload) => {
    return api.get(
      '/mobile/ThirdParty/CheckOnfidoResult/?documentType=' + payload
    );
  };

  const getOnfidoStatusRequest = (payload) => {
    return api.get('/mobile/ThirdParty/CheckDocumentStatus?userId=' + payload);
  };

  const listingToggleRequest = (payload) => {
    return api.post('/mobile/pipeline/delistvehicle', payload);
  };

  const getCarFaxRequest = (payload) => {
    return api.post('/mobile/ThirdParty/GetVehicleBadges', payload);
  };

  const getCarFaxReportRequest = (payload) => {
    return api.get('/mobile/ThirdParty/GetVehicleReport?vin=' + payload);
  };

  const updateOwnerShipRequest = (payload) => {
    return api.post('/mobile/Garage/ChangeOwnership', payload);
  };
  const marketCheckValueRange = (payload) => {
    return api.get('/mobile/Garage/MarketCheckValueRange');
  };
  const getVehicleStatisticsRequest = (payload) => {
    return api.get('/mobile/Common/GetVehicleStatistics/?garageId=' + payload);
  };

  const becomeAVenddorRequest = (payload) => {
    return api.post('/mobile/Account/AddAppointment', payload);
  };

  const getGarageItemRequest = (payload) => {
    return api.get('/mobile/Garage/GetGarageItemById?garageId=' + payload);
  };
  const IsUserDuplicateReviews = (payload) => {
    return api.get('/mobile/Review/IsUserDuplicateReviews' + payload);
  };

  const getUserReviewsRequest = (payload) => {
    return api.post('/mobile/Review/GetUserReviews', payload);
  };
  const addEditReviewsRequest = (payload) => {
    return api.post('/mobile/Review/AddEditReview', payload);
  };

  const getQuizTypeStatusRequest = (payload) => {
    return api.get(
      'mobile/PersonalityQuiz/GetQuizTypeAndStatus/?userId=' + payload
    );
  };
  const getMarketPlaceStatisticRequest = (payload) => {
    return api.get('mobile/garage/GetMarketCheckStats/?vin=' + payload);
  };

  const sendNotification = async (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.post('/mobile/Notifications/AddNotificationByType', payload);
  };

  const closeMyAccountRequest = () => {
    return api.get('/mobile/Account/CloseMyAccount');
  };

  const completeRegistrationRequest = (payload) => {
    return api.post('/mobile/account/CompleteRegistration', payload);
  };

  const ResendActivationLinkRequest = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.get('/mobile/Account/ResendActivationLink/?email=' + payload);
  };

  const getSpecialEventsRequest = () => {
    return api.get('/mobile/event/GetEvents');
  };

  const subscribeEventRequest = (payload) => {
    return api.post('/mobile/event/SubscribeEvent', payload);
  };

  const sendEmailRequest = (payload) => {
    return api.post(
      '/mobile/marketplace/ListCarMarketplaceAssociatedActions',
      payload
    );
  };

  const getScoreRequest = (payload) => {
    return api.post('mobile/ThirdParty/ERSapi', payload);
  };

  const getAssociatedUserRequest = (payload) => {
    return api.get(
      'mobile/User/GetAssociatedUser?funnelType=' +
        payload.funnelType +
        '&&garageId=' +
        payload.garageId
    );
  };
  const getUserAttributeRequest = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
      return api.get('/mobile/User/getUserAttribute/?userId=' + payload);
    } else {
      return api.get('/mobile/User/getUserAttribute/?userId=' + payload);
    }
  };

  const getVenddorsDetail = (payload) => {
    return api.get('/mobile/User/GetProfileDetail/?userName=' + payload);
  };
  const getVenddorListingVehicleRequest = (payload) => {
    return api.post('/mobile/Marketplace/GetListedVehicleBy', payload);
  };
  const getVenddorReviewRequest = (payload) => {
    return api.post('/mobile/Review/GetPaginatedReviews', payload);
  };
  const getPrivateProfileInfoRequest = (payload, token) => {
    if (token) {
      let url = !payload?.isFromPipeLine
        ? '&&associateUserId=' + payload.associateUserId
        : '';
      api.setHeader('Authorization', token);
      return api.get(
        '/mobile/User/GetProfileInfo?userId=' + payload?.userId + url
      );
    } else {
      return api.get('/mobile/User/GetProfileInfo?userId=' + payload);
    }
  };
  const getAssociatedMemberRequest = (payload) => {
    return api.get('/mobile/User/GetMemberAssociatedProfile?userId=' + payload);
  };

  const getWebinarEventDetailRequest = () => {
    return api.get(
      '/mobile/Event/GetWebinarEventDetail?timeZoneOffset=' +
        new Date().getTimezoneOffset()
    );
  };

  const registerForWebinarRequest = (payload) => {
    return api.post('/mobile/Event/RegisterForWebinar', payload);
  };
  const BookTestDriveRequest = (payload) => {
    return api.post('/mobile/Garage/TestDriveRequest', payload);
  };

  const triggerTPFunnelEmail = (payload, token) => {
    if (token) {
      api.setHeader('Authorization', token);
    }
    return api.get(
      '/mobile/Notifications/TriggerPurchaseEmail?funnelId=' + payload
    );
  };

  return {
    BookTestDriveRequest,
    getAssociatedMemberRequest,
    getPrivateProfileInfoRequest,
    getVenddorReviewRequest,
    getVenddorListingVehicleRequest,
    getVenddorsDetail,
    getAssociatedUserRequest,
    subscribeEventRequest,
    getUserAttributeRequest,
    getSpecialEventsRequest,
    ResendActivationLinkRequest,
    closeMyAccountRequest,
    getBestMatchVenddorRequest,
    completeRegistrationRequest,
    getMarketPlaceStatisticRequest,
    sendNotification,
    getQuizTypeStatusRequest,
    addEditReviewsRequest,
    getUserReviewsRequest,
    IsUserDuplicateReviews,
    becomeAVenddorRequest,
    getVehicleStatisticsRequest,
    upLoadPhotosRequest,
    marketCheckValueRange,
    getCarFaxReportRequest,
    updateOwnerShipRequest,
    getCarFaxRequest,
    saveFundingRequest,
    RemoveLicenseImages,
    getBankDetailsRequest,
    getMuversDetailByIdRequest,
    getMarketPlaceDetailByGarageIdRequest,
    addUpdateUserLessonRequest,
    getProtectionPlansRequest,
    getDriverLicense,
    setLessonRequest,
    approveTransactionRequest,
    getLessonQuizRequest,
    getPreviousLessonRequest,
    getListedVehicleRequest,
    getNextLessonRequest,
    getAllLessonByClassIdRequest,
    getAllClassesByModuleIdRequest,
    getAllModuleRequest,
    getMemberAddressRequest,
    setPickUpAddressRequest,
    getPreQualificationRequest,
    getFundingRequest,
    getDeliveryStatusRequest,
    setQuizForSellRequest,
    changeCheckListStatusRequest,
    getDeliveryAddress,
    getCheckListDataRequest,
    saveCheckListRequest,
    getDamageDeclarationByGarageIdRequest,
    removeDamagePointRequest,
    saveDamageDeclarationRequest,
    saveFixedDamageRequest,
    getDamageListRequest,
    getQuizForSellRequest,
    confirmUserPasswordRequest,
    orderRequiredDetailRequest,
    getMuverConnectedMemberRequest,
    getIntrestedMemberRequest,
    removeConnectedVenderRequest,
    onFavoriteVehicle,
    deleteFcmTokenOnLogoutRequest,
    addUpdateFcmTokenRequest,
    onLicenseScan,
    simpleGarageImageUpload,
    simpleImageUpload,
    signAgreementRequest,
    updateValuationRequest,
    loginRequest,
    getGarageDisclousureRequest,
    registerRequest,
    forgotRequest,
    fetchListRequest,
    sendEmailRequest,
    addVehicleRequest,
    setAuthToken,
    AddUpdatePipelineDealStatus,
    uploadGarageImages,
    getAllPhotos,
    getMarketPlaceListing,
    getMarketPlaceMuvers,
    getMarketPlaceListingSearch,
    getMuverDetailsById,
    getGarageItemByVin,
    garageVehicleListForFunnelRequest,
    // getPersonalDetail,
    getValuationRequest,
    deActivateAccountRequest,
    //  addPersonalDetails,
    updatePipeLineDealStatusByGarageRequest,
    getuserDetail,
    adduserDetails,
    addPersonaAddress,
    addupdatenotifications,
    removeuserinfo,
    removevehiclefromgarage,
    getsocialaccounts,
    removeallphotosfromgarage,
    changepassword,
    removesignature,
    uploadsignature,
    getLetsRollMuver,
    uploadImage,
    getConfigurableValues,
    addAlerts,
    getVehicleMetaData,
    addVehicleStep,
    fetchCarDetailRequest,
    addGarageItemRequest,
    addPreQualification,
    getMemberSpecificAlertsByMuver,
    findMuversRequest,
    addGarageDisclousureRequest,
    saveOrderFunnel,
    getDocumentByGarageId,
    connectMuverRequest,
    verifyTwoFactorRequest,
    getGarageItemById,
    addGarageValuationRequest,
    searchMembersFromMuverAlerts,
    getEquiFaxQuestionRequest,
    deleteAlertRequest,
    pipeLineRequest,
    getFavouriteRequest,
    getPickDeliveryDetailsRequest,
    pipeLineDetailsRequest,
    vehicleHistoryRequest,
    updatePipelineDeal,
    updateDealStatus,
    updateDealStatusRequest,
    getFavouriteGaragesRequest,
    getMuverReviewByMember,
    getReviewGivenToMuver,
    addReviewToMuverRequest,
    soldPurchaseListRequest,
    getReviewOfMuverById,
    getMembersToWhomeAlertsAssigned,
    getOneReviewOfMuverById,
    getNotificationCountRequest,
    getNotificationListRequest,
    readSingleNotificationRequest,
    readAllNotificationCountRequest,
    searchMuverRequest,
    twoFAEnableRequest,
    initiateChatRequest,
    chatMemberListRequest,
    getValuationMarketInfoRequest,
    addFirstMessageBitTrueRequest,
    GetOrderFunnelByGarageAndFunnelTypeRequest,
    pinChatRequest,
    sendTwoWayRequest,
    chatSubscribeRequest,
    setProtectionPlanRequest,
    getVendealerChatUserRequest,
    setDealRequest,
    cancelOrderFunnelRequest,
    addFlinksCredentialsRequest,
    getConnectedAccountDetailsRequest,
    removeFlinksAccountRequest,
    getOnfidoSDKTokenRequest,
    CheckOnfidoResult,
    getOnfidoStatusRequest,
    getProtectionPlanForBOSRequest,
    damageDeclarationToBeFixedRequest,
    listingToggleRequest,
    getPDFRequest,
    returnTransactionRequest,
    getOrderFunnelDetailByIdRequest,
    getGarageItemRequest,
    saveEquiFaxAnswersRequest,
    savePreQualificationRequest,
    getAllVendealersRequest,
    getScoreRequest,
    getChatTokenRequest,
    getWebinarEventDetailRequest,
    registerForWebinarRequest,
    triggerTPFunnelEmail,
  };
};
export default {
  create,
};
