import React, {useCallback, useMemo, useRef, useState} from 'react';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesTitle,
} from '../../Constants/UserManagement';
import {Colors} from '../../Themes';
import GarageContext from './GarageContext';
import {useDispatch, useSelector} from 'react-redux';
import {ROUTE} from '../../Navigation/RouteNames';
import {
  ASYNC_VAR,
  Flow_Type,
  FunnelTypes,
  navigation,
  UserRole,
} from '../../Constants';
import {
  CategoryActions,
  FunnelActions,
  UserActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {
  checkUserData,
  getCommaSeparatedValue,
  isConsignAllowed,
  saveInAsyncStorage,
} from '../../Utilities';
import {CancelOrderRequest, ConfirmationSheet, Modal} from '../../Components';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import RBSheet from 'react-native-raw-bottom-sheet';

const GarageState = (props: any) => {
  const dispatch = useDispatch();
  const refRBSheet = useRef<RBSheet>();
  const refRBSheetForCancel = useRef<RBSheet>();
  const removeSheetRef = useRef(false);
  const selectedItem = useRef(null);
  const cancelSheetRef = useRef(false);

  const userManagement = useSelector(
    (state: IState) => state?.user?.userManagement
  );
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);

  const user = useSelector((state: IState) => state?.user?.user);
  const cancelOrderResponse = useSelector(
    (state: IState) => state?.funnel?.cancelOrderFunnel
  );
  const [index, setindex] = useState(0);
  const [showRemoveVehicleCheckBox, setshowRemoveVehicleCheckBox] =
    useState(false);
  const [showRemoveVehicleSheet, setshowRemoveVehicleSheet] = useState(true);
  const [modalVisible, setmodalVisible] = useState(false);
  const [showCancelOrderSheet, setshowCancelOrderSheet] = useState(true);
  const [returnTransactionModal, setreturnTransactionModal] = useState(false);
  const [returnRequestImg, setReturnRequestImg] = useState({
    imageUrl1: '',
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });
  const onSellPressed = useCallback((item: any) => {
    if (item?.garageValuation?.garageAssociatedUserId) {
      dispatch(
        FunnelActions.setFunnelMuver(
          item?.garageValuation?.garageAssociatedUserId
        )
      );
    } else if (user?.connectedMuver) {
      dispatch(FunnelActions.setFunnelMuver(user?.connectedMuver));
    } else {
      dispatch(FunnelActions.setFunnelMuver({}));
    }

    dispatch(VehicleActions.addVehicleField(item));

    if (!item?.orderFunnel) {
      navigation?.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.DELIVERYPREFERENCE,
        params: {from: ROUTE.FunnelsBillOfSale},
      });
      return;
    }

    if (item?.orderFunnel?.stepNumber === 2) {
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.DOCUMENTSUPLOAD,
        params: {from: ROUTE.FunnelsBillOfSale},
      });

      return;
    }

    if (item?.orderFunnel?.stepNumber === 3) {
      item?.orderFunnel?.isCompleted;
      item?.agreement &&
      !item?.agreement?.isSellerApproved &&
      item?.agreement?.isBuyerApproved &&
      item?.agreement?.isDealerApproved
        ? navigation.navigate(ROUTE.FunnelsStack, {
            screen: ROUTE.REVIEWCHANGES,
            params: {
              from: ROUTE.FunnelsBillOfSale,
              isCompleted: true,
            },
          })
        : navigation.navigate(ROUTE.FunnelsStack, {
            screen: ROUTE.FunnelsBillOfSale,
            params: {from: ROUTE.FunnelsBillOfSale},
          });

      return;
    }
  }, []);
  const onPressGarageTradeStep = useCallback((item: any) => {
    let getGarageData = {
      garageId:
        item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.garageId
            ? item?.orderFunnel.garageId
            : 0
          : item?.orderFunnel?.tradeInGarageId
          ? item?.orderFunnel?.tradeInGarageId
          : 0,
      Status: 'vehicleForTrade',
    };
    dispatch(FunnelActions.setMyVehicleForTrade(item));
    item?.orderFunnel?.stepNumber === 2
      ? dispatch(FunnelActions.setTradeStep('shop'))
      : item?.orderFunnel?.stepNumber === 3
      ? dispatch(FunnelActions.setTradeStep('Pick your payment & protection'))
      : item?.orderFunnel?.stepNumber === 4
      ? dispatch(FunnelActions.setTradeStep('Upload Documents'))
      : item?.orderFunnel?.stepNumber === 5
      ? dispatch(FunnelActions.setTradeStep('Delivery preference'))
      : item?.orderFunnel?.stepNumber === 6 &&
        dispatch(FunnelActions.setTradeStep('Bill of Sale'));

    let payload = {
      detailId: item?.orderFunnel?.orderFunnelId,
      //    item?.agreement
      // ? item?.agreement?.id
      // : item?.orderFunnel?.orderFunnelId,
      // orderDetailType: item?.agreement ? '2' : '1',
    };
    item?.orderFunnel?.stepNumber === 6 &&
      dispatch(FunnelActions.orderRequiredDetailRequest(payload));

    dispatch(FunnelActions.getGarageItemByIdRequest(getGarageData));
    let DATA = {
      garageId: item?.garageId,
      addedById: user?.userId,
    };

    (item?.orderFunnel?.stepNumber === 4 ||
      item?.orderFunnel?.stepNumber === 3) &&
      dispatch(FunnelActions.getDocumentByGarageIdRequest(DATA));
    item?.orderFunnel?.stepNumber === 6 &&
    item?.orderFunnel?.isCompleted &&
    item?.agreement &&
    item?.agreement?.isSellerApproved === false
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
  }, []);
  const enableTheButtonForAgreement = (item: any, isSell: any) => {
    let responseBack = true;

    if (item?.isActive) {
      responseBack = true;
    } else if (item?.orderFunnel?.isCompleted) {
      if (
        !item?.agreement?.isSellerApproved &&
        (isSell
          ? item?.agreement?.isBuyerApproved === null
            ? true
            : item?.agreement?.isBuyerApproved
          : item?.agreement?.isBuyerApproved) &&
        item?.agreement?.isDealerApproved
      ) {
        responseBack = false;
      }
    } else {
      responseBack = false;
    }

    return responseBack;
  };
  const approveTransaction = useCallback((item: any) => {
    let payload = {garageId: item?.garageId, garageStatus: 1};
    dispatch(CategoryActions.approveTransactionRequest(payload));
  }, []);
  const saveFunnelMuver = (item: any) => {
    if (!item?.garageValuation?.garageAssociatedUserId) {
      user?.connectedMuver &&
        dispatch(FunnelActions.setFunnelMuver(user?.connectedMuver));
    } else {
      dispatch(
        FunnelActions.setFunnelMuver(
          item?.garageValuation?.garageAssociatedUserId
        )
      );
    }
  };
  const onConsignPressed = useCallback((item: any) => {
    if (item?.isActive) {
      dispatch(VehicleActions.getMarketPlaceDetailByGarageIdSuccess([]));
      navigation.navigate(ROUTE.ListingVehicleDetails, {
        data: {
          ...item,
          ///TODO:
          // isAttachCarFaxReport: true,
          listingPrice: item?.garageValuation?.consignListingPrice,
          garageName: `${item?.year} ${item?.makeName} ${item?.modelName}`,
        },
        from: ROUTE.Garage,
      });
      return;
    }

    dispatch(VehicleActions.addVehicleField(item, true));
    saveFunnelMuver(item);

    if (!item?.garageValuation?.garageAssociatedUserId) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.VALUATIONSCREEN,
        params: {from: ROUTE.CONSIGNFUNNEL},
      });
      return;
    }
    if (item?.orderFunnel?.stepNumber === 2) {
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.DOCUMENTSUPLOAD,
        params: {from: ROUTE.CONSIGNFUNNEL},
      });

      return;
    }
    if (item?.orderFunnel?.stepNumber === 3) {
      item?.orderFunnel?.isCompleted &&
      item?.agreement &&
      !item?.agreement?.isSellerApproved &&
      item?.agreement?.isBuyerApproved &&
      item?.agreement?.isDealerApproved
        ? navigation.navigate(ROUTE.FunnelsStack, {
            screen: ROUTE.REVIEWCHANGES,
            params: {
              from: ROUTE.CONSIGNFUNNEL,
              isCompleted: true,
            },
          })
        : item?.orderFunnel?.isCompleted && item?.agreement
        ? navigation.navigate(ROUTE.FunnelsStack, {
            screen: ROUTE.FunnelsBillOfSale,
            params: {from: ROUTE.CONSIGNFUNNEL},
          })
        : navigation.navigate(ROUTE.FunnelsStack, {
            screen: ROUTE.ListingAgreement,
            params: {from: ROUTE.CONSIGNFUNNEL},
          });

      return;
    }

    if (item?.garageValuation?.garageAssociatedUserId) {
      navigation.navigate(ROUTE.FunnelsStack, {
        screen: ROUTE.DELIVERYPREFERENCE,
        params: {
          vehicle: item,
          from: ROUTE.CONSIGNFUNNEL,
        },
      });
    } else {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.VALUATIONSCREEN,
        params: {
          vehicle: item,
          from: ROUTE.CARDETAILSCREEN,
        },
      });
    }
  }, []);
  const onPressGarageTradePrice = useCallback((item: any) => {
    dispatch(FunnelActions.setTradeStep('shop'));
    dispatch(FunnelActions.setVehicleForTrade(null));
    dispatch(FunnelActions.setMyVehicleForTrade(item));
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: ROUTE.TRADEPURCHASE,
    });
  }, []);
  const resetDetails = () => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
  };

  const editVehiclepresser = useCallback((item: any) => {
    resetDetails();
    dispatch(VehicleActions.addVehicleField(item, true));
    dispatch(CategoryActions.fetchGarageCarDetailRequest(item?.garageId));
    dispatch(VehicleActions.addVehicleFromRequest(ROUTE.MYCARS));

    if (item?.creationProgress === 1 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep1Specs,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 2 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep2Features,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 3 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep3TiresDeclaration,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 4 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep4UploadImages,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 5 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep5DamageDeclaration,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 6 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep6History,
        params: {flowType: Flow_Type.editVehice},
      });
    } else if (item?.creationProgress === 7 && !item?.isCompleted) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.AddVehicleStep7Documents,
        params: {flowType: Flow_Type.editVehice},
      });
    } else {
      navigation.navigate(ROUTE?.VehicleModal, {
        screen: ROUTE.AddVehicleStep1Specs,
        params: {flowType: Flow_Type.editVehice},
      });
    }
  }, []);

  const onContinueEditPress = useCallback((item: any) => {
    dispatch(CategoryActions.detailReset());
    editVehiclepresser(item);
  }, []);
  const ValueMyVehicle = (data: any) => {
    if (user?.roleId === UserRole?.venddor) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.GetValuationsValue,
        params: {flowType: Flow_Type.editVehice},
      });
    } else {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.VALUESTARTSCREEN,
        params: {flowType: Flow_Type.editVehice},
      });
    }
    setTimeout(() => {
      dispatch(VehicleActions.addVehicleField(data));
    }, 1);
  };
  const onPressValueMyVehicle = useCallback(async (item: any) => {
    if (await checkUserData()) {
      checkUserData();
    } else {
      ValueMyVehicle(item);
      resetDetails();
    }
  }, []);
  const onReturnTransaction = useCallback(
    (item: any) => {
      selectedItem.current = item;
      setreturnTransactionModal(!returnTransactionModal);
    },
    [returnTransactionModal]
  );
  const getGaragrButtonList = useCallback(
    (item: any, type: any) => {
      let list = [];
      const isList = () => {
        return type === 'list';
      };
      if (item?.garageStatusId === 6) {
        if (item?.garageStatusPurchaseRemainingDays > 0) {
          list = [
            {
              id: 0,
              title: `Return My Vehicle ( ${item?.garageStatusPurchaseRemainingDays} Days remaining )`,
              onPress: () => onReturnTransaction(item),
              disable: false,
              selected: false,
            },
            {
              id: 1,
              title: 'Approve Now',
              onPress: () => approveTransaction(item),
              disable: false,
              selected: false,
            },
            {
              id: 2,
              title: 'Leave a transaction Review',
              // onPress: onPressViewCarfax,
              disable: true,
              selected: false,
            },
          ];
        } else if (item?.garageStatusPurchaseRemainingDays <= 0) {
          list = [
            {
              id: 0,
              title: 'Return My Vehicle',
              onPress: () => onReturnTransaction(item),
              disable: true,
              selected: false,
            },
            {
              id: 1,
              title: 'Approve Now',
              onPress: () => approveTransaction(item),
              disable: false,
              selected: false,
            },
            {
              id: 2,
              title: 'Leave a transaction Review',
              // onPress: onPressViewCarfax,
              disable: true,
              selected: false,
            },
          ];
        }
      } else if (item?.garageStatusId === 7) {
        list = [
          {
            id: 0,
            title: 'Return My Vehicle',
            // onPress: onPressViewCarfax,
            disable: true,
            selected: true,
          },
          {
            id: 1,
            title: 'Approve Now',
            onPress: () => approveTransaction(item),
            disable: false,
            selected: false,
          },
          {
            id: 2,
            title: 'Leave a transaction Review',
            // onPress: onPressViewCarfax,
            disable: true,
            selected: false,
          },
        ];
      } else if (item?.isCompleted === true) {
        if (item?.agreement?.dealStatus === 3) {
          list = [
            {
              id: 0,
              title: 'Cancellation Request Sent',
              disable: true,
              selected: true,
            },
          ];
        } else if (item?.garageValuation) {
          if (
            item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade ||
            item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ) {
            list = [
              ...(!isList()
                ? [
                    {
                      id: 0,
                      title: allowedModulesTitle(
                        userManagement?.isSellEnabled,
                        `Sell`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isSellEnabled,
                          () => onSellPressed(item)
                        ),
                      disable: allowedModulesDisabled(
                        userManagement?.isSellEnabled,
                        true
                      ),
                      selected: false,
                    },
                  ]
                : []),
              {
                id: 1,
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
                              ? 'purchase'
                              : 'Trade'
                          } Valuation`
                        : !item?.agreement?.isSellerApproved &&
                          item?.agreement?.isBuyerApproved &&
                          item?.agreement?.isDealerApproved
                        ? `${
                            item?.orderFunnel?.orderFunnelTypeId ===
                            FunnelTypes.Purchase
                              ? 'purchase'
                              : 'Trade'
                          } - Review Needed`
                        : `${
                            item?.orderFunnel?.orderFunnelTypeId ===
                            FunnelTypes.Purchase
                              ? 'purchase'
                              : 'Trade'
                          } - Submitted `
                      : `${
                          item?.orderFunnel?.orderFunnelTypeId ===
                          FunnelTypes.Purchase
                            ? 'purchase'
                            : 'Trade'
                        } - Submitted `
                    : ` ${
                        item?.orderFunnel?.orderFunnelTypeId ===
                        FunnelTypes.Purchase
                          ? 'purchase'
                          : 'Trade'
                      } ${item?.orderFunnel?.stepNumber}/6`
                ),
                onPress: () =>
                  allowedModulesOnPress(userManagement?.isTradeEnabled, () =>
                    onPressGarageTradeStep(item)
                  ),
                disable:
                  //  item?.orderFunnel?.isCompleted
                  //   ? !item?.agreement?.isSellerApproved &&
                  //     item?.agreement?.isBuyerApproved &&
                  //     item?.agreement?.isDealerApproved
                  //     ? item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
                  //       ? true
                  //       : false
                  //     : item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
                  //     ? true
                  //     : false
                  //   :
                  allowedModulesDisabled(
                    userManagement?.isTradeEnabled,
                    item?.orderFunnel?.isCompleted
                      ? !item?.agreement?.isSellerApproved &&
                        item?.agreement?.isBuyerApproved &&
                        item?.agreement?.isDealerApproved
                        ? item?.orderFunnel?.orderFunnelTypeId ===
                          FunnelTypes.Purchase
                          ? true
                          : false
                        : item?.orderFunnel?.orderFunnelTypeId ===
                          FunnelTypes.Purchase
                        ? true
                        : false
                      : item?.orderFunnel?.orderFunnelTypeId ===
                        FunnelTypes.Purchase
                      ? true
                      : false
                  ),
                selected: true,
              },
              ...(!isList()
                ? [
                    {
                      id: 2,
                      title: allowedModulesTitle(
                        userManagement?.isConsignEnabled,
                        `Consign`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isConsignEnabled,
                          () => onConsignPressed(item)
                        ),
                      disable:
                        allowedModulesDisabled(
                          userManagement?.isConsignEnabled,
                          true
                        ) ||
                        isConsignAllowed(
                          item?.garageValuation?.consignEstimatedPrice
                        ),
                      selected: false,
                    },
                  ]
                : []),

              // {
              //   id: 3,
              //   title: 'Edit Vehicle',
              //   onPress: editVehiclepresser,
              //   disable: true,
              //   selected: false,
              // },
              {
                id: 4,
                title: item?.orderFunnel?.isCompleted
                  ? 'Request To Cancel'
                  : 'Cancel Order',

                onPress: () => cancelOrder(item),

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
            ];
          } else if (
            item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Sell
          ) {
            list = [
              {
                id: 0,
                title: allowedModulesTitle(
                  userManagement?.isSellEnabled,
                  item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Sell
                    ? item?.orderFunnel?.isCompleted
                      ? ` Sell ${
                          !enableTheButtonForAgreement(item, true)
                            ? '- Review Needed'
                            : '- Submitted'
                        }`
                      : `Sell ${item?.orderFunnel?.stepNumber}/3`
                    : 'Sell'
                ),
                onPress: () =>
                  allowedModulesOnPress(userManagement?.isSellEnabled, () =>
                    onSellPressed(item)
                  ),
                // disable:
                //   item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Sell
                //     ? enableTheButtonForAgreement()
                //     : item?.orderFunnel
                //     ? true
                //     : false,
                selected: true,
              },
              ...(!isList()
                ? [
                    {
                      id: 1,
                      title: allowedModulesTitle(
                        userManagement?.isTradeEnabled,
                        `Trade`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isTradeEnabled,
                          () => onPressGarageTradeStep(item)
                        ),
                      disable: allowedModulesDisabled(
                        userManagement?.isTradeEnabled,
                        true
                      ),
                      selected: false,
                    },
                    {
                      id: 2,
                      title: allowedModulesTitle(
                        userManagement?.isConsignEnabled,
                        `Consign`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isConsignEnabled,
                          () => onConsignPressed(item)
                        ),
                      disable:
                        allowedModulesDisabled(
                          userManagement?.isConsignEnabled,
                          true
                        ) ||
                        isConsignAllowed(
                          item?.garageValuation?.consignEstimatedPrice
                        ),
                      selected: false,
                    },
                  ]
                : []),
              {
                id: 4,
                title: item?.orderFunnel?.isCompleted
                  ? 'Request To Cancel'
                  : 'Cancel Order',

                onPress: () => cancelOrder(item),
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
            ];
          } else if (
            item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Consign
          ) {
            list = [
              ...(!isList()
                ? [
                    {
                      id: 0,
                      title: allowedModulesTitle(
                        userManagement?.isSellEnabled,
                        `Sell`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isSellEnabled,
                          () => onSellPressed(item)
                        ),
                      disable: allowedModulesDisabled(
                        userManagement?.isSellEnabled,
                        true
                      ),
                      selected: false,
                    },
                    {
                      id: 1,
                      title: allowedModulesTitle(
                        userManagement?.isTradeEnabled,
                        `Trade`
                      ),
                      onPress: () =>
                        allowedModulesOnPress(
                          userManagement?.isTradeEnabled,
                          () => onPressGarageTradeStep(item)
                        ),
                      disable: allowedModulesDisabled(
                        userManagement?.isTradeEnabled,
                        true
                      ),
                      selected: false,
                    },
                  ]
                : []),

              {
                id: 2,
                title: item?.isActive
                  ? item?.garageStatusId === 8
                    ? 'DeListed'
                    : `View Listing`
                  : item?.orderFunnel?.isCompleted
                  ? ` Consign ${
                      !enableTheButtonForAgreement(item)
                        ? '- Review Needed'
                        : '- Submitted'
                    }`
                  : `Consign ${item?.orderFunnel?.stepNumber}/3`,

                onPress: () => onConsignPressed(item),
                disable: item?.garageStatusId === 8 ? true : false,
                selected: true,
              },
              {
                id: 4,
                title: item?.orderFunnel?.isCompleted
                  ? 'Request To Cancel'
                  : 'Cancel Order',

                onPress: () => cancelOrder(item),

                disable: item?.orderFunnel?.isCompleted
                  ? !(
                      item?.orderFunnel?.isCompleted &&
                      item?.agreement &&
                      !item?.agreement?.isSellerApproved &&
                      item?.agreement?.isBuyerApproved &&
                      item?.agreement?.isDealerApproved
                    )
                  : false,
                // item?.vehicleStatus >= 3,
                selected: false,
                color: Colors.favorite,
              },
            ];
          } else if (item?.orderFunnel === null) {
            list = [
              {
                id: 1,
                title: allowedModulesTitle(
                  userManagement?.isSellEnabled,
                  `Sell   ${
                    item?.garageValuation?.sellEstimatedPrice
                      ? `$${getCommaSeparatedValue(
                          item?.garageValuation?.sellEstimatedPrice
                        )}`
                      : ''
                  } `
                ),

                onPress: () =>
                  allowedModulesOnPress(userManagement?.isSellEnabled, () =>
                    onSellPressed(item)
                  ),
                disable: allowedModulesDisabled(
                  userManagement?.isSellEnabled,
                  item?.orderFunnel ? true : false
                ),
                selected: false,
              },
              {
                id: 0,
                title: allowedModulesTitle(
                  userManagement?.isTradeEnabled,
                  `Trade   ${
                    item?.garageValuation?.tradeInEstimatedPrice
                      ? `$${getCommaSeparatedValue(
                          item?.garageValuation?.tradeInEstimatedPrice
                        )}`
                      : ''
                  }`
                ),
                onPress: () =>
                  allowedModulesOnPress(userManagement?.isTradeEnabled, () =>
                    onPressGarageTradePrice(item)
                  ),
                disable: allowedModulesDisabled(
                  userManagement?.isTradeEnabled,
                  item?.orderFunnel ? true : false
                ),
                selected: false,
              },
              {
                id: 2,
                title: allowedModulesTitle(
                  userManagement?.isConsignEnabled,
                  `Consign   ${
                    item?.garageValuation?.consignEstimatedPrice
                      ? `$${getCommaSeparatedValue(
                          item?.garageValuation?.consignEstimatedPrice
                        )}`
                      : ''
                  }`
                ),
                onPress: () =>
                  allowedModulesOnPress(userManagement?.isConsignEnabled, () =>
                    onConsignPressed(item)
                  ),
                disable:
                  allowedModulesDisabled(
                    userManagement?.isConsignEnabled,
                    item?.orderFunnel ? true : false
                  ) ||
                  isConsignAllowed(
                    item?.garageValuation?.consignEstimatedPrice
                  ),
                selected: false,
              },
              ...(!isList()
                ? [
                    {
                      id: 3,
                      title: 'Edit Vehicle',
                      onPress: () => editVehiclepresser(item),
                      disable: false,
                      selected: false,
                    },
                  ]
                : []),
            ];
          }
        } else {
          list = [
            {
              id: 0,
              title: 'Value My Vehicle',
              onPress: () => onPressValueMyVehicle(item),
              disable: false,
              selected: false,
            },
            {
              id: 1,
              title: 'Edit Vehicle',
              onPress: () => editVehiclepresser(item),
              disable: false,
              selected: false,
            },
          ];
        }
      } else {
        list = [
          {
            id: 0,
            title: 'Continue Adding',
            onPress: () => onContinueEditPress(item),
            disable: false,
            selected: false,
          },
          {
            id: 1,
            title: 'Remove Vehicle',
            onPress: () => removeVehicle(item),
            disable: false,
            selected: false,
          },
        ];
      }
      return list;
    },
    [
      approveTransaction,
      editVehiclepresser,
      onConsignPressed,
      onContinueEditPress,
      onPressGarageTradePrice,
      onPressGarageTradeStep,
      onPressValueMyVehicle,
      onReturnTransaction,
      onSellPressed,
      userManagement?.isConsignEnabled,
      userManagement?.isSellEnabled,
      userManagement?.isTradeEnabled,
    ]
  );
  const onPressDontShow = (value: any) => {
    saveInAsyncStorage(ASYNC_VAR.SHOW_REMOVE_VEHICLE_MODAL, value);
    setshowRemoveVehicleCheckBox(!showRemoveVehicleCheckBox);
    setshowRemoveVehicleSheet(!showRemoveVehicleCheckBox);
  };
  const OpenCloseRemoveSheet = () => {
    removeSheetRef.current = !removeSheetRef.current;
  };
  const closeRemoveSheet = () => {
    removeSheetRef.current = !removeSheetRef.current;

    if (removeSheetRef.current !== false) {
      refRBSheet.current.close();
    }
    removeSheetRef.current = !removeSheetRef.current;
  };
  const onRemovePress = () => {
    let payload = {
      garageVehicleId: selectedItem.current?.garageId,
    };
    dispatch(UserActions.removevehiclefromgarageRequest(payload));
    refRBSheet.current.close();
    selectedItem.current = null;
  };
  const removeVehicle = (item: any) => {
    selectedItem.current = item;

    if (removeSheetRef.current !== true) {
      refRBSheet.current.open();
    }
  };
  const cancelOrder = (item: any) => {
    if (item?.orderFunnel?.isCompleted) {
      selectedItem.current = item;
      setmodalVisible(true);
    } else {
      setshowCancelOrderSheet(true);
      selectedItem.current = item;
      // if (cancelSheetRef.current !== true) {
      refRBSheetForCancel.current.open();
      //}
    }
  };
  const closeCancelOrderSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
    if (cancelSheetRef.current !== false) {
      refRBSheetForCancel.current.close();
    }
    cancelSheetRef.current = !cancelSheetRef.current;
  };
  const onCancel = () => {
    selectedItem.current = null;
    refRBSheetForCancel.current.close();
  };
  const onPressCancel = () => {
    setshowCancelOrderSheet(false);
    let payload = {
      id: selectedItem.current?.orderFunnel?.orderFunnelId,
    };
    let garageId = {garageId: selectedItem.current?.garageId};
    dispatch(
      FunnelActions.cancelOrderFunnelRequest(payload, garageId, onCancel)
    );
  };
  const OpenCloseCancelSheet = () => {
    cancelSheetRef.current = !cancelSheetRef.current;
  };
  const closeModal = () => {
    setmodalVisible(false);
  };
  const closeTransactionModal = () => {
    setreturnTransactionModal(false);
  };
  const onChangeData = (data: any) => {
    setReturnRequestImg({...returnRequestImg, ...data});
  };
  const option = useMemo(() => {
    return {
      index,
      setindex,
      getGaragrButtonList,
      removeVehicle,
      cancelOrder,
      onReturnTransaction,
    };
  }, [getGaragrButtonList, index, onReturnTransaction]);
  return (
    <GarageContext.Provider value={option}>
      {props?.children}
      <ConfirmationSheet
        sheetHeight={responsiveHeight(6)}
        openSheet={true}
        refRBSheet={refRBSheet}
        data={'Are you sure you want to remove this vehicle?'}
        closeModal={closeRemoveSheet}
        OkPressed={onRemovePress}
        type={'Remove Vehicle'}
        onOpenClose={OpenCloseRemoveSheet}
        checkBoxValue={showRemoveVehicleCheckBox}
        checkBoxPresser={() => onPressDontShow(!showRemoveVehicleCheckBox)}
      />
      <ConfirmationSheet
        sheetHeight={responsiveHeight(6)}
        openSheet={true}
        loading={cancelOrderResponse?.loading}
        refRBSheet={refRBSheetForCancel}
        data={'Are you sure you want to cancel your order?'}
        closeModal={closeCancelOrderSheet}
        OkPressed={onPressCancel}
        onOpenClose={OpenCloseCancelSheet}
      />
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
      <Modal
        closeModal={closeTransactionModal}
        visible={returnTransactionModal}
        statusBarTranslucent>
        <CancelOrderRequest
          orderFunnelId={selectedItem?.current?.orderFunnel?.orderFunnelId}
          closeModal={closeTransactionModal}
          roleId={roleId}
          orderDetailType={
            selectedItem?.current?.orderFunnel?.orderFunnelTypeId
          }
          agreement={selectedItem?.current?.agreement}
          type="returnTransactionRequest"
          onChangeData={onChangeData}
          selectedItem={selectedItem?.current}
        />
      </Modal>
    </GarageContext.Provider>
  );
};

export default GarageState;
