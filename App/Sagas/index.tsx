import {all, takeLatest} from 'redux-saga/effects';
/* ------------- Types ------------- */
import {AuthTypes} from '../Redux/AuthRedux';
import {CategoryTypes} from '../Redux/CategoryRedux';
import {ChatTypes} from '../Redux/ChatRedux';
import {FunnelTypes} from '../Redux/FunnelRedux';
import {QuizType} from '../Redux/LifeStyleQuizRedux';
import {MuverReview} from '../Redux/MuverRedux';
import {NotificationTypes} from '../Redux/NotificationRedux';
import {PipeLineTypes} from '../Redux/PipeLineRedux';
import {ProtectionPlanTypes} from '../Redux/ProtectionPlanRedux';
import {UserTypes} from '../Redux/UserRedux';
import {VehicleTypes} from '../Redux/VehicleRedux';
import {EquiFaxType} from '../Redux/EquiFaxRedux';

import {VenddeUniversity} from '../Redux/VenddeUniversity';
import API from '../Services/Api';
/* ------------- Sagas ------------- */
import * as auth from './AuthSaga';
import * as category from './CategorySaga';
import * as chat from './ChatSaga';
import * as funnel from './FunnelSaga';
import * as Quiz from './LifeStyleQuizSaga';
import * as muverReviews from './MuverSaga';
import * as notification from './NotificationSaga';
import * as pipeLine from './PipeLineSaga';
import * as PlanSaga from './ProtectionPlansSage';
import * as user from './UserSaga';
import * as equiFax from './EquiFaxSaga';

import * as vehicle from './VehicleSaga';
import * as VenddeUni from './VenddeUniSaga';

/* ------------- API ------------- */

// The API we use is only used from Sagas, so we create it here and pass along
// to the sagas which need it.
const api = API.create();

/* ------------- Connect Types To Sagas ------------- */

export default function* root() {
  yield all([
    takeLatest(AuthTypes.LOGIN_REQUEST, auth.loginRequest, api),
    takeLatest(AuthTypes.REGISTER_REQUEST, auth.registerRequest, api),
    takeLatest(AuthTypes.FORGOT_REQUEST, auth.forgotRequest, api),
    takeLatest(AuthTypes.SET_TOKEN_REQUEST, auth.setTokenRequest, api),

    takeLatest(
      CategoryTypes.FETCH_CATEGORY_LIST_REQUEST,
      category.fetchListRequest,
      api
    ),
    takeLatest(
      CategoryTypes.SOLD_PURCHASE_LIST_REQUEST,
      category.soldPurchaseListRequest,
      api
    ),
    takeLatest(
      CategoryTypes.APPROVE_TRANSACTION_REQUEST,
      category.approveTransactionRequest,
      api
    ),
    takeLatest(
      CategoryTypes.GARAGE_VEHICLES_LIST_REQUEST,
      category.garageVehiclesListRequest,
      api
    ),
    takeLatest(
      CategoryTypes.GARAGE_VEHICLE_LIST_FOR_FUNNEL_REQUEST,
      category.garageVehicleListForFunnelRequest,
      api
    ),
    takeLatest(
      CategoryTypes.FAVOURITE_VEHICLES_LIST_REQUEST,
      category.favouriteVehiclesListRequest,
      api
    ),
    takeLatest(
      CategoryTypes.LISTED_VEHICLES_LIST_REQUEST,
      category.listedVehiclesListRequest,
      api
    ),
    takeLatest(
      CategoryTypes.RETURN_TRANSACTION_REQUEST,
      category.returnTransactionRequest,
      api
    ),
    takeLatest(
      CategoryTypes.FETCH_CAR_DETAIL_REQUEST,
      category.fetchCarDetailRequest,
      api
    ),

    takeLatest(
      CategoryTypes.FETCH_GARAGE_CAR_DETAIL_REQUEST,
      category.fetchGarageCarDetailRequest,
      api
    ),
    takeLatest(
      CategoryTypes.FETCH_FAVOURITE_CAR_DETAIL_REQUEST,
      category.fetchFavouriteCarDetailRequest,
      api
    ),
    takeLatest(
      CategoryTypes.FETCH_LISTING_CAR_DETAIL_REQUEST,
      category.fetchListingCarDetailRequest,
      api
    ),
    takeLatest(
      VehicleTypes.ADD_VEHICLE_REQUEST,
      vehicle.addVehicleRequest,
      api
    ),

    takeLatest(
      VehicleTypes.UPLOAD_GARAGE_IMAGES_REQUEST,
      vehicle.uploadGarageImagesRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_ORDER_FUNNEL_DETAIL_BY_ID_REQUEST,
      vehicle.getOrderFunnelDetailByIdRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_ALL_PHOTOS_REQUEST,
      vehicle.getAllPhotosRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_MARKET_PLACE_LISTING_REQUEST,
      vehicle.getMarketPlaceListing,
      api
    ),

    takeLatest(
      VehicleTypes.GET_MARKET_PLACE_LISTING_SEARCH_REQUEST,
      vehicle.getMarketPlaceListingSearch,
      api
    ),

    takeLatest(
      VehicleTypes.GET_DAMAGE_LIST_REQUEST,
      vehicle.getDamageListRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_MARKET_PLACE_MUVERS_REQUEST,
      vehicle.getMarketPlaceMuvers,
      api
    ),

    takeLatest(
      VehicleTypes.GET_MUVERS_DETAILS_BY_ID_REQUEST,
      vehicle.getMuversDetailsById,
      api
    ),

    takeLatest(
      VehicleTypes.GET_GARAGE_ITEM_BY_VIN_REQUEST,
      vehicle.getGarageItemByVin,
      api
    ),

    takeLatest(
      UserTypes.GET_MUVER_CONNECTED_MEMBER_REQUEST,
      user.getMuverConnectedMemberRequest,
      api
    ),
    takeLatest(
      UserTypes.DE_ACTIVATE_ACCOUNT_REQUEST,
      user.deActivateAccountRequest,
      api
    ),
    takeLatest(
      UserTypes.VERIFY_TWO_FACTOR_REQUEST,
      user.verifyTwoFactorRequest,
      api
    ),
    //sendTwoWayRequest
    takeLatest(UserTypes.SEND_TWO_WAY_REQUEST, user.sendTwoWayRequest, api),
    takeLatest(UserTypes.USERDETAIL_REQUEST, user.getuserdetailRequest, api),

    takeLatest(
      UserTypes.GET_INTRESTED_MEMBER_REQUEST,
      user.getIntrestedMemberRequest,
      api
    ),

    takeLatest(UserTypes.TWO_FA_ENABLE_REQUEST, user.twoFAEnableRequest, api),
    takeLatest(
      UserTypes.ADDUSERDETAIL_REQUEST,
      user.uploaduserdetailRequest,
      api
    ),
    takeLatest(
      UserTypes.ADDUSERADDRESS_REQUEST,
      user.addupdateuseraddress,
      api
    ),
    takeLatest(
      UserTypes.ADDUPDATENOTIFICATIONS_REQUEST,
      user.addupdateNotifications,
      api
    ),
    takeLatest(
      UserTypes.REMOVEVEHICLEFROMGARAGE_REQUEST,
      user.removevehiclefromgarage,
      api
    ),

    /////
    takeLatest(
      UserTypes.REMOVEALLPHOTOSFROMGARAGE_REQUEST,
      user.removeallphotosfromgarage,
      api
    ),

    takeLatest(UserTypes.FIND_MUVERS_REQUEST, user.findMuversRequest, api),

    takeLatest(UserTypes.CONNECT_MUVER_REQUEST, user.connectMuverRequest, api),

    takeLatest(UserTypes.REMOVEUSERINFO_REQUEST, user.removeuserinfo, api),
    takeLatest(
      UserTypes.GETCONNECTEDSOCIALACCOUNTS_REQUEST,
      user.getconnectedsocialaccounts,
      api
    ),
    takeLatest(UserTypes.CHANGEUSERPASSWORD_REQUEST, user.changepassword, api),
    takeLatest(
      UserTypes.UPLOADUSERSIGNATURE_REQUEST,

      user.uploadusersignature,
      api
    ),
    takeLatest(
      UserTypes.REMOVE_USER_SIGNATURE_REQUEST,
      user.removesignature,
      api
    ),
    takeLatest(
      UserTypes.GET_MEMBER_SPECIFIC_ALERTS_BY_MUVER_REQUEST,
      user.getMemberSpecificAlertsByMuver,
      api
    ),
    takeLatest(
      UserTypes.ADD_PRE_QUALIFICATION_REQUEST,
      user.addPreQualification,
      api
    ),

    takeLatest(
      UserTypes.ADD_PRE_QUALIFICATION_REQUEST,
      user.addPreQualification,
      api
    ),

    takeLatest(
      VehicleTypes.GET_CONFIGURABLE_VALUES_REQUEST,
      vehicle.getConfigurableValues,
      api
    ),

    takeLatest(UserTypes.UPLOAD_PROFILE_PICTURE_REQUEST, user.uploadImage, api),

    takeLatest(UserTypes.UPLOAD_IMAGE_REQUEST, user.uploadImage, api),

    takeLatest(UserTypes.ADD_ALERTS_REQUEST, user.addAlerts, api),

    takeLatest(
      NotificationTypes.GET_NOTIFICATION_COUNT_REQUEST,
      notification.getNotificationCountRequest,
      api
    ),

    takeLatest(
      NotificationTypes.GET_NOTIFICATION_LIST_REQUEST,
      notification.getNotificationListRequest,
      api
    ),

    takeLatest(
      NotificationTypes.READ_SINGLE_NOTIFICATION_REQUEST,
      notification.readSingleNotificationRequest,
      api
    ),

    takeLatest(
      NotificationTypes.READ_ALL_NOTIFICATION_COUNT_REQUEST,
      notification.readAllNotificationCountRequest,
      api
    ),

    takeLatest(
      NotificationTypes.ADD_UPDATE_FCM_TOKEN_REQUEST,
      notification.addUpdateFcmTokenRequest,
      api
    ),
    takeLatest(
      NotificationTypes.DELETE_FCM_TOKEN_ON_LOGOUT_REQUEST,
      notification.deleteFcmTokenOnLogoutRequest,
      api
    ),

    takeLatest(
      VehicleTypes.ADD_VEHICLE_STEP_REQUEST,
      vehicle.addVehicleStep,
      api
    ),

    takeLatest(
      VehicleTypes.UPLOAD_DOCUMENTS_REQUEST,
      vehicle.uploadDocuments,
      api
    ),
    takeLatest(
      VehicleTypes.DAMAGE_DECLARATION_TO_BE_FIXED_REQUEST,
      vehicle.damageDeclarationToBeFixedRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_VEHICLE_META_DATA_REQUEST,
      vehicle.getVehicleMetaData,
      api
    ),
    takeLatest(
      VehicleTypes.ADD_GARAGE_ITEM_REQUEST,
      vehicle.addGarageItemRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_VALUATION_REQUEST,
      vehicle.getValuationRequest,
      api
    ),
    takeLatest(
      VehicleTypes.ADD_GARAGE_DISCLOUSURE_REQUEST,
      vehicle.addGarageDisclousureRequest,
      api
    ),

    takeLatest(
      VehicleTypes.ADD_GARAGE_VALUATION_REQUEST,
      vehicle.addGarageValuationRequest,
      api
    ),

    takeLatest(
      FunnelTypes.SAVE_ORDER_FUNNEL_REQUEST,
      funnel.saveorderFunnelRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.PIPE_LINE_OVER_VIEW_REQUEST,
      pipeLine.pipeLineRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.PIPE_LINE_OVER_VIEW_DETAILS_REQUEST,
      pipeLine.pipeLineOverViewDetailsRequest,
      api
    ),

    takeLatest(
      PipeLineTypes.PIPE_LINE_MEMBER_OVERVIEW_REQUEST,
      pipeLine.pipeLineMemberOverviewRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.PIPE_LINE_VENDEE_OVERVIEW_REQUEST,
      pipeLine.pipeLineVendeeOverviewRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.PIPE_LINE_VENDOR_OVERVIEW_REQUEST,
      pipeLine.pipeLineVendorOverviewRequest,
      api
    ),

    takeLatest(PipeLineTypes.SET_DEAL_REQUEST, pipeLine.setDealRequest, api),
    takeLatest(
      PipeLineTypes.PIPE_LINE_DETAIL_IN_PROCESS_REQUEST,
      pipeLine.pipeLineDetailInProcessRequest,
      api
    ),
    takeLatest(FunnelTypes.ADD_FUNNEL_REQUEST, funnel.addFunnelRequest, api),

    takeLatest(
      FunnelTypes.GET_DOCUMENT_BY_GARAGE_ID_REQUEST,
      funnel.getDocumentByGarageId,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_ALL_DOCUMENTS_REQUEST,
      pipeLine.getAllDocumentsRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_PICK_DELIVERY_DETAILS_REQUEST,
      pipeLine.getPickDeliveryDetailsRequest,
      api
    ),
    takeLatest(
      FunnelTypes.SIGN_AGREEMENT_REQUEST,
      funnel.signAgreementRequest,
      api
    ),
    takeLatest(
      FunnelTypes.GET_GARAGE_ITEM_BY_ID_REQUEST,
      funnel.getGarageItemByGarageId,
      api
    ),
    takeLatest(
      FunnelTypes.CANCEL_ORDER_FUNNEL_REQUEST,
      funnel.cancelOrderFunnelRequest,
      api
    ),
    takeLatest(FunnelTypes.GET_PDF_REQUEST, funnel.getPDFRequest, api),
    takeLatest(
      FunnelTypes.RE_SUBMIT_AGREEMENT_REQUEST,
      funnel.reSubmitAgreementRequest,
      api
    ),

    takeLatest(
      VehicleTypes.LETS_ROLL_MUVER_REQUEST,
      vehicle.letsRollMuverRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_GARAGE_DISCLOUSURE_REQUEST,
      vehicle.getGarageDisclousureRequest,
      api
    ),
    takeLatest(UserTypes.DELETE_ALERT_REQUEST, user.deleteAlertRequest, api),
    takeLatest(
      EquiFaxType.GET_EQUI_FAX_QUESTION_REQUEST,
      equiFax.getEquiFaxQuestionRequest,
      api
    ),
    takeLatest(
      VehicleTypes.VEHICLE_HISTORY_REQUEST,
      vehicle.vehicleHistoryRequest,
      api
    ),
    takeLatest(
      VehicleTypes.ADD_GARAGE_PAYMENT_REQUEST,
      vehicle.addGaragePaymentRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_MUVERS_DETAIL_BY_ID_REQUEST,
      vehicle.getMuversDetailByIdRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.UPDATE_PIPE_LINE_REQUEST,
      pipeLine.updatePipeLineRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.UPDATE_DEAL_STATUS_REQUEST,
      pipeLine.updateDealStatusRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.UPDATE_OWNER_SHIP_REQUEST,
      pipeLine.updateOwnerShipRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_FAVOURITE_GARAGES_REQUEST,
      pipeLine.getFavouriteGaragesRequest,
      api
    ),

    takeLatest(
      MuverReview.GET_ALL_VENDEALERS_REQUEST,
      muverReviews.getAllVendealersRequest,
      api
    ),

    takeLatest(
      MuverReview.GET_MUVER_REVIEW_BY_MEMBER_REQUEST,
      muverReviews.getMuverReviewByMemberRequest,
      api
    ),

    takeLatest(
      MuverReview.GET_REVIEWS_GIVEN_TO_MUVER_REQUEST,
      muverReviews.getReviewsGivenToMuverRequest,
      api
    ),
    takeLatest(
      MuverReview.ADD_REVIEW_TO_MUVER_REQUEST,
      muverReviews.addReviewToMuverRequest,
      api
    ),

    takeLatest(
      MuverReview.GET_REVIEW_OF_MUVER_BY_ID_REQUEST,
      muverReviews.getReviewOfMuverByIdRequest,
      api
    ),
    takeLatest(
      MuverReview.GET_ONE_REVIEW_BY_MUVER_ID_REQUEST,
      muverReviews.getOneReviewByMuverIdRequest,
      api
    ),

    takeLatest(
      MuverReview.IS_USER_DUPLICATE_REVIEWS_REQUEST,
      muverReviews.IsUserDuplicateReviewsRequest,
      api
    ),
    takeLatest(
      MuverReview.GET_USER_REVIEWS_REQUEST,
      muverReviews.getUserReviewsRequest,
      api
    ),
    takeLatest(
      MuverReview.ADD_EDIT_REVIEWS_REQUEST,
      muverReviews.addEditReviewsRequest,
      api
    ),
    takeLatest(
      MuverReview.IS_EDIT_REVIEWS_REQUEST,
      muverReviews.isEditReviewsRequest,
      api
    ),
    takeLatest(
      MuverReview.RECEIVED_REVIEWS_REQUEST,
      muverReviews.receivedReviewsRequest,
      api
    ),

    takeLatest(
      MuverReview.RECENT_REVIEWS_REQUEST,
      muverReviews.recentReviewsRequest,
      api
    ),
    takeLatest(
      UserTypes.GET_MEMBERS_TO_WHOME_ALERTS_ASSIGNED_REQUEST,
      user.getMembersToWhomeAlertsAssigned,
      api
    ),
    takeLatest(
      EquiFaxType.SAVE_EQUI_FAX_ANSWERS_REQUEST,
      equiFax.saveEquiFaxAnswersRequest,
      api
    ),
    takeLatest(
      UserTypes.GET_MEMBERS_OF_CONNECTED_MUVER_REQUEST,
      user.getmembersofmuverRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_SPECIAL_EVENTS_REQUEST,
      user.getSpecialEventsRequest,
      api
    ),

    takeLatest(
      UserTypes.SUBSCRIBE_EVENT_REQUEST,
      user.subscribeEventRequest,
      api
    ),

    takeLatest(
      MuverReview.SEARCH_MUVER_REQUEST,
      muverReviews.searchMuverRequest,
      api
    ),

    takeLatest(
      MuverReview.GET_BEST_MATCH_VENDDOR_REQUEST,
      muverReviews.getBestMatchVenddorRequest,
      api
    ),

    takeLatest(
      UserTypes.REMOVE_CONNECTED_VENDER_REQUEST,
      user.removeConnectedVenderRequest,
      api
    ),
    takeLatest(
      UserTypes.CONFIRM_USER_PASSWORD_REQUEST,
      user.confirmUserPasswordRequest,
      api
    ),
    takeLatest(
      EquiFaxType.SAVE_PRE_QUALIFICATION_REQUEST,
      equiFax.savePreQualificationRequest,
      api
    ),
    takeLatest(
      EquiFaxType.GET_PRE_QUALIFICATION_REQUEST,
      equiFax.getPreQualificationRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.ADD_UPDATE_PIPELINE_DEAL_STATUS_REQUEST,
      pipeLine.addUpdatePipelineDealStatusRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_LISTED_VEHICLE_REQUEST,
      pipeLine.getListedVehicleRequest,
      api
    ),

    ////
    takeLatest(
      PipeLineTypes.GET_DELIVERY_ADDRESS_REQUEST,
      pipeLine.getDeliveryAddressRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_VALUATION_MARKET_INFO_REQUEST,
      pipeLine.getValuationMarketInfoRequest,
      api
    ),
    takeLatest(
      FunnelTypes.ORDER_REQUIRED_DETAIL_REQUEST,
      funnel.orderRequiredDetailRequest,
      api
    ),
    takeLatest(
      QuizType.QUIZ_LOOKING_FOR_SELL_REQUEST,
      Quiz.QuizLookingForSellRequest,
      api
    ),
    takeLatest(
      QuizType.SET_QUIZ_FOR_SELL_REQUEST,
      Quiz.setQuizForSellRequest,
      api
    ),
    takeLatest(
      QuizType.GET_QUIZ_TYPE_STATUS_REQUEST,
      Quiz.getQuizTypeStatusRequest,
      api
    ),

    takeLatest(
      VehicleTypes.SAVE_DAMAGE_DECLARATION_REQUEST,
      vehicle.saveDamageDeclarationRequest,
      api
    ),

    takeLatest(
      VehicleTypes.SAVE_FIXED_DAMAGE_REQUEST,
      vehicle.saveFixedDamageRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_DAMAGE_DECLARATION_BY_GARAGE_ID_REQUEST,
      vehicle.getDamageDeclarationByGarageIdRequest,
      api
    ),

    takeLatest(
      VehicleTypes.REMOVE_DAMAGE_POINT_REQUEST,
      vehicle.removeDamagePointRequest,
      api
    ),

    takeLatest(
      VehicleTypes.GET_CHECK_LIST_DATA_REQUEST,
      vehicle.getCheckListDataRequest,
      api
    ),

    takeLatest(
      VehicleTypes.SAVE_CHECK_LIST_REQUEST,
      vehicle.saveCheckListRequest,
      api
    ),

    takeLatest(
      VehicleTypes.CHANGE_CHECK_LIST_STATUS_REQUEST,
      vehicle.changeCheckListStatusRequest,
      api
    ),

    takeLatest(
      PipeLineTypes.SET_PICK_UP_ADDRESS_REQUEST,
      pipeLine.setPickUpAddressRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_MEMBER_ADDRESS_REQUEST,
      pipeLine.getMemberAddressRequest,
      api
    ),

    takeLatest(
      PipeLineTypes.GET_DELIVERY_STATUS_REQUEST,
      pipeLine.getDeliveryStatusRequest,
      api
    ),
    takeLatest(ChatTypes.INITIATE_CHAT_REQUEST, chat.initiateChatRequest, api),
    takeLatest(
      ChatTypes.CHAT_MEMBER_LIST_REQUEST,
      chat.chatMemberListRequest,
      api
    ),
    takeLatest(
      ChatTypes.GET_VENDEALER_CHAT_USER_REQUEST,
      chat.getVendealerChatUserRequest,
      api
    ),
    takeLatest(
      ChatTypes.CHAT_SUBSCRIBE_REQUEST,
      chat.chatSubscribeRequested,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_ALL_MODULE_REQUEST,
      VenddeUni.getAllModuleRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_ALL_CLASSES_BY_MODULE_ID_REQUEST,
      VenddeUni.getAllClassesByModuleIdRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_ALL_LESSON_BY_CLASS_ID_REQUEST,
      VenddeUni.getAllLessonByClassIdRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_NEXT_LESSON_REQUEST,
      VenddeUni.getNextLessonRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_PREVIOUS_LESSON_REQUEST,
      VenddeUni.getPreviousLessonRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.GET_LESSON_QUIZ_REQUEST,
      VenddeUni.getLessonQuizRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.SET_LESSON_QUIZ_REQUEST,
      VenddeUni.setLessonQuizRequest,
      api
    ),
    takeLatest(
      ChatTypes.ADD_FIRST_MESSAGE_BIT_TRUE_REQUEST,
      chat.addFirstMessageBitTrueRequest,
      api
    ),
    takeLatest(
      VenddeUniversity.ADD_UPDATE_USER_LESSON_REQUEST,
      VenddeUni.addUpdateUserLessonRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_ORDER_FUNNEL_BY_GARAGE_AND_FUNNEL_TYPE_REQUEST,
      vehicle.GetOrderFunnelByGarageAndFunnelTypeRequest,
      api
    ),
    //
    takeLatest(ChatTypes.PIN_CHAT_REQUEST, chat.pinChatRequest, api),

    takeLatest(
      VehicleTypes.GET_MARKET_PLACE_DETAIL_BY_GARAGE_ID_REQUEST,
      vehicle.getMarketPlaceDetailByGarageIdRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_MARKET_PLACE_STATISTIC_REQUEST,
      vehicle.getMarketPlaceStatisticRequest,
      api
    ),

    takeLatest(
      ProtectionPlanTypes.GET_PROTECTION_PLANS_REQUEST,
      PlanSaga.getProtectionPlansRequest,
      api
    ),
    takeLatest(
      ProtectionPlanTypes.GET_PROTECTION_PLAN_FOR_BOS_REQUEST,
      PlanSaga.getProtectionPlanForBOSRequest,
      api
    ),

    takeLatest(
      ProtectionPlanTypes.SET_PROTECTION_PLAN_REQUEST,
      PlanSaga.setProtectionPlanRequest,
      api
    ),
    takeLatest(
      UserTypes.REMOVE_LICENSE_IMAGES_REQUEST,
      user.removeLicenseImagesRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.GET_BANK_DETAILS_REQUEST,
      pipeLine.getBankDetailsRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.SAVE_FUNDING_REQUEST,
      pipeLine.saveFundingRequest,
      api
    ),

    takeLatest(
      PipeLineTypes.GET_FUNDING_REQUEST,
      pipeLine.getFundingRequest,
      api
    ),

    takeLatest(
      UserTypes.ADD_FLINKS_CREDENTIALS_REQUEST,
      user.addFlinksCredentialsRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_CONNECTED_ACCOUNT_DETAILS_REQUEST,
      user.getConnectedAccountDetailsRequest,
      api
    ),

    takeLatest(
      UserTypes.REMOVE_FLINKS_ACCOUNT_REQUEST,
      user.removeFlinksAccountRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_ONFIDO_SDK_TOKEN_REQUEST,
      user.getOnfidoSDKTokenRequest,
      api
    ),

    takeLatest(
      UserTypes.CHECK_ONFIDO_RESULT_REQUEST,
      user.checkOnfidoResultRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_ASSOCIATED_USER_REQUEST,
      user.getAssociatedUserRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_ONFIDO_STATUS_REQUEST,
      user.getOnfidoStatusRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.LISTING_TOGGLE_REQUEST,
      pipeLine.listingToggleRequest,
      api
    ),

    takeLatest(
      CategoryTypes.GET_ITEM_BY_GARAGE_ID_REQUEST,
      category.getItemByGarageIdRequest,
      api
    ),
    takeLatest(
      VehicleTypes.GET_CAR_FAX_REPORT_REQUEST,
      vehicle.getCarFaxReportRequest,
      api
    ),
    takeLatest(VehicleTypes.GET_CAR_FAX_REQUEST, vehicle.getCarFaxRequest, api),

    takeLatest(
      VehicleTypes.MARKET_CHECK_VALUE_RANGE_REQUEST,
      vehicle.marketCheckValueRangeRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.UPDATE_PIPE_LINE_DEAL_STATUS_BY_GARAGE_REQUEST,
      pipeLine.updatePipeLineDealStatusByGarageRequest,
      api
    ),

    takeLatest(
      MuverReview.UP_LOAD_PHOTOS_REQUEST,
      muverReviews.upLoadPhotosRequest,
      api
    ),

    takeLatest(
      PipeLineTypes.GET_VEHICLE_STATISTICS_REQUEST,
      pipeLine.getVehicleStatisticsRequest,
      api
    ),
    takeLatest(
      PipeLineTypes.SEND_EMAIL_REQUEST,
      pipeLine.sendEmailRequest,
      api
    ),
    takeLatest(
      UserTypes.BECOME_A_VENDDOR_REQUEST,
      user.becomeAVenddorRequest,
      api
    ),
    takeLatest(EquiFaxType.GET_SCORE_REQUEST, equiFax.getScoreRequest, api),
    takeLatest(
      VehicleTypes.GET_GARAGE_ITEM_REQUEST,
      vehicle.getGarageItemRequest,
      api
    ),

    takeLatest(
      UserTypes.CLOSE_MY_ACCOUNT_REQUEST,
      user.closeMyAccountRequest,
      api
    ),
    takeLatest(
      UserTypes.GET_USER_ATTRIBUTE_REQUEST,
      user.getUserAttributeRequest,
      api
    ),
    takeLatest(
      AuthTypes.COMPLETE_REGISTRATION_REQUEST,
      auth.completeRegistrationRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_VENDDORS_DETAIL_REQUEST,
      user.getVenddorsDetailRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_VENDDOR_LISTING_VEHICLE_REQUEST,
      user.getVenddorListingVehicleRequest,
      api
    ),
    takeLatest(
      MuverReview.GET_VENDDOR_REVIEW_REQUEST,
      muverReviews.getVenddorReviewRequest,
      api
    ),
    takeLatest(
      UserTypes.GET_PRIVATE_PROFILE_INFO_REQUEST,
      user.getPrivateProfileInfoRequest,
      api
    ),
    takeLatest(
      UserTypes.GET_ASSOCIATED_MEMBER_REQUEST,
      user.getAssociatedMemberRequest,
      api
    ),

    takeLatest(
      UserTypes.GET_WEBINAR_EVENT_DETAIL_REQUEST,
      user.getWebinarEventDetailRequest,
      api
    ),
    takeLatest(
      UserTypes.REGISTER_FOR_WEBINAR_REQUEST,
      user.registerForWebinarRequest,
      api
    ),
    takeLatest(
      VehicleTypes.BOOK_TEST_DRIVE_REQUEST,
      vehicle.BookTestDriveRequest,
      api
    ),
  ]);
}
