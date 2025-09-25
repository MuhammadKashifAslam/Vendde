import React, {useEffect, useRef, useState} from 'react';
import {Share} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  CancelOrderRequest,
  CarfaxReportModal,
  ConfirmationSheet,
  Modal,
} from '../../Components';
import {Flow_Type, FunnelTypes, navigation} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {confirmationSheetTypes} from '../../Constants/Enumerations';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {onFavoriteVehicle} from '../../Sagas/VehicleSaga';
import {Colors} from '../../Themes';
import {shareVehicle} from '../../Utilities';

import FavouriteGrageContext from './FavouriteGarageContext';

const FavouriteGarageState = (props) => {
  const dispatch = useDispatch();

  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const cancelOrderResponse = useSelector(
    (state: IState) => state?.funnel?.cancelOrderFunnel
  );
  const userId = useSelector((state: IState) => state?.user?.user.userId);
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);

  const refRBSheett = useRef<RBSheet>();
  const refRBSheet = useRef<RBSheet>();
  const [selectedType, setselectedType] = useState('');
  const unFavoriteSheetRef = useRef(false);
  const cancelSheetRef = useRef(false);
  const selectedItem = useRef(null);
  const [loading, setloading] = useState(false);
  const [reportModal, setReportModal] = useState(false);
  const [showCancelOrderSheet, setshowCancelOrderSheet] = useState(false);
  const [index, setindex] = useState(0);
  const [modalVisible, setmodalVisible] = useState(false);

  const onPressGetStarted = (item: any) => {
    dispatch(FunnelActions.setTradeStep('trade-In'));
    dispatch(FunnelActions.setMyVehicleForTrade(null));
    dispatch(FunnelActions.setVehicleForTrade(item));
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: ROUTE.TRADEPURCHASE,
    });
  };
  const checkInspectionReport = (item: any) => {
    dispatch(VehicleActions.addVehicleFromRequest(''));
    dispatch(VehicleActions.addVehicleField(item, true));
    navigation.navigate(ROUTE.VehicleModal, {
      screen: ROUTE.AddVehicleStep5DamageDeclaration,
      params: {
        readOnly: true,
        garageId: item?.garageId,
        flowType: Flow_Type.imperfections,
      },
    });
  };

  const onPressSavedTradeStep = (item: any) => {
    let getGarageData = {
      garageId:
        item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.tradeInGarageId
            ? item?.orderFunnel?.tradeInGarageId
            : item?.orderFunnel.garageId
          : item?.orderFunnel?.garageId
          ? item?.orderFunnel.garageId
          : 0,

      Status: 'myVehicleForTrade',
    };
    let DATA = {
      garageId:
        item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.tradeInGarageId
            ? item?.orderFunnel?.tradeInGarageId
            : item?.orderFunnel?.garageId
          : item?.orderFunnel?.garageId
          ? item?.orderFunnel.garageId
          : 0,
      addedById:
        item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.tradeInGarageId
            ? userId
            : userId
          : item?.orderFunnel?.garageId
          ? userId
          : 0,
    };
    (item?.orderFunnel?.stepNumber === 4 ||
      item?.orderFunnel?.stepNumber === 3) &&
      dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA));
    item?.orderFunnel?.stepNumber === 2
      ? dispatch(FunnelActions.setTradeStep('shop'))
      : item?.orderFunnel?.stepNumber === 3
      ? dispatch(FunnelActions.setTradeStep('Pick your payment & protection'))
      : item?.orderFunnel?.stepNumber === 4
      ? dispatch(FunnelActions.setTradeStep('Upload Documents'))
      : item?.orderFunnel?.stepNumber === 5
      ? dispatch(FunnelActions.setTradeStep('Delivery preference'))
      : item?.orderFunnel?.stepNumber === 6
      ? dispatch(FunnelActions.setTradeStep('Bill of Sale'))
      : null;
    let payload = {
      detailId: item?.orderFunnel?.orderFunnelId,
      // detailId: item?.agreement
      //   ? item?.agreement?.id
      //   : item?.orderFunnel?.orderFunnelId,
    };
    item?.orderFunnel?.stepNumber === 6 &&
      dispatch(FunnelActions.orderRequiredDetailRequest(payload));
    dispatch(FunnelActions.setMyVehicleForTrade(null));
    dispatch(FunnelActions.setVehicleForTrade(item));
    (item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase &&
      !item?.orderFunnel?.tradeInGarageId) ||
      dispatch(FunnelActions.getGarageItemByIdRequest(getGarageData));

    item?.orderFunnel?.stepNumber === 6 &&
    item?.orderFunnel?.isCompleted &&
    item?.agreement &&
    !item?.agreement?.isSellerApproved &&
    item?.agreement?.isBuyerApproved &&
    item?.agreement?.isDealerApproved
      ? // navigation.navigate(ROUTE.REVIEWCHANGES, {
        //     from: ROUTE.TRADEPURCHASE,
        //     isCompleted: true,
        //   })
        navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.REVIEWCHANGES,
          params: {
            from: ROUTE.TRADEPURCHASE,
            isCompleted: true,
          },
        })
      : item?.orderFunnel?.stepNumber === 6 && item?.orderFunnel?.isCompleted
      ? navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.TRADEPURCHASE,
          params: {
            from: ROUTE.TRADEPURCHASE,
            isCompleted: true,
          },
        })
      : navigation.navigate(ROUTE.FunnelsStack, {
          screen: ROUTE.TRADEPURCHASE,
        });
  };
  const unSave = (item) => {
    selectedItem.current = item;

    if (unFavoriteSheetRef.current !== true) {
      setloading(false);
      refRBSheet.current.open();
    }
  };
  const onPressViewCarfax = (item: any, setReportModal: any) => {
    dispatch(VehicleActions.getCarFaxReportRequest(item?.vin, setReportModal));
  };
  const resetDetails = () => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
  };
  const share = async () => {
    try {
      const result = await Share.share({
        title: 'VENDDE',
        message:
          'Hi, I am using this awesome app you should also try this app. ',
        url: 'google.com',
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
        } else {
        }
      } else if (result.action === Share.dismissedAction) {
      }
    } catch (error) {}
  };
  const getFavouriteButtonList = (item: any, type: any) => {
    let list = [];
    const isList = () => {
      return type === 'list';
    };
    return item?.vehicleStatus === 4
      ? (list = [
          {
            id: 0,
            title: 'Delisted',
            disable: true,
            selected: false,
          },
        ])
      : item?.vehicleStatus === 2 && item?.lockedBy !== userId
      ? (list = [
          {
            id: 0,
            title: 'LOCKED',
            style: {
              marginVertical: isList() ? null : responsiveHeight(5),
            },
            disable: true,
            selected: false,
          },
        ])
      : item?.agreement?.dealStatus === 3
      ? (list = [
          {
            id: 0,
            title: 'Cancellation Request Sent',
            disable: true,
            selected: true,
          },
        ])
      : item?.orderFunnel?.orderFunnelId
      ? (item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade ||
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase) &&
        (list = [
          {
            id: 0,
            title: allowedModulesTitle(
              userManagement?.isTradeEnabled,
              item?.orderFunnel?.isCompleted
                ? item?.agreement
                  ? item?.agreement?.isSellerApproved &&
                    item?.agreement?.isBuyerApproved &&
                    item?.agreement?.isDealerApproved
                    ? `Approved ${
                        item?.orderFunnel?.orderFunnelTypeId ===
                        FunnelTypes.Purchase
                          ? 'Purchase'
                          : 'Trade'
                      } Valuation`
                    : !item?.agreement?.isSellerApproved &&
                      item?.agreement?.isBuyerApproved &&
                      item?.agreement?.isDealerApproved
                    ? `${
                        item?.orderFunnel?.orderFunnelTypeId ===
                        FunnelTypes.Purchase
                          ? 'Purchase'
                          : 'Trade'
                      } - Review Needed`
                    : `${
                        item?.orderFunnel?.orderFunnelTypeId ===
                        FunnelTypes.Purchase
                          ? 'Purchase'
                          : 'Trade'
                      } - Submitted`
                  : `${
                      item?.orderFunnel?.orderFunnelTypeId ===
                      FunnelTypes.Purchase
                        ? 'Purchase'
                        : 'Trade'
                    } - Submitted`
                : ` ${
                    item?.orderFunnel?.orderFunnelTypeId ===
                    FunnelTypes.Purchase
                      ? 'Purchase'
                      : 'Trade'
                  } ${item?.orderFunnel?.stepNumber}/6`
            ),
            onPress: () =>
              allowedModulesOnPress(
                userManagement?.isTradeEnabled,

                () => onPressSavedTradeStep(item)
              ),
            disable: allowedModulesDisabled(
              userManagement?.isTradeEnabled,
              item?.orderFunnel?.isCompleted
                ? item?.agreement?.isSellerApproved === false
                  ? item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
                    ? true
                    : false
                  : item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
                  ? true
                  : false
                : item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
                ? true
                : false
            ),
            selected: true,
          },
          {
            id: 2,
            title: allowedModulesTitle(
              userManagement?.isCarFaxReportEnabled,
              'VIEW CARFAX'
            ),
            onPress: () =>
              allowedModulesOnPress(userManagement?.isTradeEnabled, () =>
                onPressViewCarfax(item, setReportModal)
              ),
            disable: allowedModulesDisabled(
              userManagement?.isTradeEnabled,
              true
            ),
            selected: false,
          },

          ...(item?.orderFunnel?.isCompleted
            ? item?.orderFunnel?.isCompleted &&
              item?.agreement &&
              !item?.agreement?.isSellerApproved &&
              item?.agreement?.isBuyerApproved &&
              item?.agreement?.isDealerApproved
              ? [
                  {
                    id: 4,
                    title: item?.orderFunnel?.isCompleted
                      ? 'Request To Cancel'
                      : 'Cancel Order',

                    onPress: () => openConfirmationSheet(item, 'cancelOrder'),
                    // cancelOrder(item),
                    // disable: item?.orderFunnel?.isCompleted
                    //   ? !(
                    //       item?.orderFunnel?.isCompleted &&
                    //       item?.agreement &&
                    //       item?.agreement?.isSellerApproved === false
                    //     )
                    //   : false,
                    disable: item?.orderFunnel?.isCompleted
                      ? !(
                          item?.orderFunnel?.isCompleted &&
                          item?.agreement &&
                          !item?.agreement?.isSellerApproved &&
                          item?.agreement?.isBuyerApproved &&
                          item?.agreement?.isDealerApproved
                        )
                      : false,
                    selected: false,
                    color: Colors.favorite,
                  },
                ]
              : []
            : []),
          ...(!isList()
            ? [
                {
                  id: 3,
                  title: 'INSPECTION REPORT',
                  onPress: () => checkInspectionReport(item),

                  disable: false,
                  selected: false,
                },
              ]
            : []),
        ])
      : (list = [
          {
            id: 0,
            title: allowedModulesTitle(
              userManagement?.isPurchasedEnabled,
              'Get started'
            ),
            onPress: () => onPressGetStarted(item),
            disable: allowedModulesDisabled(
              userManagement?.isPurchasedEnabled,
              false
            ),
            selected: false,
          },
          {
            id: 1,
            title: allowedModulesTitle(
              userManagement?.isCarFaxReportEnabled,
              'VIEW CARFAX'
            ),
            onPress: () =>
              allowedModulesOnPress(userManagement?.isCarFaxReportEnabled, () =>
                onPressViewCarfax(item, setReportModal)
              ),
            disable: allowedModulesDisabled(
              userManagement?.isCarFaxReportEnabled,
              true
            ),
            selected: false,
          },
          {
            id: 2,
            title: 'SHARE',
            onPress: () => shareVehicle(item),
            disable: false,
            selected: false,
          },
          ...(!isList()
            ? [
                {
                  id: 2,
                  title: 'INSPECTION REPORT',
                  onPress: () => checkInspectionReport(item),
                  disable: false,
                  selected: false,
                },
              ]
            : []),
        ]);
  };

  const closeConfirmationSheet = () => {
    unFavoriteSheetRef.current = !unFavoriteSheetRef.current;
    if (unFavoriteSheetRef.current !== false) {
      refRBSheet.current.close();
      setloading(false);
    }
    unFavoriteSheetRef.current = !unFavoriteSheetRef.current;
  };

  const onFavoritePress = async () => {
    let payload = {
      garageVehicleId: selectedItem.current?.garageId,
    };
    setloading(true);
    const response = await onFavoriteVehicle(payload);
    if (response && response.result) {
      dispatch(VehicleActions.onToggleFavorite());
    }

    // if (unFavoriteSheetRef.current !== false) {

    refRBSheet.current.close();
    // }
    selectedItem.current = null;

    setloading(false);
  };
  const onOpenClose = () => {
    unFavoriteSheetRef.current = !unFavoriteSheetRef.current;
  };
  const OpenCloseCancelSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
  };

  const onSuccess = () => {
    selectedItem.current = null;

    refRBSheet.current.close();
  };

  const onPressCancel = () => {
    setshowCancelOrderSheet(false);

    let payload = {
      id: selectedItem.current?.orderFunnel?.orderFunnelId,
    };
    let garageId = {garageId: selectedItem.current?.garageId};
    dispatch(
      FunnelActions.cancelOrderFunnelRequest(payload, garageId, onSuccess)
    );
  };
  const closeRemoveSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
    if (cancelSheetRef.current !== false) {
      refRBSheet.current.close();
    }
    cancelSheetRef.current = !cancelSheetRef.current;
    // setshowRemoveVehicleSheet(!showRemoveVehicleCheckBox);
  };
  const cancelOrder = (item: any) => {
    selectedItem.current = item;

    // if (cancelSheetRef.current !== true) {
    //   refRBSheet.current.open();
    // }
    if (item?.orderFunnel?.isCompleted) {
      setmodalVisible(true);
    } else {
      setshowCancelOrderSheet(true);

      // if (cancelSheetRef.current !== true) {
      refRBSheet.current.open();
      // }
    }
  };
  const closeModal = () => {
    setmodalVisible(false);
  };
  const openConfirmationSheet = (item: any, type: any) => {
    setselectedType(type);
    selectedItem.current = item;
    if (type === confirmationSheetTypes?.forCancelOrder) {
      if (item?.orderFunnel?.isCompleted) {
        setmodalVisible(true);
      } else {
        setshowCancelOrderSheet(true);
        refRBSheet.current.open();
      }
    } else if (type === confirmationSheetTypes?.forSave) {
      setloading(false);
      refRBSheet.current.open();
    }
  };

  return (
    <FavouriteGrageContext.Provider
      value={{
        setindex,
        index,
        onPressGetStarted,
        checkInspectionReport,
        onPressSavedTradeStep,
        onPressViewCarfax,
        resetDetails,
        getFavouriteButtonList,
        cancelOrder,
        openConfirmationSheet,
      }}>
      {props.children}

      <ConfirmationSheet
        openSheet={true}
        sheetHeight={responsiveHeight(3)}
        refRBSheet={refRBSheet}
        loading={
          selectedType === confirmationSheetTypes?.forSave
            ? loading
            : cancelOrderResponse?.loading
        }
        title={
          selectedType === confirmationSheetTypes?.forSave
            ? 'Unsave '
            : 'Are you sure you want to cancel your order?'
        }
        data={
          selectedType === confirmationSheetTypes?.forSave
            ? 'Are you sure you want to unsave this vehicle?'
            : 'Are you sure you want to cancel your order?'
        }
        closeModal={
          selectedType === confirmationSheetTypes?.forSave
            ? closeConfirmationSheet
            : closeRemoveSheet
        }
        OkPressed={
          selectedType === confirmationSheetTypes?.forSave
            ? onFavoritePress
            : onPressCancel
        }
        onOpenClose={
          selectedType === confirmationSheetTypes?.forSave
            ? onOpenClose
            : OpenCloseCancelSheet
        }
      />
      {/* <ConfirmationSheet
        sheetHeight={responsiveHeight(5)}
        openSheet={true}
        refRBSheet={refRBSheett}
        loading={cancelOrderResponse?.loading}
        data={'Are you sure you want to cancel your order?'}
        closeModal={closeRemoveSheet}
        OkPressed={onPressCancel}
        onOpenClose={OpenCloseCancelSheet}
        // type={'Remove Vehicle'}
        // checkBoxValue={showRemoveVehicleCheckBox}
        // checkBoxPresser={() => onPressDontShow(!showRemoveVehicleCheckBox)}
      /> */}
      <Modal closeModal={closeModal} visible={modalVisible}>
        <CancelOrderRequest
          orderFunnelId={selectedItem?.current?.orderFunnel?.orderFunnelId}
          closeModal={closeModal}
          roleId={roleId}
          orderDetailType={
            selectedItem?.current?.orderFunnel?.orderFunnelTypeId
          }
          selectedItem={selectedItem?.current}
          agreement={selectedItem?.current?.agreement}
        />
      </Modal>
      <CarfaxReportModal
        setReportModal={setReportModal}
        reportModal={reportModal}
      />
    </FavouriteGrageContext.Provider>
  );
};
export default FavouriteGarageState;
