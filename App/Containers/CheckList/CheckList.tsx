import {cloneDeep} from '../../Utilities';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  DigiSign,
  Header,
  Loader,
  MiddleText,
} from '../../Components';
import {setNotificationPayload} from '../../Utilities/notification-handler';

import MilagePicker from '../../Components/MilagePicker/MilagePicker';
import MultiLineTextInput from '../../Components/MultiLineTextInput/MultiLineTextInput';
import NavigationButton from '../../Components/NavigationButton/NavigationButton';
import {
  currentDate,
  DeliveryAttributesList,
  Flow_Type,
  FONT_SIZE,
  FunnelTypes,
  NotificationType,
  PickUpAttributesList,
  PipeLineType,
  UserRole,
} from '../../Constants';
import {PipeLineActions, VehicleActions} from '../../Constants/ActionNames';
import {Check} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {sendNotification} from '../../Sagas/VehicleSaga';
import {Colors, Fonts} from '../../Themes';
import {catchError, checkIfEmpty, getImageNameFromUri} from '../../Utilities';
import AttributeList from './list/checkListAttributes';

const CheckList = ({navigation, route}: any) => {
  const funnelId = route?.params?.funnelId;

  const isDeliveryComplete = route?.params?.isDeliveryComplete;
  const pipeLineItem = route?.params?.pipeLineItem;
  const checkListType = route?.params?.checkListType;
  const statusId = route?.params?.statusId;
  const linkedId = route?.params?.linkedId;
  const roleId = route?.params?.roleId;
  const disabled = route?.params?.disabled;
  const getPayload = route?.params?.getPayload;
  const scrollRef: any = useRef<ScrollView>(null);
  const dispatch = useDispatch();
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const vehicle_Data = useSelector(
    (state: IState) => state.vehicle.vehicle_Data
  );
  const saveCheckList = useSelector(
    (state: IState) => state.vehicle.saveCheckList
  );
  const getCheckListData = useSelector(
    (state: IState) => state.vehicle.getCheckListData
  );
  const getDeliveryAddress = useSelector(
    (state: IState) => state.pipeline.getDeliveryAddress
  );

  const user = useSelector((state: IState) => state.user.user);
  const member = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );
  const [haveMemberSignature, sethaveMemberSignature] = useState(false);
  const [haveVenddorSignature, sethaveVenddorSignature] = useState(false);
  const [funnelType, setFunnelType] = useState(
    pipeLineItem?.orderFunnel?.orderFunnelTypeId
  );
  const [isSellDeliveryCase, setisSellDeliveryCase] = useState(
    checkListType === Flow_Type.deliveryCheckList &&
      funnelType === FunnelTypes.Sell
  );
  const signature = useRef({
    member: '',
    venddor: '',
  });
  const userSignatures = useRef([]);
  const [notes, setnotes] = useState('');
  const [list, setlist] = useState([]);
  const [signatureLoading, setsignatureLoading] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const milage = useRef('');
  const refRBSheet: any = useRef(null);
  const milageUnit: any = useRef('KMS');
  const getStep = () => {
    setFunnelType(pipeLineItem?.orderFunnel?.orderFunnelTypeId);
    let isItSell = funnelType === FunnelTypes.Sell;
    if (isItSell) {
      return checkListType === Flow_Type.pickUpCheckList ? 1 : 3;
    } else {
      return checkListType === Flow_Type.pickUpCheckList ? 4 : 9;
    }
  };

  useEffect(() => {
    if (isSellDeliveryCase) {
      sethaveMemberSignature(true);
    }
    if (checkListType === Flow_Type.deliveryCheckList) {
      dispatch(VehicleActions.setIsDeliveryCheck(false));

      setlist(cloneDeep(DeliveryAttributesList));
    } else {
      setlist(cloneDeep(PickUpAttributesList));
    }
    populateData(getDeliveryAddress?.data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getDeliveryAddress?.data]);

  const goToNextScreen = async () => {
    let payload = {
      attribute01: false,
      attribute02: false,
      attribute03: false,
      attribute04: false,
      attribute05: false,
      attribute06: false,
      attribute07: false,
      attribute08: false,
      funnelid: funnelId,
      addressType: pipeLineItem?.orderFunnel?.tradeInGarageId
        ? checkListType === Flow_Type.deliveryCheckList
          ? 2
          : 1
        : checkListType === Flow_Type.pickUpCheckList
        ? 1
        : 2,

      note: '',
      isDeliveryCheckList: true,
      deliveryType: pipeLineItem?.orderFunnel?.tradeInGarageId
        ? checkListType === Flow_Type.deliveryCheckList
          ? 2
          : 1
        : checkListType === Flow_Type.pickUpCheckList
        ? 1
        : 2,
      orderDetailUserAddressId:
        getDeliveryAddress?.data?.orderDetailUserAddressId &&
        getDeliveryAddress?.data?.orderDetailUserAddressId,
    };
    list.forEach((element) => {
      if (element.checked) {
        payload[element.attributeName] = true;
      }
    });
    if (checkIfEmpty('' + milage?.current, 'Please input mileage!')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }
    if (('' + milage?.current).replace(/^\s+|\s+$/g, '') === '0') {
      catchError("Mileage can't be zero. Please input mileage!");
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (!milageUnit?.current) {
      catchError('Kindly select mileage unit');
      return;
    }

    if (!isSellDeliveryCase) {
      if (
        checkIfEmpty(
          signature.current.member?.replace(/,/g, ''),
          'Please input Member signature'
        )
      ) {
        return;
      }
    }

    if (
      checkIfEmpty(
        signature.current.venddor?.replace(/,/g, ''),
        `Please input ${
          roleId === UserRole?.venddealler
            ? 'VENDEALER'
            : roleId === UserRole?.venddor
            ? 'VENDDOR'
            : ''
        } Venddor signature`
      )
    ) {
      return;
    }

    payload.note = notes;
    payload.milage = ('' + milage?.current)?.replace(/,/g, '');
    payload.milageUnit = milageUnit?.current;

    setisLoading(true);

    payload = await getUserSignatures(payload);
    if (funnelType !== FunnelTypes.Sell) {
      if (checkListType === Flow_Type.deliveryCheckList) {
        let newItem = {
          ...pipeLineItem,
          orderFunnel: {
            ...pipeLineItem?.orderFunnel,
            orderDeliveryAddress: {
              ...pipeLineItem?.orderFunnel?.orderDeliveryAddress,
              ...payload,
            },
          },
        };
        let type =
          getStep() === 4
            ? NotificationType.TradePurcchaseVenddealerPickedup
            : NotificationType.TradePurcchaseDelivered;
        let notification = setNotificationPayload(
          user,
          pipeLineDetailInProcess?.data?.member,
          pipeLineItem,
          type,
          true
        );
        if (pipeLineItem?.orderFunnel?.tradeInGarageId != null) {
        } else {
          sendNotification(notification.notification1);
          sendNotification(notification.notification2);
        }

        dispatch(PipeLineActions.pipeLineDetailsInprocessUpdate(newItem));
      }
      if (checkListType === Flow_Type.tradeCheckList) {
        let newItem = {
          ...pipeLineItem,
          orderFunnel: {
            ...pipeLineItem?.orderFunnel,
            orderFunnelAddress: {
              ...pipeLineItem?.orderFunnel?.orderFunnelAddress,
              ...payload,
            },
          },
        };
        dispatch(PipeLineActions.pipeLineDetailsInprocessUpdate(newItem));
      }
    }

    dispatch(VehicleActions.saveCheckListRequest(payload, onCheckPointSaved));
    setisLoading(false);
  };

  const getUserSignatures = async (payLoad) => {
    payLoad.userSignatures = userSignatures?.current;

    if (payLoad.userSignatures && payLoad.userSignatures?.length) {
      payLoad.userSignatures[0].signature = await uploadImage(
        payLoad.userSignatures[0]?.signature
      );

      if (payLoad.userSignatures?.length > 1) {
        payLoad.userSignatures[1].signature = await uploadImage(
          payLoad.userSignatures[1]?.signature
        );
      }
    }

    return payLoad;
  };

  const onCheckPointSaved = () => {
    if (!isDeliveryComplete && pipeLineItem?.orderFunnel?.tradeInGarageId) {
      dispatch(VehicleActions.setIsDeliveryCheck(true));
      onChangedStatus();

      return;
    }

    let payload = {
      PipeLineDealStatusId: statusId,
      CompletedDate: currentDate(),
      DeliveryStatusId: getStep(),
      inProcessPipeLineDealStatusId:
        funnelType === FunnelTypes.Sell ? null : linkedId,
      id: 0,
      // pipeLineItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Sell ? 1 : 9,
    };
    let type =
      getStep() === 4
        ? NotificationType.TradePurcchaseVenddealerPickedup
        : NotificationType.TradePurcchaseDelivered;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      pipeLineItem,
      type,
      true
    );
    if (
      (funnelType === FunnelTypes.Purchase ||
        funnelType === FunnelTypes.Trade) &&
      Flow_Type.deliveryCheckList &&
      !pipeLineItem?.orderFunnel?.tradeInGarageId
    ) {
      changeStep();
    }
    dispatch(
      VehicleActions.changeCheckListStatusRequest(
        payload,
        getPayload,
        onChangedStatus,
        funnelType === FunnelTypes.Sell || funnelType === FunnelTypes.Consign
          ? {}
          : notification
      )
    );
  };
  const changeStep = () => {
    let newItem = {
      ...pipeLineItem,
      type: PipeLineType.InProcess,
      pipeLineDealStatus: {
        ...pipeLineItem.pipeLineDealStatus,
        garagePipelineStatusId: 6,
      },
      garageItem: {
        ...pipeLineItem.garageItem,
        garageStatusId: 6,
      },
    };

    dispatch(
      PipeLineActions.updatePipeLineRequest(
        newItem,
        {},
        {
          InProcessGarage: true,
        },
        () => {},
        {}
      )
    );
  };
  const onChangedStatus = () => {
    dispatch(VehicleActions.getCheckListDataSuccess({}));

    navigation.pop();
    navigation.pop();
  };

  const onCompleteSignaturePressed = () => {
    if (haveVenddorSignature) {
      sethaveVenddorSignature(false);
      sethaveMemberSignature(false);
      signature.current = {
        member: '',
        venddor: '',
      };
    }
    openRBSheet();
  };
  const openRBSheet = () => {
    refRBSheet.current.open();
  };
  const populateData = (data: any) => {
    let newList = cloneDeep(list);
    const newArr = newList?.map((item: any, index: any) => {
      try {
        if (data[`attribute0${index + 1}`]) {
          item.checked = true;
        }
      } catch (e) {}
      return item;
    });
    setlist(newArr);
    if (data?.milage) {
      milage.current = data?.milage;
    } else {
      milage.current = 0;
    }
    if (data?.milageUnit) {
      milageUnit.current = data.milageUnit;
    }
    data?.note && setnotes(data?.note);
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener(
      'beforeRemove',
      clearCheckListDataOnExit
    );

    return unsubscribe;
  }, []);
  const clearCheckListDataOnExit = () => {
    dispatch(PipeLineActions.getDeliveryAddressSuccess(null));
  };
  useEffect(() => {
    if (checkListType === Flow_Type.deliveryCheckList) {
      setlist(cloneDeep(DeliveryAttributesList));
    } else {
      setlist(cloneDeep(PickUpAttributesList));
    }
    let payload = {
      orderFunnelId: funnelId,
      type: pipeLineItem?.orderFunnel?.tradeInGarageId
        ? checkListType === Flow_Type.deliveryCheckList
          ? 2
          : 1
        : checkListType === Flow_Type.pickUpCheckList
        ? 1
        : 2,
    };
    dispatch(PipeLineActions.getDeliveryAddressRequest(payload));
    dispatch(VehicleActions.getCheckListDataRequest());
  }, []);

  const onMilageChange = (mlg: any) => {
    if (mlg) {
      milage.current = mlg;
    } else if (milage?.current?.length < 2) {
      milage.current = '';
    }
  };
  const onMilageUnitChange = (mlgUnit: any) => {
    milageUnit.current = mlgUnit;
  };

  const uploadImage = async (localImage: any) => {
    let image = getImageNameFromUri(localImage);
    const body = new FormData();
    const newFile = {
      uri: localImage,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);

    let response = await simpleImageUpload(body);

    return response?.result;
  };

  const onSaveSign = useCallback(
    async (sign) => {
      setsignatureLoading(true);
      setTimeout(() => {
        setsignatureLoading(false);
      }, 1);

      // let imageUrl = await uploadImage(sign);

      if (
        signature.current.member?.replace(/^\s+|\s+$/g, '') === '' &&
        !isSellDeliveryCase
      ) {
        sethaveMemberSignature(true);
        signature.current.member = sign;
        userSignatures.current.push({
          userId: member?.userId,
          userTypeId: 1,
          signatureType: 1,
          // signature: imageUrl,
          signature: sign,
          signatureTypeId: getDeliveryAddress?.data?.orderDetailUserAddressId,
        });
      } else {
        sethaveVenddorSignature(true);
        signature.current.venddor = sign;

        userSignatures.current.push({
          userId: user?.userId,
          userTypeId: user?.roleId,
          signatureType: 1,
          // signature: imageUrl,
          signature: sign,
          signatureTypeId: getDeliveryAddress?.data?.orderDetailUserAddressId,
        });

        onCloseSignature();
      }
    },

    // eslint-disable-next-line react-hooks/exhaustive-deps
    [haveMemberSignature, getDeliveryAddress]
  );

  const onCloseSignature = () => {
    refRBSheet.current.close();
  };

  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        style={{backgroundColor: Colors.primary}}
        loading={getCheckListData.loading || saveCheckList.loading || isLoading}
      />
      <Header onBackPress={navigation.goBack} muver={user?.connectedMuver} />
      <AvoideKeyBoard>
        <ScrollView
          nestedScrollEnabled={false}
          ref={scrollRef}
          showsVerticalScrollIndicator={false}>
          <View style={styles.inScroll}>
            <View style={styles.checkBoxListNameWrapper}>
              <Text style={styles.checkListType}>{`[${checkListType}]`}</Text>
              <MiddleText
                style={styles.vehicleName}
                size={1.5}
                text={`${vehicle_Data?.year} ${vehicle_Data?.makeName} ${vehicle_Data?.modelName}`}
                isBold
              />
            </View>
            <MiddleText
              style={styles.title}
              size={2.2}
              left
              text={`${checkListType} Checklist`}
              isBold
            />
            <MiddleText
              style={styles.description}
              size={1.3}
              text={
                'Please complete the checklist to ensure that the vehicle is as described and to minimize any costly surprises for Vendde or the vehicle’s next owner. '
              }
            />
            <AttributeList
              disabled={disabled}
              style={styles.attributeList}
              list={list}
            />
            <MultiLineTextInput
              heading={'NOTES'}
              value={notes}
              editable={!disabled}
              textInputStyle={styles.multiLineTextInput}
              style={styles.notes}
              showLength={true}
              headingStyle={styles.heading}
              containerStyle={styles.multiLineTextInputContainer}
              placeHolderText={
                'Describe the car’s condition, recent maintenance, why you’re selling, etc.'
              }
              onChangeText={setnotes}
              placeholderTextColor={Colors.placeHolder}
            />
            <MilagePicker
              defaultMileage={milage.current}
              defaultMileageUnit={milageUnit?.current}
              disabled={disabled}
              onMilageChange={onMilageChange}
              onMilageUnitChange={onMilageUnitChange}
            />
            <Button
              disabled={haveVenddorSignature || disabled}
              title={'Complete Signature'}
              onPress={onCompleteSignaturePressed}
              {...(haveVenddorSignature ? {Icon: Check} : null)}
              style={[
                styles.button,
                haveVenddorSignature && styles.signatureCompleted,
              ]}
            />
          </View>

          <NavigationButton
            onBackPressed={navigation.goBack}
            disabledNextButton={disabled}
            onNextPressed={goToNextScreen}
          />
        </ScrollView>
      </AvoideKeyBoard>

      <DigiSign
        loading={signatureLoading}
        ref={refRBSheet}
        backgroundColor={Colors.optionsView}
        title={`${
          haveMemberSignature
            ? roleId === UserRole?.venddealler
              ? 'VENDEALER'
              : 'VENDDOR'
            : 'MEMBER'
        }`}
        buttonTitle={`${haveMemberSignature ? 'Save & Continue' : 'Next'}`}
        onSaveSign={onSaveSign}
        onclose={onCloseSignature}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  checkBoxListNameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkListType: {
    color: Colors.lightYellow,
    fontSize: responsiveFontSize(1.5),
  },
  vehicleName: {
    marginVertical: 0,
    flex: 1,
    textAlign: 'left',
    marginLeft: '2%',
  },

  title: {
    marginTop: '3%',
  },
  heading: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  inScroll: {
    flex: 1,
    paddingBottom: responsiveHeight(5),
    width: '100%',
    paddingHorizontal: '5%',
  },

  description: {
    marginTop: 0,
    lineHeight: responsiveHeight(2.2),
    textAlign: 'left',
  },

  attributeList: {
    paddingVertical: responsiveHeight(3),
  },
  notes: {
    alignItems: 'flex-start',
    paddingTop: responsiveHeight(2),
    marginBottom: responsiveHeight(4),
  },
  multiLineTextInput: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryBorderColor,
    borderWidth: responsiveFontSize(0.05),
    color: Colors.darkText,
  },
  multiLineTextInputContainer: {
    minHeight: responsiveHeight(12),
  },

  button: {
    backgroundColor: Colors.lightOrange,
    marginTop: responsiveHeight(7),
    marginBottom: responsiveHeight(5),
  },
  signatureCompleted: {
    backgroundColor: 'transparent',
    borderWidth: responsiveFontSize(0.1),
    borderColor: Colors.primaryBorderColor,
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },
});

export default CheckList;
