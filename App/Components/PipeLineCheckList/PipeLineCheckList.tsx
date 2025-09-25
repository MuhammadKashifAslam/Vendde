import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  Image as BlurImage,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Modal,
  PipeLineDeliveryAddress,
  Loader,
  Image,
  ConfirmationModal,
  Button,
} from '../../Components';
import {
  currentDate,
  dateFormat,
  Flow_Type,
  FONT_SIZE,
  FunnelTypes,
  ImagePlaceHolder,
  newDateFormat,
  NotificationType,
  PipeLineType,
  Toast_Types,
  UserRole,
} from '../../Constants';
import {PipeLineActions, VehicleActions} from '../../Constants/ActionNames';
import {setNotificationPayload} from '../../Utilities/notification-handler';

import {
  Check,
  DotsSmall,
  LineSmall,
  UnCheck,
} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {catchError, keyExtractor} from '../../Utilities';

export interface Props {
  item?: any;
  navigation?: any;
  type?: any;
  from?: any;
}

const PipeLineCheckList: React.FC<Props> = ({item, navigation, type, from}) => {
  const [list, setlist] = useState([]);
  const [isItSell, setIsItSell] = useState();
  const [visible, setVisible] = useState(false);
  const [changeOwnerShipDisabled, setChangeOwnerShipDisabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disabledSellDelivery, setDisabledSellDelivery] = useState(false);
  const [disabledSubmitPickup, setdisabledSubmitPickup] = useState(false);
  const [disabledSubmitDelivery, setdisabledSubmitDelivery] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(false);
  const [deliveryChecked, setDeliveryChecked] = useState(false);
  const [isTradeComplete, setIsTradeComplete] = useState(false);
  const [isDeliveryComplete, setIsDeliveryComplete] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  const [eventName, setEventName] = useState();
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const dispatch = useDispatch();
  const getDeliveryStatus = useSelector(
    (state: IState) => state?.pipeline?.getDeliveryStatus
  );
  const addressDetails = useSelector(
    (state: IState) => state?.pipeline?.getPickDeliveryDetails?.data
  );
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );

  const [id, setId] = useState(0);
  const user = useSelector((state: IState) => state?.user?.user);
  const [funnelType, setFunnelType] = useState(
    item?.orderFunnel?.orderFunnelTypeId
  );
  const getPayload = {
    pipeLineDealStatusId: item?.pipeLineDealStatusId,
    deliveryStatusType: type,
  };
  const onPressDelivery = (id: number) => {
    setVisible(true);
    setId(id);
  };
  useEffect(() => {
    setFunnelType(item?.orderFunnel?.orderFunnelTypeId);
    let isItSell = funnelType === FunnelTypes.Sell;
    setIsItSell(isItSell);
    const newArr = getDeliveryStatus?.data?.filter(
      (item: any, index: number) => {
        if (isItSell) {
          return item?.funnelTypeId === FunnelTypes.Sell;
        } else {
          return item?.funnelTypeId === FunnelTypes.Consign;
        }
      }
    );
    if (!newArr) {
      return;
    }
    const found = newArr?.find((item: any, index: number) => {
      return item?.isActive === false;
    });
    if (!found) {
      setDeliveryChecked(true);
      if (getStep(isItSell)) {
        if (list.length && list[list.length - 1].isActive) {
          setDeliveryChecked(true);
        }
      }
    } else {
      setDeliveryChecked(false);
    }
    let isTradeComplete =
      item?.orderFunnel?.tradeInGarageId != null &&
      (item?.orderFunnel?.orderFunnelAddress?.attribute01 === true ||
        item?.orderFunnel?.orderFunnelAddress?.attribute01 === false)
        ? true
        : false;
    let isDeliveryComplete =
      item?.orderFunnel?.orderDeliveryAddress?.attribute01 === true ||
      item?.orderFunnel?.orderDeliveryAddress?.attribute01 === false
        ? true
        : false;
    setIsDeliveryComplete(isDeliveryComplete);
    setIsTradeComplete(isTradeComplete);
    let garage = false;
    if (funnelType === FunnelTypes.Sell || funnelType === FunnelTypes.Consign) {
      garage = true;
    } else {
      garage = false;
    }
    setdisabledSubmitPickup(!garage ? true : newArr[0].isActive);
    setdisabledSubmitDelivery(
      funnelType === FunnelTypes.Consign ||
        (isDeliveryComplete && funnelType === FunnelTypes.Trade) ||
        (isDeliveryComplete && funnelType === FunnelTypes.Purchase)
        ? true
        : newArr[newArr.length - 1].isActive
    );
    if (
      funnelType === FunnelTypes.Consign ||
      (!newArr[0].isActive && !newArr[newArr.length - 2].isActive) ||
      (newArr[0].isActive && !newArr[newArr.length - 2].isActive)
    ) {
      setDisabledSellDelivery(true);
    } else {
      setDisabledSellDelivery(false);
    }
    setlist(cloneDeep(newArr));
  }, [
    getDeliveryStatus,
    item?.orderFunnel?.orderFunnelAddress,
    item?.orderFunnel?.orderDeliveryAddress,
  ]);

  const getStep = (isItSell: any) => {
    if (isItSell) {
      return item?.pipeLineDealStatus?.garagePipelineStatusId === 4;
    }
    return item?.pipeLineDealStatus?.garagePipelineStatusId === 5;
  };
  const deliveryCloseModal = () => {
    dispatch(PipeLineActions.getDeliveryAddressSuccess(null));

    setVisible(false);
    dispatch(PipeLineActions.getDeliveryAddressSuccess(null));
  };
  const changeStep = () => {
    let newItem = {
      ...item,
      type:
        funnelType === FunnelTypes.Sell || funnelType === FunnelTypes.Consign
          ? PipeLineType.Garage
          : PipeLineType.InProcess,
      pipeLineDealStatus: {
        ...item.pipeLineDealStatus,
        garagePipelineStatusId: funnelType === FunnelTypes.Sell ? 5 : 6,
      },
      garageItem: {
        ...item.garageItem,
        garageStatusId: funnelType === FunnelTypes.Sell ? 5 : 6,
      },
    };
    if (list.length) {
      dispatch(
        PipeLineActions.updatePipeLineRequest(
          newItem,
          {},
          {
            InProcessGarage:
              funnelType === FunnelTypes.Sell ||
              funnelType === FunnelTypes.Consign
                ? false
                : true,
          },
          () => {
            setLoading(false);
          },
          {}
        )
      );
    }
  };
  useEffect(() => {
    let payload = {
      pipeLineDealStatusId:
        funnelType === FunnelTypes.Consign
          ? item?.pipeLineDealStatus?.linkPipelineDealsStatusId
          : item?.pipeLineDealStatusId,
      deliveryStatusType:
        funnelType === FunnelTypes.Consign ? PipeLineType.Garage : type,
    };

    dispatch(PipeLineActions.getDeliveryStatusRequest(getPayload));
    dispatch(PipeLineActions.getPickDeliveryDetailsRequest(payload));
  }, []);

  const getDisableCheck = (index: any) => {
    if (user?.roleId === UserRole?.venddealler) {
      let sell = index === 0 || index === list.length - 1;
      let consign =
        index === 0 ||
        index === 2 ||
        index === 3 ||
        index === 4 ||
        index === list.length - 1;
      let inprocess = index === 0 || index === 1 || index === list.length - 1;
      return funnelType === FunnelTypes.Sell
        ? sell
        : funnelType === FunnelTypes.Consign
        ? consign
        : inprocess;
    } else {
      return true;
    }
  };

  const closeModal = () => {
    setVisible(false);
  };

  const onPressCheckDelivery = (pressedItem: any, index: any) => {
    let eventName =
      funnelType === FunnelTypes.Sell
        ? 'Service Arrival'
        : index === 0
        ? 'Picked Up'
        : index === 1
        ? 'Inspected'
        : index === 2
        ? 'Certified'
        : index === 3
        ? 'Cleaned Up'
        : index === 4
        ? 'Out For Delivery'
        : 'Delivered';
    setEventName(eventName);
    setSelectedItem(pressedItem);
    if (pressedItem?.isActive) {
      return;
    }
    if (getDisableCheck(index)) {
      if (
        (funnelType === FunnelTypes.Purchase ||
          funnelType === FunnelTypes.Trade) &&
        (index === 0 || index === 1)
      ) {
        catchError(
          'Please use the Consign Deal of this vehicle for the completion of these checks'
        );
      }

      if (
        ((funnelType === FunnelTypes.Sell &&
          item?.garageItem?.garageStatusId < 4) ||
          funnelType === FunnelTypes.Consign) &&
        index === 0
      ) {
        catchError('Please complete Pickup Checklist first to check this');
      }
      if (
        (funnelType === FunnelTypes.Sell &&
          item?.garageItem?.garageStatusId < 4 &&
          index === 2) ||
        ((funnelType === FunnelTypes.Purchase ||
          funnelType === FunnelTypes.Trade) &&
          user?.roleId === UserRole?.venddealler &&
          index === 5)
      ) {
        catchError('Please complete Delivery Checklist first to check this');
      }
      if (
        (funnelType === FunnelTypes.Sell &&
          user?.roleId === UserRole?.venddor &&
          item?.garageItem?.garageStatusId < 4 &&
          index === 1) ||
        ((funnelType === FunnelTypes.Purchase ||
          funnelType === FunnelTypes.Trade) &&
          user?.roleId === UserRole?.venddor &&
          index === 5)
      ) {
        catchError("Venddor isn't able to complete that step");
      }
      if (
        funnelType === FunnelTypes.Consign &&
        user?.roleId === UserRole?.venddor &&
        (index === 1 ||
          index === 2 ||
          index === 3 ||
          index === 4 ||
          index === 5)
      ) {
        catchError("Venddor isn't able to complete that step");
      }
      if (
        funnelType === FunnelTypes.Consign &&
        user?.roleId === UserRole?.venddealler &&
        (index === 2 || index === 3 || index === 4 || index === 5)
      ) {
        catchError(
          'Please use the Purchase Deal of this vehicle for the completion of these checks'
        );
      }
      if (
        (funnelType === FunnelTypes.Purchase ||
          funnelType === FunnelTypes.Trade) &&
        user?.roleId === UserRole?.venddor &&
        (index === 1 || index === 2 || index === 3 || index === 4)
      ) {
        catchError("Venddor isn't able to complete that step");
      }

      return;
    }
    let lastSelected = 0;
    list?.map((item, index) => {
      if (item?.id === pressedItem?.id) {
        if (lastSelected === index) {
          item.checked = true;
          if (
            item?.isActive === false &&
            !isDeliveryComplete &&
            !isTradeComplete
          ) {
            setConfirmationModal(true);
          }
        }
      }
      if (item?.isActive) {
        lastSelected++;
      }
      return;
    });
  };

  const statusChaneRequest = () => {
    let lastSelected = 0;
    const newArr = list?.map((item, index) => {
      if (item?.id === selectedItem?.id) {
        if (lastSelected === index) {
          item.checked = true;
          if (!item?.isActive) {
            setConfirmationModal(false);
            onStatusChange(item);
          }
        }
      }
      if (item?.isActive) {
        lastSelected++;
      }
      return item;
    });
    setlist(newArr);
  };

  const onStatusChange = (status: any) => {
    let statusId =
      funnelType === FunnelTypes.Consign
        ? item?.pipeLineDealStatusId
        : list[0].pipeLineDealStatusId;
    let linkedId =
      funnelType === FunnelTypes.Consign
        ? item?.pipeLineDealStatus?.linkPipelineDealsStatusId
        : list[0].inProcessPipeLineDealStatusId;
    let payload = {
      PipeLineDealStatusId: statusId,
      CompletedDate: currentDate(),
      DeliveryStatusId: status?.id,
      inProcessPipeLineDealStatusId:
        funnelType === FunnelTypes.Sell ? null : linkedId,
    };

    let type =
      status?.id === 4
        ? NotificationType?.TradePurcchaseVenddealerPickedup
        : status?.id === 5
        ? NotificationType?.TradePurcchaseVenddealerPassedDeal
        : status?.id === 6
        ? NotificationType?.TradePurcchaseVenddealerCertifiedDeal
        : status?.id === 7
        ? NotificationType?.TradePurcchaseVenddealerDetailedDeal
        : status?.id === 8
        ? NotificationType?.TradePurcchaseOutForDelivery
        : NotificationType?.TradePurcchaseDelivered;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      item,
      type,
      true
    );

    dispatch(
      VehicleActions.changeCheckListStatusRequest(
        payload,
        getPayload,
        onSucces,
        notification
      )
    );
  };

  const onSucces = () => {};

  const HomeRow = ({style, title, id = 1, onPressDelivery}: any) => {
    let address = item?.orderFunnel?.orderDetailUserAddress?.length
      ? item?.orderFunnel?.orderDetailUserAddress[0]
      : item?.orderFunnel?.orderFunnelAddress;

    let deliveryAddress =
      item?.orderFunnel?.orderDeliveryAddress &&
      item?.orderFunnel?.orderDeliveryAddress;
    return (
      <TouchableOpacity
        disabled={id === 1 ? disabledSubmitPickup : disabledSubmitDelivery}
        onPress={onPressDelivery}
        style={[styles.addressView, style]}>
        <View style={styles.innerViewHome}>
          <Text style={styles.addressHeading}>{title}</Text>
          {id === 2 ? (
            <View>
              {!isItSell ? (
                <View>
                  <BlurImage
                    style={[styles.imageBlur]}
                    blurRadius={from === 'consign' ? 6 : 0}
                    source={{
                      uri:
                        funnelType === FunnelTypes.Consign
                          ? addressDetails?.memberImageUrl
                            ? addressDetails?.memberImageUrl
                            : ImagePlaceHolder?.placeHolderUser
                          : selectedPipelineMember?.profilePicture
                          ? selectedPipelineMember?.profilePicture
                          : ImagePlaceHolder?.placeHolderUser,
                    }}
                  />
                  <Image
                    circular
                    size={responsiveFontSize(4)}
                    placeHolderType={'User'}
                    source={{
                      uri:
                        funnelType === FunnelTypes.Consign
                          ? addressDetails?.muverImageUrl
                            ? addressDetails?.muverImageUrl
                            : ImagePlaceHolder?.placeHolderUser
                          : user?.roleId === UserRole?.venddor
                          ? user?.imageUrl
                          : item?.assignedUser?.imageUrl
                          ? item?.assignedUser?.imageUrl
                          : '',
                    }}
                  />
                </View>
              ) : (
                <Image
                  circular
                  size={responsiveFontSize(4.8)}
                  placeHolderType={'User'}
                  loaderType={'None'}
                  source={require('../../Images/logo.png')}
                  // // TODO: why inline require?
                />
              )}
              {from === 'MuverConsign' && (
                <Image
                  circular
                  size={responsiveFontSize(4)}
                  placeHolderType={'User'}
                  source={{uri: user?.imageUrl ? user?.imageUrl : ''}}
                />
              )}
            </View>
          ) : (
            <View>
              <BlurImage
                style={[styles.imageBlur]}
                blurRadius={from === PipeLineType.InProcess ? 6 : 0}
                source={{
                  uri:
                    funnelType !== FunnelTypes.Consign
                      ? addressDetails?.memberImageUrl
                        ? addressDetails?.memberImageUrl
                        : ImagePlaceHolder?.placeHolderUser
                      : user.roleId === UserRole?.venddor
                      ? user?.imageUrl
                        ? user?.imageUrl
                        : ImagePlaceHolder?.placeHolderUser
                      : item?.assignedUser?.imageUrl
                      ? item?.assignedUser?.imageUrl
                      : ImagePlaceHolder?.placeHolderUser,
                }}
              />
              <Image
                circular
                size={responsiveFontSize(4)}
                placeHolderType={'User'}
                source={{
                  uri:
                    funnelType !== FunnelTypes.Consign
                      ? addressDetails?.muverImageUrl
                        ? addressDetails?.muverImageUrl
                        : ''
                      : selectedPipelineMember?.profilePicture
                      ? selectedPipelineMember?.profilePicture
                      : '',
                }}
              />
            </View>
          )}
        </View>
        {id === 1 && funnelType === FunnelTypes.Consign && (
          <Text style={styles.address}>
            {address?.street} {address?.city} {address?.province},{' '}
            {address?.postalCode}
          </Text>
        )}
        {id === 2 && funnelType === FunnelTypes.Consign && (
          <Text style={styles.address}>
            {addressDetails?.street} {addressDetails?.city}{' '}
            {addressDetails?.province}, {addressDetails?.postalCode}
          </Text>
        )}
        {id === 2 &&
          (funnelType === FunnelTypes.Purchase ||
            funnelType === FunnelTypes.Trade) && (
            <Text style={styles.address}>
              {deliveryAddress?.street} {deliveryAddress?.city}{' '}
              {deliveryAddress?.province}, {deliveryAddress?.postalCode}
            </Text>
          )}
        {id === 1 &&
          (funnelType === FunnelTypes.Purchase ||
            funnelType === FunnelTypes.Trade) && (
            <Text style={styles.address}>
              {addressDetails?.street} {addressDetails?.city}{' '}
              {addressDetails?.province}, {addressDetails?.postalCode}
            </Text>
          )}
        {id === 1 && funnelType === FunnelTypes.Sell && (
          <Text style={styles.address}>
            {address?.street} {address?.city} {address?.province},{' '}
            {address?.postalCode}
          </Text>
        )}
        {id === 2 && funnelType === FunnelTypes.Sell && deliveryAddress && (
          <Text style={styles.address}>
            {deliveryAddress?.street} {deliveryAddress?.city}{' '}
            {deliveryAddress?.province}
            {deliveryAddress?.postalCode
              ? ', ' + deliveryAddress?.postalCode
              : ''}
          </Text>
        )}
        {id === 1 && funnelType === FunnelTypes.Sell && (
          <Text style={styles.address}>{`${
            item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
              ? newDateFormat(
                  item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
                )
              : newDateFormat(new Date())
          } ${'  '}${
            item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType
              ? item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType === 1
                ? 'Morning'
                : item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType === 2
                ? 'Midday'
                : 'Evening'
              : ' '
          }`}</Text>
        )}
        {id === 2 && funnelType === FunnelTypes.Sell && (
          <Text style={styles.address}>{`${
            item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
              ? newDateFormat(
                  item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
                )
              : newDateFormat(new Date())
          } ${'  '}${
            item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType
              ? item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType === 1
                ? 'Morning'
                : item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType === 2
                ? 'Midday'
                : 'Evening'
              : ' '
          }`}</Text>
        )}

        {id === 1 && funnelType === FunnelTypes.Consign && (
          <Text style={styles.address}>{`${
            item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
              ? newDateFormat(
                  item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
                )
              : newDateFormat(new Date())
          } ${'  '}${
            item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType
              ? item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType === 1
                ? 'Morning'
                : item?.orderFunnel?.orderFunnelAddress?.pickUpTimeType === 2
                ? 'Midday'
                : 'Evening'
              : ' '
          }`}</Text>
        )}

        {id === 2 && funnelType === FunnelTypes.Consign && (
          <Text style={styles.address}>{`${
            addressDetails?.pickupDeliveryDate
              ? newDateFormat(addressDetails?.pickupDeliveryDate)
              : newDateFormat(new Date())
          } ${'  '}${
            addressDetails?.pickUpTimeType
              ? addressDetails?.pickUpTimeType === 1
                ? 'Morning'
                : addressDetails?.pickUpTimeType === 2
                ? 'Midday'
                : 'Evening'
              : ' '
          }`}</Text>
        )}

        {id === 1 &&
          (funnelType === FunnelTypes.Purchase ||
            funnelType === FunnelTypes.Trade) && (
            <Text style={styles.address}>{`${
              addressDetails?.pickupDeliveryDate
                ? newDateFormat(addressDetails?.pickupDeliveryDate)
                : newDateFormat(new Date())
            } ${'  '}${
              addressDetails?.pickUpTimeType
                ? addressDetails?.pickUpTimeType === 1
                  ? 'Morning'
                  : addressDetails?.pickUpTimeType === 2
                  ? 'Midday'
                  : 'Evening'
                : ' '
            }`}</Text>
          )}

        {id === 2 &&
          (funnelType === FunnelTypes.Purchase ||
            funnelType === FunnelTypes.Trade) && (
            <Text style={styles.address}>{`${
              item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
                ? newDateFormat(
                    item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
                  )
                : newDateFormat(new Date())
            } ${'  '}${
              item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType
                ? item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType === 1
                  ? 'Morning'
                  : item?.orderFunnel?.orderDeliveryAddress?.pickUpTimeType ===
                    2
                  ? 'Midday'
                  : 'Evening'
                : ' '
            }`}</Text>
          )}
      </TouchableOpacity>
    );
  };
  const renderItem = ({item, index}: any) => {
    let PickUpCheck = item?.isActive ? Check : UnCheck;
    let Line = item?.isActive ? LineSmall : DotsSmall;
    return (
      <View style={styles.itemContainer}>
        <View style={styles.bottomView}>
          <Text style={styles.headingItem}>{item?.name}</Text>
          {item?.completedDate &&
            currentDate(item?.completedDate).year() !== 1 && (
              <Text style={styles.address}>
                {dateFormat(item?.completedDate)}
              </Text>
            )}
        </View>
        <View>
          <TouchableOpacity
            onPress={() => {
              onPressCheckDelivery(item, index);
            }}>
            <PickUpCheck
              width={responsiveFontSize(3)}
              height={responsiveFontSize(3)}
              fill={Colors.white}
            />
          </TouchableOpacity>
          {list?.length - 1 !== index && (
            <Line
              width={responsiveFontSize(3)}
              height={responsiveFontSize(5)}
              fill={Colors.white}
            />
          )}
        </View>
      </View>
    );
  };
  const onSuccessGarage = (item: any) => {
    setLoading(false);
    dispatch(VehicleActions.addVehicleField(item, true));
    setTimeout(() => {
      goToDamageDeclaration('trade');
    }, 500);
  };

  const goToDamageDeclaration = (isDelivery: any) => {
    navigation.navigate(ROUTE.VehicleModal, {
      screen: ROUTE.AddVehicleStep5DamageDeclaration,
      params: {
        roleId: user?.roleId,
        getPayload: getPayload,
        statusId:
          funnelType === FunnelTypes.Consign
            ? item?.pipeLineDealStatusId
            : funnelType === FunnelTypes.Sell
            ? item?.pipeLineDealStatusId
            : list[0].pipeLineDealStatusId,
        linkedId:
          funnelType === FunnelTypes.Consign
            ? item?.pipeLineDealStatus?.linkPipelineDealsStatusId
            : list[0].inProcessPipeLineDealStatusId,
        flowType: Flow_Type.checkList,
        checkListType:
          isDelivery === 'trade'
            ? Flow_Type.tradeCheckList
            : isDelivery === 'delivery'
            ? Flow_Type.deliveryCheckList
            : Flow_Type.pickUpCheckList,
        funnelId: item?.orderFunnel?.orderFunnelId,
        isDeliveryComplete:
          item?.orderFunnel?.orderDeliveryAddress?.attribute01 === true ||
          item?.orderFunnel?.orderDeliveryAddress?.attribute01 === false
            ? true
            : false,
        pipeLineItem: item,
        disabled:
          isDelivery === 'trade'
            ? isTradeComplete
            : isDelivery === 'delivery'
            ? disabledSubmitDelivery
            : disabledSubmitPickup,
      },
    });
  };

  const goToCheckList = (isDelivery: any) => {
    if (isDelivery === 'trade') {
      setLoading(true);
      dispatch(
        VehicleActions.getGarageItemRequest(
          funnelType === FunnelTypes.Purchase &&
            item?.orderFunnel?.tradeInGarageId != null
            ? item?.orderFunnel?.tradeInGarageId
            : item?.orderFunnel?.garageId,
          onSuccessGarage
        )
      );
    } else {
      dispatch(VehicleActions.addVehicleField(item?.garageItem, true));

      goToDamageDeclaration(isDelivery);
    }
    setTimeout(() => {
      dispatch(VehicleActions.addVehicleFromRequest(ROUTE.MUVERPIPELINEGARAGE));
    }, 1);
  };

  const goToDeliveryCheckList = () => {
    goToCheckList('delivery');
  };

  const goToPickUpCheckList = () => {
    goToCheckList(false);
  };
  const goToTradeCheckList = () => {
    goToCheckList('trade');
  };

  const updateOwnerShip = () => {
    let isTradaIn =
      item?.orderFunnel?.tradeInGarageId != null &&
      funnelType === FunnelTypes.Purchase;

    let payload = {
      PipelineDetailId: item?.id,
      GarageId: isTradaIn
        ? item?.orderFunnel?.tradeInGarageId
        : item?.orderFunnel?.garageId,
    };

    setChangeOwnerShipDisabled(true);
    setLoading(true);
    let newItem = {
      ...item,
      type:
        funnelType === FunnelTypes.Sell || funnelType === FunnelTypes.Consign
          ? PipeLineType.Garage
          : PipeLineType.InProcess,
      pipeLineDealStatus: {
        ...item.pipeLineDealStatus,
        garagePipelineStatusId: funnelType === FunnelTypes.Sell ? 5 : 6,
      },
      garageItem: {
        ...item.garageItem,
        garageStatusId: funnelType === FunnelTypes.Sell ? 5 : 6,
      },
    };
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      item,
      NotificationType.TradePurcchaseOwnerShipTranfer,
      true
    );

    dispatch(
      PipeLineActions.updateOwnerShipRequest(
        payload,
        newItem,
        onSuccess,
        notification
      )
    );
  };
  const onSuccess = () => {
    catchError('Vehicle ownership updated successfully', Toast_Types.success);
    changeStep();
  };

  const isEnabled = () => {
    let funnelTypeId = item?.orderFunnel?.orderFunnelTypeId;
    let step = item?.pipeLineDealStatus?.garagePipelineStatusId;
    if (
      user?.roleId === UserRole?.venddealler ||
      user?.roleId === UserRole?.venddor
    ) {
      if (funnelTypeId === FunnelTypes.Purchase) {
        if (
          (isDeliveryComplete && step <= 5 && isTradeComplete) ||
          (isDeliveryComplete &&
            step <= 5 &&
            !item?.orderFunnel?.tradeInGarageId)
        ) {
          return true;
        } else {
          return false;
        }
      }
      if (funnelTypeId === FunnelTypes.Sell) {
        if (deliveryChecked && item?.garageItem?.garageStatusId < 5) {
          return true;
        } else {
          return false;
        }
      }
      if (funnelTypeId === FunnelTypes.Consign) {
        if (step <= 5 && deliveryChecked) {
          return true;
        } else {
          return false;
        }
      }
      if (funnelTypeId === FunnelTypes.Trade) {
        if (
          (!item?.orderFunnel?.tradeInGarageId &&
            isDeliveryComplete &&
            isTradeComplete &&
            step <= 5) ||
          (item?.orderFunnel?.tradeInGarageId &&
            isTradeComplete &&
            isDeliveryComplete &&
            step <= 5)
        ) {
          return true;
        } else {
          return false;
        }
      }
    } else {
      return false;
    }
  };
  return (
    <View style={styles.addressViewCheckList}>
      <Modal visible={confirmationModal}>
        <ConfirmationModal
          closeModal={() => setConfirmationModal(false)}
          onPressYes={() => statusChaneRequest()}
          title={
            'Are you sure you want to advance the process to ' +
            eventName +
            ' ?'
          }
        />
      </Modal>
      <HomeRow
        id={1}
        title={'Pick Up Details'}
        style={styles.homeRow}
        onPressDelivery={() => onPressDelivery(1)}
      />
      <HomeRow
        id={2}
        title={'Delivery details'}
        style={styles.homeRow}
        onPressDelivery={() => onPressDelivery(2)}
      />
      {loading || (getDeliveryStatus?.loading && list.length === 0) ? (
        <Loader
          style={styles.container}
          fullScreen={loading}
          loading={loading || getDeliveryStatus?.loading}
        />
      ) : (
        <>
          {getDeliveryStatus?.loading ? (
            <Loader
              style={styles.container}
              fullScreen
              type="positionAbsolute"
              loading={getDeliveryStatus?.loading}
            />
          ) : null}
          <TouchableOpacity
            disabled={
              funnelType === FunnelTypes.Purchase ||
              funnelType === FunnelTypes.Trade
                ? true
                : false
            }
            style={[
              styles.vehicleCheckList,
              {
                opacity:
                  funnelType === FunnelTypes.Purchase ||
                  funnelType === FunnelTypes.Trade
                    ? 0.5
                    : 1,
              },
            ]}
            onPress={goToPickUpCheckList}>
            <Text style={styles.headingRow}>PickUp Checklist</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={disabledSellDelivery}
            style={[
              styles.vehicleCheckList,
              {
                opacity: disabledSellDelivery ? 0.5 : 1,
              },
            ]}
            onPress={goToDeliveryCheckList}>
            <Text style={styles.headingRow}>Delivery Checklist</Text>
          </TouchableOpacity>
          {item?.orderFunnel?.tradeInGarageId && (
            <TouchableOpacity
              disabled={!isDeliveryComplete}
              style={[
                styles.vehicleCheckList,
                {opacity: !isDeliveryComplete ? 0.5 : 1},
              ]}
              onPress={goToTradeCheckList}>
              <Text style={styles.headingRow}>Trade Checklist</Text>
            </TouchableOpacity>
          )}
          <FlatList
            style={styles.container}
            showsVerticalScrollIndicator={false}
            scrollEnabled={false}
            data={list}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
          />
        </>
      )}
      {(funnelType === FunnelTypes.Purchase ||
        funnelType === FunnelTypes.Trade) && (
        <View style={styles.dateRow}>
          <Text style={styles.dateText}>Deal Funded Date :</Text>
          <Text style={[styles.dateText]}>
            {' ' +
              newDateFormat(
                item?.pipeLineDealStatus?.cashFundedDate
                  ? item?.pipeLineDealStatus?.cashFundedDate
                  : new Date()
              )}
          </Text>
        </View>
      )}
      {isEnabled() && (
        <Button
          disabled={changeOwnerShipDisabled}
          onPress={
            (item?.orderFunnel?.tradeInGarageId &&
              funnelType === FunnelTypes.Purchase) ||
            (funnelType !== FunnelTypes.Purchase &&
              funnelType !== FunnelTypes.Consign) ||
            (funnelType === FunnelTypes.Consign &&
              !item?.orderFunnel?.tradeInGarageId)
              ? updateOwnerShip
              : changeStep
          }
          title={
            (item?.orderFunnel?.tradeInGarageId &&
              funnelType === FunnelTypes.Purchase) ||
            (funnelType !== FunnelTypes.Purchase &&
              funnelType !== FunnelTypes.Consign) ||
            (funnelType === FunnelTypes.Consign &&
              !item?.orderFunnel?.tradeInGarageId)
              ? 'CHANGE OWNERSHIP'
              : 'AfterSales'
          }
          style={styles.closeBtn}
        />
      )}
      <Modal visible={visible} closeModal={closeModal}>
        <PipeLineDeliveryAddress
          item={item}
          closeModal={deliveryCloseModal}
          funnelType={funnelType}
          addressDetails={item?.orderFunnel?.orderDeliveryAddress}
          id={id}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    marginTop: responsiveHeight(7),
  },
  addressViewCheckList: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  homeRow: {backgroundColor: Colors.tabBarColor},
  checkViewStep2: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 1,
  },
  headingItem: {
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  dateRow: {
    flexDirection: 'row',
    marginTop: responsiveWidth(6),
    width: responsiveWidth(81),
    alignSelf: 'center',
  },
  dateText: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
  },
  editAbleDate: {
    color: Colors.primaryButtonLight,
    marginLeft: responsiveWidth(2),
  },
  closeBtn: {
    width: responsiveWidth(85),
    alignSelf: 'center',
    marginLeft: responsiveWidth(4),
    marginTop: responsiveHeight(7),
    height: responsiveHeight(6),
  },

  bottomText: {
    fontSize: FONT_SIZE.ls,
    color: Colors.white,
    alignSelf: 'center',
    marginBottom: responsiveHeight(5),
    width: responsiveWidth(93),
    textAlign: 'right',
  },
  bottomView: {
    paddingHorizontal: responsiveWidth(5),
    width: responsiveWidth(85),
  },
  address: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    lineHeight: responsiveHeight(3),
  },

  itemContainer: {
    flexDirection: 'row',
  },
  vehicleCheckList: {
    backgroundColor: Colors.primaryLightOrange,
    width: responsiveWidth(100),
    marginTop: responsiveHeight(0.5),
  },
  headingRow: {
    padding: responsiveHeight(2.5),
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  loader: {
    position: 'absolute',
    height: '100%',
    zIndex: 10,
    width: responsiveWidth(100),
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.6)',
  },
  innerViewHome: {
    height: responsiveHeight(6),
    flexDirection: 'row',
    width: responsiveWidth(90),
    justifyContent: 'space-between',
  },
  addressView: {
    width: responsiveWidth(100),
    ...BORDERRADIUS,
    paddingVertical: responsiveFontSize(2),
    paddingHorizontal: responsiveFontSize(2),
    marginTop: responsiveHeight(0.5),
    alignItems: 'flex-start',
    backgroundColor: Colors.primaryLight,
    borderRadius: 3,
  },
  addressHeading: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(1.5),
    textTransform: 'uppercase',
    color: Colors.white,
  },
  imageHome: {
    position: 'absolute',
    right: responsiveWidth(6),
    zIndex: 1,
  },

  imageBlur: {
    position: 'absolute',
    right: responsiveWidth(6),
    zIndex: 1,
    height: responsiveFontSize(4),
    borderRadius: responsiveFontSize(4 / 2),
    backgroundColor: Colors.darkGray,
    width: responsiveFontSize(4),
  },
});

export default PipeLineCheckList;
