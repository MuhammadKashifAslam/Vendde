import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View, ScrollView} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {CheckGreen, UnCheck} from '../../../Images/SVGIcons/SvgIcons';

import {
  Button,
  Header,
  CancelOrderRequest,
  CoSignModal,
  DigiSign,
  Loader,
  Modal,
  MultiLineTextInput,
  Row,
  TabBar,
} from '../../../Components';
import {
  FONT_SIZE,
  FunnelTypes,
  MODIFICATIONTYPES,
  newDateFormat,
  NotificationType,
  PAYMENTFREQUENCY,
  UserRole,
} from '../../../Constants';
import {
  PipeLineActions,
  ProtectionPlanActions,
} from '../../../Constants/ActionNames';
import {simpleImageUpload} from '../../../Sagas/UserSaga';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {catchError, getImageNameFromUri} from '../../../Utilities';
import Editable from './Editable';
import {setNotificationPayload} from '../../../Utilities/notification-handler';
import {IState} from '../../../Models';
export interface Props {
  user?: any;
  fullItem?: any;
  paymentDate?: any;
  selectedAgreement?: any;
  filter?: any;
  ValueMyVehicle?: any;
  buyerApproval?: any;
  navigation?: any;
  notes?: any;
  isConditional?: any;
  onBlur?: any;
  decisionList?: any;
  approvalList?: any;
  setApproval?: any;
}
const StepComponent: React.FC<Props> = ({
  user,
  fullItem,
  paymentDate,
  selectedAgreement,
  filter,
  ValueMyVehicle,
  buyerApproval,
  navigation,
  notes,
  isConditional,
  onBlur,
  decisionList,
  approvalList,
  setApproval,
}) => {
  const refRBSheet = useRef(null);
  const tablist = ['Financing', 'Cash'];
  const products = useSelector((state: IState) => state?.plans?.products);
  const dealerComments = useRef(null);

  const bundles = useSelector((state: IState) => state?.plans?.bundles);
  const fees = useSelector((state: IState) => state?.plans?.fees);

  let type = fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
    ? fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail?.paymentType
    : fullItem?.orderFunnel?.paymentDetail?.paymentType;

  const [paymentType, setPaymentType] = useState(type);
  const [approvalModal, setApprovalModal] = useState(false);
  const [coSinerVisible, setCoSinerVisible] = useState(false);
  const dispatch = useDispatch();
  const [selectedGarageItem, setSelectedGarageItem] = useState({});
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const [statuses, setStatuses] = useState([
    {
      id: 5,
      isCheck: true,
      isDollar: false,
      title: 'Member Approved',
      value: fullItem?.orderFunnel?.agreement?.isSellerApproved,
    },
    {
      id: 6,
      isCheck: true,
      isDollar: false,
      title: 'Venddor Approved',
      value: fullItem?.orderFunnel?.agreement?.isBuyerApproved,
    },
    {
      id: 7,
      isCheck: true,
      isDollar: false,
      title: 'Vendde Approved',
      value: fullItem?.orderFunnel?.agreement?.isDealerApproved,
    },
  ]);
  const [modalVisible, setmodalVisible] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [loader, setLoader] = useState(false);
  const [decision, setDecision] = useState(decisionList);
  const [resubmit, setResubmit] = useState(false);
  const [conditional, setConditional] = useState(isConditional);
  const [submitData, setSubmitData] = useState({});
  const [approvalList2, setApprovalList] = useState([]);
  useEffect(() => {
    setSelectedGarageItem(
      fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
        ? fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
        : fullItem?.orderFunnel?.paymentDetail
    );
  }, []);
  useEffect(() => {
    setStatuses([
      {
        id: 5,
        isCheck: true,
        isDollar: false,
        title: 'Member Approved',
        value: fullItem?.orderFunnel?.agreement?.isSellerApproved,
      },
      {
        id: 6,
        isCheck: true,
        isDollar: false,
        title: 'Venddor Approved',
        value: fullItem?.orderFunnel?.agreement?.isBuyerApproved,
      },
      {
        id: 7,
        isCheck: true,
        isDollar: false,
        title: 'Vendde Approved',
        value: fullItem?.orderFunnel?.agreement?.isDealerApproved,
      },
    ]);
  }, [fullItem?.orderFunnel?.agreement]);
  useEffect(() => {
    setApprov();
  }, [submitData]);
  const setApprov = () => {
    let fullPaymentItem = fullItem?.orderFunnel?.agreement
      ?.approvalOrderPaymentDetail
      ? fullItem?.orderFunnel?.agreement?.approvalOrderPaymentDetail
      : fullItem?.orderFunnel?.paymentDetail;

    let frequencyTitl =
      fullPaymentItem?.frequency === 12
        ? PAYMENTFREQUENCY[0].name
        : fullPaymentItem?.frequency === 26
        ? PAYMENTFREQUENCY[1].name
        : PAYMENTFREQUENCY[2].name;
    setApprovalList([
      {
        id: 0,
        heading: 'Vehicle Price',
        value: fullItem?.orderFunnel?.paymentDetail?.totalPrice,
        decision: decision?.isPurchased,
        ischeck: true,
      },
      {
        id: 1,
        heading: 'Chosen Extras + Prot. Plans',
        value:
          fullPaymentItem?.protectionPlanPrice +
          fullPaymentItem?.accessoriesPrice,
        decision: decision?.isChoosenExtra,
        ischeck: true,
      },
      {
        id: 2,
        heading: 'Cosmetic Repairs',
        value: fullPaymentItem?.demagesPrice,
        decision: decision?.isDemagesPrice,
        ischeck: true,
      },
      {
        id: 3,
        heading: 'Essentials',
        value: fullPaymentItem?.essentials,
        decision: decision?.isEssentials,
        ischeck: true,
      },
      {
        id: 4,
        heading: 'Exemption',
        value: fullPaymentItem?.taxExemption ? 'Yes' : 'No',
        isDolar: false,
        decision: decision?.isExemption,
        ischeck: true,
      },
      {
        id: 5,
        heading: 'Tax Rate',
        value: fullPaymentItem?.taxExemption
          ? '0%'
          : fullPaymentItem?.taxRate + '%' || '13',
        isDolar: false,
        decision: decision?.isProvinceBasedTax,
        ischeck: true,
      },
      {
        id: 6,
        heading: 'Tax Amount',
        value: fullPaymentItem?.provinceBasedTaxAmount,
        decision: decision?.isTaxedTotal,
        ischeck: true,
      },
      {
        id: 7,
        heading: 'Trade Valuation',
        value: fullPaymentItem?.estimatedTradinInPrice || 0,
        decision: decision?.isTradeVal,
        ischeck: true,
      },
      {
        id: 8,
        heading: 'Lien Amount',
        value: fullPaymentItem?.lienAmount,
        decision: decision?.isLienAmount,
        ischeck: true,
      },
      {
        id: 9,
        heading: 'Cash Down',
        value:
          fullPaymentItem.paymentType === 2 ? '0' : fullPaymentItem?.cashDown,
        decision: decision?.isCashDown,
        disabled: fullPaymentItem.paymentType === 2 ? true : false,
        ischeck: true,
      },
      {
        id: 10,
        heading: 'Deal Type',
        value: fullPaymentItem.paymentType === 1 ? 'Financing' : 'Cash',
        decision: decision?.isDealType,
        ischeck: true,
      },
      {
        disabled: fullPaymentItem.paymentType === 2 ? true : false,
        id: 11,
        heading: 'Amount Financed',
        value:
          fullPaymentItem.paymentType === 2
            ? fullPaymentItem?.totalPayment
            : fullPaymentItem?.estimatedFinancePrice,
        decision: decision?.isAmountFinanced,
        ischeck: true,
      },
      {
        disabled: fullPaymentItem.paymentType === 2 ? true : false,
        id: 12,
        heading: 'Frequency',
        value: frequencyTitl,
        isDolar: false,
        decision: decision?.isFrequency,
        ischeck: true,
      },
      {
        disabled: fullPaymentItem.paymentType === 2 ? true : false,
        id: 13,
        heading: 'Term',
        value:
          fullPaymentItem.paymentType === 2
            ? '0'
            : fullPaymentItem?.lengthOfLoan,
        isDolar: false,
        decision: decision?.isTerm,
        ischeck: true,
      },
      {
        disabled: fullPaymentItem.paymentType === 2 ? true : false,

        id: 14,
        heading: 'Rate',
        value:
          fullPaymentItem.paymentType === 2 ? '0%' : fullPaymentItem?.apr + '%',
        isDolar: false,
        decision: decision?.isRate,
        ischeck: true,
      },
      {
        disabled: fullPaymentItem.paymentType === 2 ? true : false,

        id: 15,
        heading: 'Payment',
        value:
          fullPaymentItem.paymentType === 2
            ? '0'
            : fullPaymentItem?.monthylPrice,
        decision: decision?.isMonthlyPayment,
        ischeck: true,
      },
      {
        id: 16,
        heading: ' ',
        value: '-1',
      },
      {
        id: 17,
        heading: 'Delivery Date',
        value: newDateFormat(fullPaymentItem?.deliveryDate),
        decision: decision?.isDeliveryDate,
        isDolar: false,
        ischeck: true,
      },
      {
        id: 18,
        heading: 'Payment Date',
        value: 'TBD',
        decision: decision?.isPaymentDate,
        isDolar: false,
        ischeck: true,
      },
    ]);
  };
  const onPressDecision = (index, value) => {
    let data: any = decision;
    if (index === 0) data.isPurchased = value;
    if (index === 1) data.isChoosenExtra = value;
    if (index === 2) data.isDemagesPrice = value;
    if (index === 3) data.isEssentials = value;
    if (index === 4) data.isExemption = value;
    if (index === 5) data.isProvinceBasedTax = value;
    if (index === 6) data.isTaxedTotal = value;
    if (index === 7) data.isTradeVal = value;
    if (index === 8) data.isLienAmount = value;
    if (index === 9) data.isCashDown = value;
    if (index === 10) data.isDealType = value;
    if (index === 11) data.isAmountFinanced = value;
    if (index === 12) data.isFrequency = value;
    if (index === 13) data.isTerm = value;
    if (index === 14) data.isRate = value;
    if (index === 15) data.isMonthlyPayment = value;
    if (index === 17) data.isDeliveryDate = value;
    if (index === 18) data.isPaymentDate = value;
    setDecision(data);
    if (
      data.isPurchased &&
      data.isChoosenExtra &&
      data.isDemagesPrice &&
      data.isEssentials &&
      data.isExemption &&
      data.isProvinceBasedTax &&
      data.isTaxedTotal &&
      data.isTradeVal &&
      data.isLienAmount &&
      data.isDealType &&
      data.isCashDown &&
      data.isAmountFinanced &&
      data.isFrequency &&
      data.isTerm &&
      data.isRate &&
      data.isMonthlyPayment &&
      data.isDeliveryDate &&
      data.isPaymentDate
    ) {
      setConditional(false);
    } else {
      setConditional(true);
    }
    setApprov();
  };
  const onApproveDeal = (uri: any) => {
    let payLoadData = {...fullItem};
    let agreementNew = {...fullItem?.orderFunnel?.agreement};
    let paymentData = {...fullItem?.orderFunnel.paymentDetail};
    let approvalPaymentData = {
      ...fullItem?.orderFunnel?.agreement.approvalOrderPaymentDetail,
    };
    let resubmitDeal = isResubmit(paymentData, approvalPaymentData);
    agreementNew.dealerId = user.userId;
    agreementNew.dealerSignature = uri;
    agreementNew.dealerSignatureDate = new Date();
    agreementNew.isDealerApproved = true;
    agreementNew.isSellerApproved = !resubmitDeal;
    agreementNew.modificationType = MODIFICATIONTYPES.MUVOLOGISTAPPROVED;
    payLoadData = {
      ...fullItem,
      pipeLineDealStatus: {
        ...fullItem?.pipeLineDealStatus,
        garagePipelineStatusId: resubmitDeal ? 3 : 4,
      },
      orderFunnel: {
        ...fullItem?.orderFunnel,
        agreement: {...selectedAgreement, ...agreementNew},
      },
    };
    agreementNew = payLoadData.orderFunnel.agreement;
    filter.step = resubmitDeal ? 3 : 4;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      payLoadData,
      resubmitDeal
        ? NotificationType.TradePurcchaseVenddorVenddealerDealModification
        : NotificationType.TradePurcchaseVenddealerApprove,
      true
    );
    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        agreementNew,
        filter,
        onSuccess,
        notification
      )
    );
  };
  const renderStep = (item: any) => {
    let Check = item.value ? CheckGreen : UnCheck;
    return (
      <View style={[styles.container, styles.container2]}>
        <Text style={styles.textLeft}>{item.title}</Text>
        <View style={styles.dateView}>
          <Check
            height={FONT_SIZE.large}
            width={FONT_SIZE.large}
            fill={'red'}
            color={'red'}
          />
        </View>
      </View>
    );
  };
  const onConditionalDeal = async (uri: any) => {
    let agreementNew = {...fullItem?.orderFunnel?.agreement};
    agreementNew.dealerId = user.userId;
    agreementNew.dealerSignature = uri;
    agreementNew.dealerSignatureDate = new Date();
    agreementNew.isBuyerApproved = false;
    agreementNew.dealerComments = dealerComments.current
      ? dealerComments.current
      : notes;
    agreementNew.modificationType = MODIFICATIONTYPES.MUVOLOGISTREJECT;
    agreementNew = {
      ...selectedAgreement,
      ...agreementNew,
      approvalOrderPaymentDetail: {
        ...selectedAgreement?.approvalOrderPaymentDetail,
        approvalDecisionJson: JSON.stringify(decision),
      },
    };
    let payLoadData = {
      ...fullItem,
      orderFunnel: {
        ...fullItem?.orderFunnel,
        agreement: {...selectedAgreement, ...agreementNew},
      },
    };
    let inprocess =
      fullItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
      fullItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
        ? true
        : false;
    let notification = inprocess
      ? setNotificationPayload(
          user,
          pipeLineDetailInProcess?.data?.member,
          payLoadData,
          NotificationType.TradePurcchaseVenddealerConditionalApprove,
          true
        )
      : {};

    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        agreementNew,
        filter,
        onSuccess,
        notification
      )
    );
  };

  const onSaveSign = async (sign: any) => {
    goBack();
    setTimeout(async () => {
      setLoader(true);
      let image = getImageNameFromUri(sign);
      const body = new FormData();
      const newFile: any = {
        uri: sign,
        name: `${image.name}.${image.type}`,
        type: `image/${image.type}`,
      };
      body.append('files', newFile);
      const response = await simpleImageUpload(body);
      if (response && response?.result) {
        user.roleId === UserRole?.venddor
          ? submitDeal(response.result)
          : conditional
          ? onConditionalDeal(response.result)
          : onApproveDeal(response.result);
      }
      setDisabled(true);
    }, 300);
  };
  const isResubmit = (o1: any, o2: any) => {
    if (o2?.paymentType === 1) {
      if (
        o2?.paymentType === 1 &&
        o1?.taxExemption + '' === o2?.taxExemption + '' &&
        o1?.protectionPlanPrice + '' === o2?.protectionPlanPrice + '' &&
        o1?.accessoriesPrice + '' === o2?.accessoriesPrice + '' &&
        (o1?.estimatedTradinInPrice + '' === o2?.tradeValuation + '' ||
          o1?.estimatedTradinInPrice + '' ===
            o2?.estimatedTradinInPrice + '') &&
        o1?.provincialTaxRate + '' === o2?.provincialTaxRate + '' &&
        o1?.essentials + '' === o2?.essentials + '' &&
        o1?.frequency + '' === o2?.frequency + '' &&
        o1?.lienAmount + '' === o2?.lienAmount + '' &&
        o1?.lengthOfLoan + '' === o2?.lengthOfLoan + '' &&
        o1?.apr + '' === o2?.apr + '' &&
        o1?.term + '' === o2?.term + '' &&
        o1?.paymentType + '' === o2?.paymentType + '' &&
        o1?.cashDown + '' === o2?.cashDown + ''
      ) {
        return false;
      } else {
        return true;
      }
    } else {
      if (
        o2?.paymentType === 2 &&
        o1?.protectionPlanPrice + '' === o2?.protectionPlanPrice + '' &&
        o1?.accessoriesPrice + '' === o2?.accessoriesPrice + '' &&
        o1?.provincialTaxRate + '' === o2?.provincialTaxRate + '' &&
        o1?.essentials + '' === o2?.essentials + '' &&
        o1?.lienAmount + '' === o2?.lienAmount + '' &&
        o1?.paymentType + '' === o2?.paymentType + '' &&
        (o1?.estimatedTradinInPrice + '' === o2?.tradeValuation + '' ||
          o1?.estimatedTradinInPrice + '' === o2?.estimatedTradinInPrice + '')
      ) {
        return false;
      } else {
        return true;
      }
    }
  };
  const submitDeal = async (uri: any) => {
    let agreementNew = {...selectedGarageItem?.orderFunnel?.agreement};
    let payLoadData = {...fullItem};
    let paymentData = {...fullItem?.orderFunnel.paymentDetail};
    paymentData.totalPrice =
      payLoadData?.orderFunnel?.paymentDetail?.totalPrice;
    paymentData.tradeValuation = submitData?.tradeValuation;
    paymentData.lienAmount = submitData?.lienAmount;
    paymentData.monthylPrice = submitData?.monthylPrice;
    paymentData.paymentDate = submitData?.paymentDate;
    paymentData.deliveryDate = submitData?.deliveryDate;
    paymentData.paymentType = paymentType;
    paymentData.taxExemption = submitData?.taxExemption;

    paymentData.estimatedTradinInPrice = agreementNew?.estimatedTradInShowPrice
      ? agreementNew?.estimatedTradInShowPrice
      : submitData?.tradeValuation;
    if (paymentType === 1) {
      paymentData.cashDown = submitData?.cashDown;
      paymentData.lengthOfLoan = submitData?.lengthOfLoan;
      paymentData.apr = submitData?.apr;
    }
    paymentData.protectionPlanPrice = submitData?.protectionPlanPrice;
    paymentData.estimatedFinancePrice = submitData?.estimatedFinancePrice;
    paymentData.frequency = submitData?.frequency;
    paymentData.protectionPlanPerPayment = submitData?.protectionPlanPerPayment;
    paymentData.accessoriesPerPayment = submitData?.accessoriesPerPayment;
    paymentData.damagesPerPayment = submitData?.damagesPerPayment;
    //TODO:
    paymentData.monthylPrice = submitData?.monthylPrice;
    paymentData.taxedTotal = submitData?.taxedTotal;
    paymentData.essentials = submitData?.essentials;
    paymentData.taxRegistrationPrice = submitData?.taxRegistrationPrice;
    paymentData.taxRate = submitData?.taxRate;
    paymentData.accessoriesPerPayment = submitData?.accessoriesPerPayment;
    paymentData.protectionPlanPerPayment = submitData?.protectionPlanPerPayment;
    paymentData.accessoriesPrice = submitData?.accessoriesPrice;
    paymentData.perPayment = submitData?.perPayment;
    paymentData.provincialTaxRate = submitData?.provincialTaxRate;
    paymentData.ppsaFee = submitData?.ppsaFee;
    paymentData.financeFeeTotal = submitData?.financeFeeTotal;
    paymentData.cashFeeTotal = submitData?.cashFeeTotal;
    paymentData.financeFeeTax = submitData?.financeFeeTax;
    paymentData.cashFeeTax = submitData?.cashFeeTax;
    paymentData.financeCharge = submitData?.financeCharges;
    paymentData.subTotal = submitData?.subTotal;
    paymentData.provinceBasedTaxAmount = submitData?.provinceBasedTaxAmount;
    paymentData.taxedTotal = submitData?.taxedTotal;
    paymentData.totalPayment = submitData?.totalPayment;
    paymentData.totalFee = submitData?.totalFee;
    paymentData.taxExemption = submitData?.taxExemption;
    let resubmit = isResubmit(fullItem?.orderFunnel?.paymentDetail, submitData);
    agreementNew.buyerId = user?.userId;
    agreementNew.buyerSignature = uri;
    agreementNew.buyerSignatureDate = new Date();
    agreementNew.isSellerApproved = !resubmit;
    agreementNew.isBuyerApproved = true;
    agreementNew.modificationType = buyerApproval
      ? MODIFICATIONTYPES.MUVERINPROCESSUPDATE
      : MODIFICATIONTYPES.MUVERINPROCESSMODIFIED;
    if (buyerApproval) {
      agreementNew = {
        ...selectedAgreement,
        ...agreementNew,
        approvalOrderPaymentDetail: {
          ...selectedAgreement?.approvalOrderPaymentDetail,
          ...paymentData,
          approvalDecisionJson: null,
        },
      };
    }
    payLoadData = {
      ...fullItem,
      orderFunnel: {
        ...fullItem?.orderFunnel,
        agreement: {
          ...selectedAgreement,
          ...agreementNew,
          approvalOrderPaymentDetail: buyerApproval
            ? paymentData
            : {
                ...paymentData,
                orderPaymentDetailId: 0,
              },
        },
      },
    };
    agreementNew = payLoadData?.orderFunnel?.agreement;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      payLoadData,
      NotificationType?.TradePurcchaseVenddorSubmit
    );
    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        agreementNew,
        filter,
        onSuccessSubmitDeal,
        {} //Notification Also implemented on backend.
      )
    );
  };
  const onSuccessSubmitDeal = () => {
    let combinedData = [...bundles, ...products, ...fees];
    let selectedList = [];
    combinedData.forEach((item, index) => {
      if (item?.isPlanSelected) {
        selectedList.push({
          protectionPlanId: item?.id,
          price: item?.price,
          isIndividualRecord: false,
          protectionPlanType: item?.protectionPlanType,
          ...(item?.protectionPlanType === 3 ? {productName: item?.sku} : null),
        });
      }
    });

    let payloadNew = {
      orderFunnelId: fullItem?.orderFunnel?.orderFunnelId,
      garageId: fullItem?.garageId,
      calculatedDate: new Date(),
      vehicleProtectionPlanDetailList: selectedList,
    };

    dispatch(
      ProtectionPlanActions.setProtectionPlanRequest(
        payloadNew,
        '',
        onSuccess()
      )
    );
  };
  const onSuccess = () => {
    setLoader(false);
  };
  const goBack = () => {
    refRBSheet.current.close();
  };

  const onTabPress = (value) => {
    setApproval();
    setPaymentType(value === 'Financing' ? 1 : 2);
  };
  const renderApproval = (item: any, index: any) => {
    return (
      <Row
        key={index}
        disabled={
          fullItem?.pipeLineDealStatus?.garagePipelineStatusId === 3 &&
          selectedAgreement?.isBuyerApproved === true
            ? false
            : true
        }
        disabledInput={item?.isDisabled}
        disabledCheck={user?.roleId !== 3 ? true : false || item?.disabled}
        index={index}
        onPressCheck={onPressDecision}
        approved={item?.decision}
        isDolar={item?.isDolar === false ? false : true}
        text={item?.heading}
        priceValue={item?.value}
        isCheck={item?.ischeck}
        height={3.5}
        type={'approval'}
      />
    );
  };
  const Approval = () => {
    return (
      <View style={styles.flatListContainer}>
        <CoSignModal onPress={switchModal} visible={coSinerVisible} />
        {approvalList2.map(renderApproval)}
        {!selectedAgreement?.isDealerApproved && (
          <Text style={styles.note}>Notes</Text>
        )}
        {!selectedAgreement?.isDealerApproved && (
          <MultiLineTextInput
            onBlur={onBlur}
            editable={user.roleId === UserRole?.venddealler ? true : false}
            onChangeText={(val) => (dealerComments.current = val)}
            value={
              user.roleId === UserRole?.venddealler
                ? dealerComments.current
                : notes
                ? notes
                : selectedAgreement?.dealerComments
                ? selectedAgreement?.dealerComments
                : ''
            }
            textInputStyle={styles.box}
          />
        )}
      </View>
    );
  };
  const closeModal = () => {
    setmodalVisible(false);
  };
  /**
   *Function used to open or close modal
   */
  const switchModal = () => {
    setCoSinerVisible(!coSinerVisible);
  };

  const onDecisionPressed = () => {
    setApprovalModal(true);
  };
  /////////////MAIN RENDER/////////
  return (
    <View
      style={{
        backgroundColor: Colors.primary,
        paddingBottom: responsiveFontSize(5),
      }}>
      <Modal visible={approvalModal}>
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.containerApproval}>
            <Header
              onBackPress={() => setApprovalModal(false)}
              style={styles.header}></Header>
            <Approval />
            {user?.roleId === UserRole?.venddealler &&
              !selectedAgreement?.isDealerApproved &&
              selectedAgreement?.isBuyerApproved && (
                <Button
                  disabled={
                    selectedAgreement?.isDealerApproved ||
                    selectedAgreement?.isBuyerApproved === false
                      ? true
                      : false
                  }
                  onPress={() => {
                    if (fullItem.dealerId) {
                      setApprovalModal(false);
                      refRBSheet.current.open();
                    } else {
                      catchError(
                        'Please claim the deal for further processing'
                      );
                    }
                  }}
                  title={
                    resubmit
                      ? 'Pending Member'
                      : conditional
                      ? 'Conditional'
                      : selectedAgreement?.isDealerApproved
                      ? 'Approved'
                      : 'Approve'
                  }
                  style={[
                    styles.approveBtn,
                    {
                      backgroundColor: resubmit
                        ? Colors.primaryBorderColor
                        : conditional
                        ? selectedAgreement?.isBuyerApproved
                          ? Colors.lightOrange
                          : Colors.primaryBorderColor
                        : selectedAgreement?.isDealerApproved ||
                          selectedAgreement?.isBuyerApproved === false
                        ? Colors.primaryBorderColor
                        : Colors.primaryButton,
                    },
                  ]}
                />
              )}
          </View>
        </ScrollView>
      </Modal>
      <Loader style={{zIndex: 10}} loading={loader} fullScreen />
      {!loader && (
        <DigiSign
          ref={refRBSheet}
          onSaveSign={onSaveSign}
          onclose={goBack}
          title={user?.roleId === UserRole?.venddor ? 'Venddor' : 'Venddealer'}
        />
      )}
      {user?.roleId === UserRole?.venddor && (
        <TabBar
          disabled={selectedAgreement?.isBuyerApproved}
          tabList={tablist}
          conditional={conditional}
          onTabPress={(t: any) => onTabPress(t)}
          width={50}
          selectedTabIndex={paymentType - 1}
          containerStyle={styles.tabContainer}
        />
      )}
      <>
        <Editable
          ValueMyVehicle={ValueMyVehicle}
          approvalList={approvalList}
          paymentDateFunding={paymentDate}
          fullItem={fullItem}
          roleId={user?.roleId}
          disabled={
            fullItem?.orderFunnel?.agreement?.isBuyerApproved ||
            user?.roleId === UserRole?.venddealler ||
            fullItem?.pipeLineDealStatus?.garagePipelineStatusId > 3
              ? true
              : false
          }
          paymentType={paymentType}
          setSubmitData={setSubmitData}
        />
        {statuses.map(renderStep)}
        <>
          {user.roleId === UserRole?.venddor && (
            <Button
              onPress={() => {
                refRBSheet.current.open();
              }}
              disabled={selectedAgreement?.isBuyerApproved || disabled}
              title={
                selectedAgreement?.isBuyerApproved
                  ? 'Deal Submitted'
                  : buyerApproval
                  ? 're-Submit deal'
                  : 'Submit deal'
              }
              style={[
                styles.dealSubmitBtn,
                {
                  backgroundColor: selectedAgreement?.isBuyerApproved
                    ? selectedAgreement?.isBuyerApproved
                      ? Colors.primaryBorderColor
                      : Colors.primaryButton
                    : Colors.primaryButton,
                },
              ]}
            />
          )}
          {selectedAgreement?.dealStatus === 3 &&
            user?.roleId === UserRole?.venddealler && (
              <Button
                onPress={() => {
                  setmodalVisible(true);
                }}
                title={'Member Requested To Cancel Order'}
                style={[styles.cancelBtn]}
              />
            )}

          <Modal closeModal={closeModal} visible={modalVisible}>
            <CancelOrderRequest
              closeModal={closeModal}
              navigation={navigation}
              roleId={user?.roleId}
              orderFunnelId={fullItem?.orderFunnel?.orderFunnelId}
              filter={filter}
              selectedItem={fullItem}
              agreement={selectedAgreement}
            />
          </Modal>
        </>
      </>

      {fullItem?.dealerId &&
        selectedAgreement?.dealStatus !== 3 &&
        ((user?.roleId === UserRole?.venddor &&
          conditional &&
          selectedAgreement?.isBuyerApproved === false) ||
          (user?.roleId === UserRole?.venddealler &&
            selectedAgreement?.isBuyerApproved &&
            !selectedAgreement?.isDealerApproved)) && (
          <Button
            title={'Decision'}
            onPress={onDecisionPressed}
            style={[
              styles.approveBtn,
              {
                backgroundColor: Colors.lightOrange,
              },
            ]}
          />
        )}
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveFontSize(10),
    borderColor: Colors.primary,
  },
  container2: {
    height: responsiveFontSize(4.5),
    justifyContent: 'space-between',
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  header: {
    width: responsiveWidth(100),
    backgroundColor: Colors.primary,
  },
  textLeft: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(60),
  },
  dateView: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(26),
  },
  button: {
    backgroundColor: Colors.primaryButton,
    height: responsiveFontSize(8.5),
    width: responsiveWidth(90),
    alignSelf: 'center',
    marginBottom: responsiveFontSize(6),
  },

  flatListContainer: {
    paddingBottom: responsiveFontSize(5),
    paddingTop: responsiveFontSize(2),
    backgroundColor: Colors.primary,
  },

  containerApproval: {
    backgroundColor: Colors.primary,
  },
  dealSubmitBtn: {
    height: responsiveFontSize(7),
    marginTop: responsiveFontSize(6),
    margin: responsiveFontSize(2),
  },
  cancelBtn: {
    height: responsiveFontSize(9),
    margin: responsiveWidth(5),
    backgroundColor: Colors.favorite,
  },
  flatList: {
    paddingVertical: responsiveFontSize(5),
  },
  tabContainer: {
    backgroundColor: Colors.skeletonHighlight,
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  approveBtn: {
    margin: responsiveFontSize(2.5),
    backgroundColor: Colors.primaryButton,
    height: responsiveFontSize(7),
    marginBottom: responsiveFontSize(7),
  },
  box: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    margin: responsiveWidth(5),
    marginTop: responsiveFontSize(2),
    color: Colors.white,
    height: responsiveFontSize(39),
    width: responsiveWidth(90),
    ...BORDERRADIUS,
  },
  note: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
    margin: responsiveWidth(5),
    marginBottom: 0,
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginBottom: responsiveFontSize(5),
    height: responsiveFontSize(10),
  },
});

export default StepComponent;
