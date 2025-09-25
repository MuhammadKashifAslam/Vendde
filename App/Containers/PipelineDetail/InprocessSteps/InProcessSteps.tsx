import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Loader, SimpleButtons, StatusListLarge} from '../../../Components';
import {
  newDateFormat,
  FONT_SIZE,
  PRICELIST,
  TAXRATE,
  PAYMENTFREQUENCY,
  EXCEMPTION,
  Flow_Type,
  Toast_Types,
  NotificationType,
  UserRole,
  FunnelTypes,
  PipeLineType,
  MODIFICATIONTYPES,
} from '../../../Constants';
import {
  CategoryActions,
  FunnelActions,
  PipeLineActions,
  ProtectionPlanActions,
  VehicleActions,
} from '../../../Constants/ActionNames';
import {setNotificationPayload} from '../../../Utilities/notification-handler';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {catchError} from '../../../Utilities';
import RenderStep1 from './1InFunnel';
import RenderStep2 from './2Pending';
import RenderStep3 from './3Approval';
import RenderStep4 from './4Funding';
import RenderStep5 from './5Delivery';
import RenderStep6 from './7Aftersales';
export interface Props {
  item?: any;
  navigation?: any;
  length?: any;
  selectedPipelineMember?: any;
  userRoleId?: any;
  loading?: any;
  filter?: any;
}
const MuverPipeLineGarage: React.FC<Props> = ({
  item,
  navigation,
  length,
  selectedPipelineMember,
  userRoleId,
  loading,
  filter,
}) => {
  /////////////CONSTANTS/////////
  const price = useSelector((state: IState) => state?.plans?.totalPrice);
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const fundingItem = useSelector(
    (state: IState) => state?.pipeline?.getFunding
  );
  const totalFees = useSelector((state: IState) => state?.plans?.totalFees);
  const [notes, setNotes] = useState('');
  const bankDetails = useSelector(
    (state: IState) => state?.pipeline?.getBankDetails
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const dispatch = useDispatch();
  /////////////HOOKS/////////
  const [index, setIndex] = useState(0);
  const [asDescribed, setAsDescribed] = useState(false);
  const [isBankDetails, setIsBankDetails] = useState(false);
  const [paymentSent, setPaymentSent] = useState(false);
  const [fundingListSmall, setFundingListSmall] = useState([
    {
      title: 'Confirm vehicle is as described',
      status: true,
      open: false,
    },
    {
      title: 'Bank Account Details Confirmed',
      status: true,
      open: false,
    },
    {
      title: 'Payment Sent/Received',
      status: true,
      open: false,
    },
  ]);
  const [loader, setloader] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState(0);
  const [selectedAgreement, setSelectedAgreement] = useState({});
  const [selectedGarageItem, setSelectedGarageItem] = useState([]);
  const [dealType, setDealType] = useState('');
  const [open, setopen] = useState(false);
  const [conditional, setConditional] = useState(false);
  const [check, setcheck] = useState(false);
  const [pendingListFinance, setPendingListFinance] = useState([
    {
      id: 15,
      heading: 'Payment',
      isDolar: true,
      value: '',
      isPercentage: true,
    },
  ]);
  const [pendingListCash, setPendingListCash] = useState([
    {
      id: 15,
      heading: 'Payment',
      isDolar: true,
      value: '',
      isPercentage: true,
    },
  ]);
  const [approvalList, setApprovalList] = useState([
    {
      id: 0,
      heading: ' ',
      value: 0,
      isTextInput: true,
      isDisabled: true,
      decision: 0,
      ischeck: true,
    },
  ]);
  const [initialStatus, setInitialStatus] = useState(0);
  const [buyerApproval, setBuyerApproval] = useState(false);
  const [decision, setDecision] = useState({});
  const [excemptionValue, setExcemptionValue] = useState(1);
  const [isDayCallback, setIsDayCallback] = useState(false);
  const [isWeekCallback, setIsWeekCallback] = useState(false);
  const [isMonthCallback, setIsMonthCallback] = useState(false);
  const [decisionJson, setDecisionJson] = useState({
    isPurchased: true,
    isChoosenExtra: true,
    isDemagesPrice: true,
    isEssentials: true,
    isCashDown: true,
    isExemption: true,
    isTaxedTotal: true,
    isPST: true,
    isProvinceBasedTax: true,
    isTradeVal: true,
    isLienAmount: true,
    isDealType: true,
    isTerm: true,
    isFrequency: true,
    isMonthlyPayment: true,
    isRate: true,
    isAmountFinanced: true,
    isDeliveryDate: true,
    isPaymentDate: true,
  });
  const [inFunnelList, setInFunnelList] = useState([
    {
      title: 'Shop',
      status: true,
    },
    {
      title: 'Trade-In',
      status: true,
    },
    {
      title: 'Pick Your Payment',
      status: true,
    },
    {
      title: 'Upload Documents',
      status: true,
    },
    {
      title: 'Delivery Preference',
      status: true,
    },
    {
      title: 'Review and Submit Order',
      status: true,
    },
  ]);
  const [afterSales, setAfterSales] = useState([
    {
      id: 1,
      title: 'Courtesy Call',
      key: MODIFICATIONTYPES.isDayCallback,
      description:
        'This step involves a post delivery courtesy call to the purchasing member to confirm the vehicle is still operating as designed and meeting their expectation. \n\nAt this point, the transaction is not yet firm as the 10 Day Test Drive return window is still open. Our goal is to determine whether the member will be keeping the vehicle. We also want to ensure a world class experience has been achieved. \n\nThis call is essential to be completed between Day 3 and Day 10 after the members’ delivery.  Someone from Vendde will also call the member on Day 10 to confirm that they are pleased with the experience and that they plan on keeping the vehicle.  ',
      status: false,
      open: false,
    },
    {
      id: 2,
      title: 'Review Call',
      key: MODIFICATIONTYPES.isWeekCallback,
      description:
        'The review call is designed to capture important feedback from the transaction and convert this information into a review that the community will have access to see.\n\nWe will be looking for candid feedback from both of you, since you’ll be able to review them and they will do the same for you. We will encourage open dialogue since reputation management is paramount.\n\nThe window for reviews will be open from Day 11 to Day 30 after the delivery. The best results will come by calling during this period of time.',
      status: false,
      open: false,
    },
    {
      id: 3,
      key: MODIFICATIONTYPES.isMonthCallback,
      title: 'Giving Back Call',
      description:
        'This is the time to allow our vision to shine. With every transaction, Vendde will fund a charitable portfolio that will plant 100 trees. During this call you should shed some light on this initiative and the positive impact on the world that you’ve both helped achieve. A certificate of contribution will be provided to your member to share with their network as they please.\n\nYou may also be looking to actively grow your book of business, so this is the time to ask for a referral. The greatest compliment from your member is a referral to someone they know that could benefit from your experience, so feel free to send them a unique referral link to help you connect with more automotive buyers and sellers.\n\nThis call should occur after 31 days post delivery. ',
      status: false,
      open: false,
    },
  ]);
  /////////////USEEFFECTS/////////
  useEffect(() => {
    dispatch(PipeLineActions.getFundingRequest(item?.pipeLineDealStatusId));

    let payload = {
      garageId: item?.garageId,
      OrderFunnelId: item?.orderFunnelId,
      userId: selectedPipelineMember?.userId,
      filterType: 'vendee',
    };
    dispatch(ProtectionPlanActions.getProtectionPlansRequest(payload));
  }, []);

  useEffect(() => {
    setloader(false);
    if (length > 0) {
      let pipelineItem = item?.orderFunnel?.paymentDetail;
      let pipelineItemApproval =
        item?.orderFunnel?.agreement?.approvalOrderPaymentDetail;
      let agreementItem = item?.orderFunnel?.agreement;
      let buyerApproved = agreementItem?.approvalOrderPaymentDetail
        ? true
        : false;
      let decisionJsn =
        agreementItem?.approvalOrderPaymentDetail?.approvalDecisionJson;
      let pipeLineStatus = item?.pipeLineDealStatus?.garagePipelineStatusId;
      let pipelineDealStatus = item?.pipeLineDealStatus;
      let DealType = buyerApproved
        ? pipelineItemApproval?.paymentType
        : pipelineItem?.paymentType;
      setDealType(DealType === 1 ? 'Finance' : 'Cash');
      setBuyerApproval(buyerApproved);
      let decide =
        decisionJsn && user?.roleId === UserRole?.venddor
          ? {...decisionJson, ...JSON.parse(decisionJsn)}
          : decisionJson;
      setDecision(decide);
      if (
        decide?.isPurchased &&
        decide?.isChoosenExtra &&
        decide?.isDemagesPrice &&
        decide?.isEssentials &&
        decide?.isCashDown &&
        decide?.isExemption &&
        decide?.isTaxedTotal &&
        decide?.isPST &&
        decide?.isProvinceBasedTax &&
        decide?.isTradeVal &&
        decide?.isLienAmount &&
        decide?.isDealType &&
        decide?.isTerm &&
        decide?.isFrequency &&
        decide?.isRate &&
        decide?.isMonthlyPayment &&
        decide?.isAmountFinanced &&
        decide?.isDeliveryDate &&
        decide?.isPaymentDate
      ) {
        setConditional(false);
      } else {
        setConditional(true);
      }
      setConditional;
      setSelectedGarageItem(pipelineItem);
      setSelectedAgreement(agreementItem);
      setSelectedStatus(pipeLineStatus);
      setInitialStatus(pipeLineStatus);
      setAsDescribed(pipelineDealStatus?.isVehicleAsDescribed);
      setIsBankDetails(pipelineDealStatus?.isBankDetailsConfirmed);
      setPaymentSent(pipelineDealStatus?.isPaymentSentReceived);
      setIsDayCallback(pipelineDealStatus?.isDayCallback);
      setIsWeekCallback(pipelineDealStatus?.isWeekCallback);
      setIsMonthCallback(pipelineDealStatus?.isMonthCallback);
      /////////

      let deliveryDate = pipelineItem?.deliveryDate
        ? pipelineItem?.deliveryDate
        : agreementItem?.deliveryDate
        ? agreementItem?.deliveryDate
        : new Date();
      let frequency =
        pipelineItem?.frequency === PAYMENTFREQUENCY[0].id
          ? PAYMENTFREQUENCY[0].name
          : pipelineItem?.frequency === PAYMENTFREQUENCY[1].id
          ? PAYMENTFREQUENCY[1].name
          : PAYMENTFREQUENCY[2].name;
      setPendingListFinance([
        {
          id: 0,
          heading: 'Vehicle Price',
          value: pipelineItem?.totalPrice,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 1,
          heading: 'Chosen Extras + Prot. Plans',

          value:
            pipelineItem?.protectionPlanPrice +
              pipelineItem?.accessoriesPrice || 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 2,
          heading: 'Cosmetic Repair',
          value: pipelineItem?.demagesPrice ? pipelineItem?.demagesPrice : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 3,
          heading: 'Essentials',
          value: pipelineItem?.essentials || 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 4,
          heading: 'Exemption ',
          value: pipelineItem?.taxExemption ? pipelineItem?.taxExemption : '',
          isDolar: false,
          isPercentage: false,
        },
        {
          id: 5,
          isPercentage: true,
          isDolar: false,
          heading: 'Tax Rate',
          value: pipelineItem?.provincialTaxRate
            ? pipelineItem?.provincialTaxRate
            : '13%',
        },
        {
          id: 6,
          heading: 'Tax Amount',
          value: pipelineItem?.provinceBasedTaxAmount
            ? pipelineItem?.provinceBasedTaxAmount
            : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 7,
          heading: 'Trade Valuation',
          value: pipelineItem?.estimatedTradinInPrice
            ? pipelineItem?.estimatedTradinInPrice
            : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 8,
          heading: 'Lien Amount',
          value: pipelineItem?.lienAmount ? pipelineItem?.lienAmount : 0,
          isDolar: true,
        },
        {
          id: 9,
          heading: 'Cash Down',
          value: pipelineItem?.cashDown ? pipelineItem?.cashDown : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 10,
          heading: 'Deal Type',
          value: pipelineItem?.paymentType === 1 ? 'Finance' : 'Cash',
          isPercentage: false,
          isDolar: false,
        },
        {
          id: 11,
          heading: 'Amount Financed',
          value: pipelineItem?.estimatedFinancePrice
            ? pipelineItem?.estimatedFinancePrice
            : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 12,
          heading: 'Frequency',
          value: pipelineItem?.frequency ? frequency : 0,
          isPercentage: false,
        },
        {
          id: 13,
          heading: 'Term',
          value: pipelineItem?.lengthOfLoan ? pipelineItem?.lengthOfLoan : 0,
          isPercentage: false,
        },
        {
          id: 14,
          heading: 'Rate',
          isPercentage: true,
          value: pipelineItem?.apr ? pipelineItem?.apr : 0,
        },
        {
          id: 15,
          heading: 'Payment',
          isDolar: true,
          value: pipelineItem?.monthylPrice ? pipelineItem?.monthylPrice : 0,
        },
        {
          id: 16,
          heading: 'Delivery Date',
          value: newDateFormat(deliveryDate),
        },
        {
          id: 17,
          heading: 'Payment Date',
          value: fundingItem?.data?.pipelineFundingStatus?.paymentDate
            ? newDateFormat(
                fundingItem?.data?.pipelineFundingStatus?.paymentDate
              )
            : item?.orderFunnel?.agreement?.paymentDate
            ? newDateFormat(item?.orderFunnel?.agreement?.paymentDate)
            : 'TBD',
          isDate: false,
        },
        {
          id: 18,
          heading: 'Profit',
          value:
            userRoleId === UserRole?.venddor
              ? '$' + agreementItem?.buyerEstProfit
              : '$' + agreementItem?.dealerEstProfit,
        },
      ]);

      setPendingListCash([
        {
          id: 0,
          heading: 'Vehicle Price',
          value: pipelineItem?.totalPrice,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 1,
          heading: 'Chosen Extras + Prot. Plans',

          value:
            pipelineItem?.protectionPlanPrice +
              pipelineItem?.accessoriesPrice || 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 2,
          heading: 'Cosmetic Repair',
          value: pipelineItem?.demagesPrice ? pipelineItem?.demagesPrice : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 3,
          heading: 'Essentials',
          value: pipelineItem?.essentials || 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 4,
          heading: 'Exemption',
          value: pipelineItem?.taxExemption ? pipelineItem?.taxExemption : '',
          isDolar: false,
          isPercentage: false,
        },
        {
          id: 5,
          isPercentage: true,
          isDolar: false,
          heading: 'Tax Rate',
          value: pipelineItem?.provincialTaxRate
            ? pipelineItem?.provincialTaxRate
            : '13%',
        },
        {
          id: 6,
          heading: 'Tax Amount',
          value: pipelineItem?.provinceBasedTaxAmount
            ? pipelineItem?.provinceBasedTaxAmount
            : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 7,
          heading: 'Trade Valuation',
          value: pipelineItem?.estimatedTradinInPrice
            ? pipelineItem?.estimatedTradinInPrice
            : 0,
          isDolar: true,
          isPercentage: false,
        },
        {
          id: 8,
          heading: 'Lien Amount',
          value: pipelineItem?.lienAmount ? pipelineItem?.lienAmount : 0,
          isDolar: true,
        },
        {
          id: 15,
          heading: 'Total Payment',
          isDolar: true,
          value: pipelineItem?.totalPayment ? pipelineItem?.totalPayment : 0,
        },
        {
          id: 10,
          heading: 'Deal Type',
          value: pipelineItem?.paymentType === 1 ? 'Finance' : 'Cash',
          isPercentage: false,
          isDolar: false,
        },

        {
          id: 16,
          heading: 'Delivery Date',
          value: newDateFormat(deliveryDate),
        },
        {
          id: 17,
          heading: 'Payment Date',
          value: item?.orderFunnel?.agreement?.paymentDate
            ? newDateFormat(item?.orderFunnel?.agreement?.paymentDate)
            : 'TBD',
          isDate: false,
        },
        {
          id: 18,
          heading: 'Profit',
          value:
            userRoleId === UserRole?.venddor
              ? '$' + agreementItem?.buyerEstProfit
              : '$' + agreementItem?.dealerEstProfit,
        },
      ]);
      let list = [];
      bankDetails?.data?.forEach((item, index) => {
        list.push(item?.bankName);
      });
    }
  }, [index, item, price, totalFees]);

  useEffect(() => {
    if (length > 0) {
      let pipelineDealStatus = item?.pipeLineDealStatus;
      setFundingListSmall([
        {
          id: 1,
          open: false,
          status: asDescribed
            ? asDescribed
            : pipelineDealStatus?.isVehicleAsDescribed,
          title: 'Confirm vehicle is as described',
          key: MODIFICATIONTYPES.isVehicleAsDescribed,
          description:
            'Connect with the listing Venddor if you aren’t connected to them yourself\n\nThis step requires a conversation with the selling member to confirm important details and update the vehicle information accordingly. Since the vehicle has sold with an assumed amount of kilometers, please confirm the exact kilometers. Please also confirm the damage on the vehicle is still as described in the listing. It’s possible that the vehicle has incurred other damage while driving around since it’s been listed. You’ll need to identify this damage and report back any condition changes. ',
        },
        {
          id: 2,
          open: false,
          status: isBankDetails
            ? isBankDetails
            : pipelineDealStatus?.isBankDetailsConfirmed,
          title: 'Bank Account Details Confirmed',
          key: MODIFICATIONTYPES.isBankDetailsConfirmed,
          description:
            'Connect with the listing Venddor if you aren’t connected to them yourself\n\nThis step requires a conversation with the both member parties. Purchasing members are required to connect the bank account of their choice to the platform through Flinks. This step will confirm their eligibility to transact by verifying their access to the cash needed to execute the transaction. \n\nSelling members are required to connect the bank account of their choice to confirm their account preference for the proceeds of the transaction, as well as confirm the availability of cash needed to pay off their lien in full, if applicable. ',
        },
        {
          id: 3,
          open: false,
          status: paymentSent
            ? paymentSent
            : pipelineDealStatus?.isPaymentSentReceived,
          title: 'Payment Sent/Received',
          key: MODIFICATIONTYPES.isPaymentSentReceived,
          description:
            'Chat with Vendde to confirm\n\nPlease reach out to Vendde to confirm payments have been sent or received and select the completion of this step once confirmed. ',
        },
      ]);
    }
  }, [asDescribed, isBankDetails, paymentSent, item?.pipeLineDealStatus]);

  useEffect(() => {
    if (length > 0) {
      let pipelineDealStatus = item?.pipeLineDealStatus;
      setAfterSales([
        {
          id: 1,
          title: 'Courtesy Call',
          key: MODIFICATIONTYPES.isDayCallback,
          description:
            'This step involves a post delivery courtesy call to the purchasing member to confirm the vehicle is still operating as designed and meeting their expectation. \n\nAt this point, the transaction is not yet firm as the 10 Day Test Drive return window is still open. Our goal is to determine whether the member will be keeping the vehicle. We also want to ensure a world class experience has been achieved. \n\nThis call is essential to be completed between Day 3 and Day 10 after the members’ delivery.  Someone from Vendde will also call the member on Day 10 to confirm that they are pleased with the experience and that they plan on keeping the vehicle.  ',
          status: isDayCallback
            ? isDayCallback
            : pipelineDealStatus?.isDayCallback,
          open: false,
        },
        {
          id: 2,
          title: 'Review Call',
          key: MODIFICATIONTYPES.isWeekCallback,

          description:
            'The review call is designed to capture important feedback from the transaction and convert this information into a review that the community will have access to see.\n\nWe will be looking for candid feedback from both of you, since you’ll be able to review them and they will do the same for you. We will encourage open dialogue since reputation management is paramount.\n\nThe window for reviews will be open from Day 11 to Day 30 after the delivery. The best results will come by calling during this period of time.',
          status: isWeekCallback
            ? isWeekCallback
            : pipelineDealStatus?.isWeekCallback,
          open: false,
        },
        {
          id: 3,
          title: 'Giving Back Call',
          key: MODIFICATIONTYPES.isMonthCallback,

          description:
            'This is the time to allow our vision to shine. With every transaction, Vendde will fund a charitable portfolio that will plant 100 trees. During this call you should shed some light on this initiative and the positive impact on the world that you’ve both helped achieve. A certificate of contribution will be provided to your member to share with their network as they please.\n\nYou may also be looking to actively grow your book of business, so this is the time to ask for a referral. The greatest compliment from your member is a referral to someone they know that could benefit from your experience, so feel free to send them a unique referral link to help you connect with more automotive buyers and sellers.\n\nThis call should occur after 31 days post delivery. ',
          status: isMonthCallback
            ? isMonthCallback
            : pipelineDealStatus?.isMonthCallback,
          open: false,
        },
      ]);
    }
  }, [
    isDayCallback,
    isWeekCallback,
    isMonthCallback,
    item?.pipeLineDealStatus,
  ]);

  useEffect(() => {
    setApproval();
  }, [excemptionValue, item, price, totalFees]);

  const onPressStatus = (index: any) => {
    setSelectedStatus(index);
  };

  const resetDetails = () => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
  };

  const onSuccessGarage = (item: any) => {
    if (
      (item?.dealerId && userRoleId === UserRole?.venddealler) ||
      userRoleId === UserRole?.venddor
    ) {
      resetDetails();
      dispatch(VehicleActions.addVehicleField(item, true));
      dispatch(CategoryActions.fetchGarageCarDetailRequest(item?.garageId));
      navigation.navigate(ROUTE?.VehicleModal, {
        screen: __DEV__
          ? ROUTE?.ReviewValuationStep7Documents
          : ROUTE?.ReviewValuationStep1Specs,
        params: {
          item: item,
          flowType: Flow_Type?.inprocess,
        },
      });
      dispatch(
        VehicleActions.addVehicleFromRequest(ROUTE?.MUVERPIPELINEGARAGE)
      );
    } else {
      catchError(
        'Please claim the deal for further processing',
        Toast_Types.warning
      );
    }
  };

  const ValueMyVehicle = () => {
    dispatch(
      VehicleActions.getGarageItemRequest(
        item?.orderFunnel?.tradeInGarageId != null &&
          item?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase
          ? item?.orderFunnel?.tradeInGarageId
          : item?.orderFunnel?.garageId,
        onSuccessGarage
      )
    );
  };
  const setApproval = () => {
    let agreementItem = item?.orderFunnel?.agreement;
    let buyerApproved = agreementItem?.approvalOrderPaymentDetail
      ? true
      : false;
    let pipelineItem = item?.orderFunnel?.paymentDetail;

    let deliveryDate = pipelineItem?.deliveryDate
      ? pipelineItem?.deliveryDate
      : agreementItem?.deliveryDate
      ? agreementItem?.deliveryDate
      : new Date();
    let pipelineItemApproval = agreementItem?.approvalOrderPaymentDetail;
    let decisionJsn =
      agreementItem?.approvalOrderPaymentDetail?.approvalDecisionJson;
    setDecision(
      user.roleId === UserRole?.venddor && decisionJsn
        ? {...decisionJson, ...JSON.parse(decisionJsn)}
        : decisionJson
    );

    let frequency = buyerApproved
      ? pipelineItemApproval?.frequency === 12
        ? PAYMENTFREQUENCY[0].name
        : pipelineItemApproval?.frequency === 26
        ? PAYMENTFREQUENCY[1].name
        : PAYMENTFREQUENCY[2].name
      : pipelineItem?.frequency === 12
      ? PAYMENTFREQUENCY[0].name
      : pipelineItem?.frequency === 26
      ? PAYMENTFREQUENCY[1].name
      : PAYMENTFREQUENCY[2].name;
    setApprovalList([
      {
        id: 0,
        heading: 'Vehicle Price',
        value: pipelineItem?.totalPrice,
        isTextInput: true,
        isDisabled: true,
        decision: decision?.isPurchased,
        ischeck: true,
      },
      {
        id: 1,
        heading: 'Chosen Extras + Prot. Plans',

        value:
          pipelineItem?.protectionPlanPrice + pipelineItem?.accessoriesPrice,
        decision: decision?.isChoosenExtra,
        ischeck: true,
      },
      {
        id: 2,
        heading: 'Cosmetic Repair',
        value: pipelineItem?.demagesPrice ? pipelineItem?.demagesPrice : 0,
        decision: decision?.isDemagesPrice,
        ischeck: true,
      },
      {
        id: 3,
        heading: 'Essentials',
        value: pipelineItem?.essentials,
        decision: decision?.isPurchased,
        ischeck: true,
      },
      {
        id: 4,
        heading: 'Excemption',
        disabled: !excemptionValue,
        list: EXCEMPTION,
        value: EXCEMPTION[0].name,
        isPicker: true,
        decision: decision?.isExemption,
        ischeck: true,
      },
      {
        id: 5,
        heading: 'Tax Rate',
        list: TAXRATE,
        disabled: excemptionValue,
        value: !excemptionValue
          ? buyerApproved
            ? pipelineItemApproval?.provincialTaxRate
              ? pipelineItemApproval?.provincialTaxRate
              : 0
            : pipelineItem?.provincialTaxRate
            ? pipelineItem?.provincialTaxRate
            : 0
          : 0,
        isPicker: true,
        decision: decision?.isGST,
        ischeck: true,
      },
      {
        id: 6,
        heading: 'Tax Amount',
        value: buyerApproved
          ? pipelineItemApproval?.gst
            ? pipelineItemApproval?.gst
            : 0
          : pipelineItem?.gst
          ? pipelineItem?.gst
          : 0,
        decision: decision?.isGST,
        ischeck: true,
      },
      {
        id: 7,
        heading: 'Trade ',
        value: buyerApproved
          ? pipelineItem?.estimatedTradinInPrice
            ? pipelineItem?.estimatedTradinInPrice
            : 0
          : pipelineItem?.estimatedTradinInPrice
          ? pipelineItem?.estimatedTradinInPrice
          : 0,
        decision: decision?.isPurchased,
        ischeck: false,
      },
      {
        id: 8,
        heading: 'Lien Amount',
        value: agreementItem?.amountRemaining
          ? agreementItem?.amountRemaining
          : 0,
        isTextInput: true,
        decision: decision?.isPurchased,
        ischeck: false,
      },
      {
        id: 9,
        heading: 'Cash Down',
        isTextInput: true,
        disabled: false,
        value: buyerApproved
          ? pipelineItemApproval?.cashDown
            ? pipelineItemApproval?.cashDown
            : 0
          : pipelineItem?.cashDown
          ? pipelineItem?.cashDown
          : 0,
        decision: decision?.isCashDown,
        ischeck: true,
      },
      {
        id: 10,
        heading: 'Amount Financed',
        value: buyerApproved
          ? pipelineItem?.estimatedFinancePrice
            ? pipelineItem?.estimatedFinancePrice
            : 0
          : pipelineItem?.estimatedFinancePrice
          ? pipelineItem?.estimatedFinancePrice
          : 0,
        decision: decision?.isAmountFinanced,
        ischeck: true,
      },
      {
        id: 11,
        heading: 'Frequency',
        disabled: false,
        list: PAYMENTFREQUENCY,
        value: pipelineItem?.frequency ? frequency : 0,

        name: pipelineItem?.frequency ? frequency : 0,
        isPicker: true,
        decision: decision?.isFrequency,
        ischeck: true,
      },
      {
        id: 12,
        heading: 'Term',
        disabled: false,
        list: PRICELIST,
        value: buyerApproved
          ? pipelineItemApproval?.lengthOfLoan
            ? pipelineItemApproval?.lengthOfLoan
            : 0
          : pipelineItem?.lengthOfLoan
          ? pipelineItem?.lengthOfLoan
          : 0,
        isPicker: true,
        decision: decision?.isTerm,
        ischeck: true,
      },
      {
        id: 13,
        heading: 'Rate',
        disabled: false,
        isTextInput: true,
        value: buyerApproved
          ? pipelineItemApproval?.apr
            ? pipelineItemApproval?.apr
            : 0
          : pipelineItem?.apr
          ? pipelineItem?.apr
          : 0,
        decision: decision?.isRate,
        ischeck: true,
      },
      {
        id: 14,
        heading: 'Payment',
        disabled: false,
        value: buyerApproved
          ? pipelineItemApproval?.perPayment
            ? pipelineItemApproval?.perPayment
            : 0
          : pipelineItem?.perPayment
          ? pipelineItem?.perPayment
          : 0,
        isTextInput: true,
        isDisabled: true,
        decision: decision?.isMonthlyPayment,
        ischeck: true,
      },
      {
        id: 15,
        heading: ' ',
        value: '-1',
      },
      {
        id: 16,
        heading: 'Delivery Date',
        value: deliveryDate,
        isDate: true,
        decision: decision?.isDeliveryDate,
        ischeck: true,
      },
      {
        id: 17,
        heading: 'Payment Date',
        value: item?.orderFunnel?.agreement?.paymentDate
          ? newDateFormat(item?.orderFunnel?.agreement?.paymentDate)
          : 'TBD', //PaymentDate ? PaymentDate : DeliveryDate,
        isDate: false,
        isDisabled: true,
        decision: decision?.isPaymentDate,
        ischeck: true,
      },
      {
        id: 18,
        heading: 'Estimated Profit Share',
        value:
          userRoleId === UserRole?.venddor
            ? '$' + agreementItem?.buyerEstProfit
            : '$' + agreementItem?.dealerEstProfit,
        decision: true,
        ischeck: true,
      },
    ]);
  };
  /**
   *Function used to check funding steps for next steps
   * @param item
   */
  const onPressCheckFunding = (item1: any) => {
    let pipelineDealItem = {...item?.pipeLineDealStatus};
    let fullItem = {...item, type: PipeLineType.InProcess};

    if (item1?.key === MODIFICATIONTYPES.isVehicleAsDescribed) {
      pipelineDealItem.isVehicleAsDescribed = item1?.status ? false : true;
      pipelineDealItem.modificationType =
        MODIFICATIONTYPES.isVehicleAsDescribed;
      setAsDescribed(!asDescribed);
    }
    if (
      item1?.key === MODIFICATIONTYPES.isBankDetailsConfirmed &&
      asDescribed
    ) {
      pipelineDealItem.isBankDetailsConfirmed = item1?.status ? false : true;
      pipelineDealItem.modificationType =
        MODIFICATIONTYPES.isBankDetailsConfirmed;
      setIsBankDetails(!isBankDetails);
    }
    if (
      item1?.key === MODIFICATIONTYPES.isPaymentSentReceived &&
      isBankDetails
    ) {
      pipelineDealItem.isPaymentSentReceived = item1?.status ? false : true;
      pipelineDealItem.modificationType =
        MODIFICATIONTYPES.isPaymentSentReceived;
      setPaymentSent(!paymentSent);
    }

    fullItem.pipeLineDealStatus = pipelineDealItem;

    dispatch(
      PipeLineActions.updateDealStatusRequest(pipelineDealItem, fullItem)
    );
  };
  /**
   *Function used to check aftersales steps for next steps
   * @param item
   */
  const onPressCheckAfterSales = (item1: any) => {
    let pipelineDealItem = {...item?.pipeLineDealStatus};
    let fullItem = {...item, type: PipeLineType.InProcess};
    if (item1?.key === MODIFICATIONTYPES.isDayCallback) {
      pipelineDealItem.isDayCallback = item1?.status ? false : true;
      pipelineDealItem.modificationType = MODIFICATIONTYPES.isDayCallback;
      setIsDayCallback(!isDayCallback);
    }
    if (item1?.key === MODIFICATIONTYPES.isWeekCallback && isDayCallback) {
      pipelineDealItem.isWeekCallback = item1?.status ? false : true;
      pipelineDealItem.modificationType = MODIFICATIONTYPES.isWeekCallback;
      setIsWeekCallback(!isWeekCallback);
    }
    if (item1?.key === MODIFICATIONTYPES.isMonthCallback && isWeekCallback) {
      pipelineDealItem.isMonthCallback = item1?.status ? false : true;
      pipelineDealItem.modificationType = MODIFICATIONTYPES.isMonthCallback;
      setIsMonthCallback(!isMonthCallback);
    }
    fullItem.pipeLineDealStatus = pipelineDealItem;

    dispatch(
      PipeLineActions.updateDealStatusRequest(pipelineDealItem, fullItem)
    );
  };
  /**
   *Function used to check funding steps to show details
   * @param i
   */
  const onPressFundingOpen = (i: any) => {
    let data = fundingListSmall;
    data[i - 1].open = !data[i - 1].open;
    setopen(!open);
  };
  /**
   *Function used to check after sales steps to show details
   * @param i
   */
  const onPressAfterSalesOpen = (i: any) => {
    let data = afterSales;
    data[i - 1].open = !data[i - 1].open;
    setAfterSales(data);
    setopen(!open);
  };
  /**
   *Function used to change check icon
   */
  const onPressCheck = () => {
    setcheck(!check);
  };
  /**
   * Function used to on blur text input to set values
   * @param val
   */
  const onBlur = (val: any) => {
    setNotes(val);
  };
  const onSuccess = () => {
    setloader(false);
  };
  /**
   *Function used to fund deal to go on next step
   * @param uri
   */
  const onFundingDeal = (fullItem: any) => {
    setloader(true);
    let payLoadData = {
      ...fullItem,
      pipeLineDealStatus: {
        ...fullItem?.pipeLineDealStatus,
        cashFundedDate: new Date(),
        modificationType: MODIFICATIONTYPES.isCashFunnded,
        garagePipelineStatusId: 5,
      },
    };
    filter.step = 5;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      payLoadData,
      NotificationType?.TradePurcchaseVenddorModify
    );
    dispatch(
      PipeLineActions.updateDealStatusRequest(
        payLoadData?.pipeLineDealStatus,
        fullItem
      )
    );
    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        {},
        filter,
        onSuccess,
        notification
      )
    );
  };

  /**
   *Function used to modify deal to go on next step
   * @param item
   */
  const modifyDeal = () => {
    let payLoadData = {
      ...items,
      pipeLineDealStatus: {
        ...items?.pipeLineDealStatus,
        garagePipelineStatusId: 3,
      },
    };
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      payLoadData,
      NotificationType?.TradePurcchaseVenddorModify
    );
    dispatch(
      PipeLineActions.addUpdatePipelineDealStatusRequest(
        payLoadData,
        notification
      )
    );
  };

  ////Home Row is used  in address row and step 4 ////
  let items = item;
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.container}>
      {!loader ? (
        <>
          <SimpleButtons
            length={length}
            items={item}
            type={PipeLineType.InProcess}
            userRoleId={userRoleId}
            loading={loading}
            price={pendingListFinance[0].value}
          />
          <StatusListLarge
            item={item}
            selected={selectedStatus - 1}
            selectedId={selectedStatus - 1}
            onPress={onPressStatus}
          />
          {selectedStatus === 1 && (
            <RenderStep1
              updatedDate={item?.orderFunnel?.updatedDate}
              inFunnelList={inFunnelList}
              onPressCheck={onPressCheck}
            />
          )}
          {selectedStatus === 2 && (
            <RenderStep2
              initialStatus={initialStatus}
              selectedGarageItem={selectedGarageItem}
              pendingList1={
                item?.orderFunnel?.paymentDetail?.paymentType === 1
                  ? pendingListFinance
                  : pendingListCash
              }
              modifyDeal={modifyDeal}
              user={user}
            />
          )}
          {selectedStatus === 3 && (
            <RenderStep3
              user={user}
              fullItem={item}
              filter={filter}
              paymentDate={
                fundingItem?.data?.pipelineFundingStatus?.paymentDate
              }
              ValueMyVehicle={ValueMyVehicle}
              approvalList={approvalList}
              selectedAgreement={selectedAgreement}
              buyerApproval={buyerApproval}
              notes={notes}
              isConditional={conditional}
              onBlur={onBlur}
              setApproval={setApproval}
              decisionList={decision}
            />
          )}
          {selectedStatus === 4 && (
            <RenderStep4
              disabled={
                asDescribed && isBankDetails && paymentSent && initialStatus < 5
              }
              item={item}
              fundingItem={fundingItem}
              dealType={dealType}
              bankDetails={bankDetails}
              fundingListSmall={fundingListSmall}
              onPressFundingOpen={onPressFundingOpen}
              onPressCheckFunding={onPressCheckFunding}
              onFundingDeal={onFundingDeal}
            />
          )}
          {selectedStatus === 5 && (
            <RenderStep5 item={items} navigation={navigation} />
          )}
          {selectedStatus === 6 && (
            <RenderStep6
              item={item}
              afterSales={afterSales}
              onPressCheckAfterSales={onPressCheckAfterSales}
              onPressAfterSalesOpen={onPressAfterSalesOpen}
              payload={{PipelineDetailId: item?.id, GarageId: item?.garageId}}
            />
          )}
        </>
      ) : (
        <Loader loading={true} style={styles.BottomLoader} />
      )}
    </View>
  );
};
/////////////STYLES/////////
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBgColor,
  },
  delivery: {
    alignItems: 'center',
  },
  emptyView: {
    padding: responsiveWidth(2),
    backgroundColor: Colors.primaryBgColor,
    width: responsiveWidth(100),
  },
  BottomLoader: {
    height: responsiveHeight(50),
  },
  flatListContainer: {
    paddingVertical: responsiveHeight(5),
    backgroundColor: Colors.primary,
  },
  heading: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    marginTop: responsiveHeight(4),
  },
  containerApproval: {
    backgroundColor: Colors.primaryBgColor,
  },
  modifyBtn: {
    margin: responsiveHeight(2),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(5),
  },
  dealSubmitBtn: {
    height: responsiveHeight(9),
    marginBottom: responsiveHeight(5),
    margin: responsiveHeight(2),
  },
  dealView: {
    marginBottom: responsiveHeight(5),
  },
  dealText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    marginLeft: responsiveWidth(1),
  },
  tabContainer: {
    backgroundColor: Colors.grey,
  },
  button: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    backgroundColor: Colors.primaryButton,
  },
  modify: {
    margin: responsiveHeight(2),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(5),
    height: responsiveHeight(9),
  },
  containerFunding: {
    paddingBottom: responsiveHeight(7),
  },
  loader: {
    backgroundColor: Colors.primaryBgColor,
    alignItems: 'center',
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
  innerViewHome: {
    height: responsiveHeight(6),
    flexDirection: 'row',
    width: responsiveWidth(90),
    justifyContent: 'space-between',
  },
  addressHeading: {
    fontSize: FONT_SIZE.medium,
    fontWeight: 'bold',
    marginTop: responsiveHeight(1.5),
    textTransform: 'uppercase',
    color: Colors.white,
  },
  imageHome: {
    position: 'absolute',
    right: responsiveWidth(6),
    zIndex: 1,
  },
  deliveryContainer: {
    marginBottom: responsiveHeight(10),
  },
  afterSale: {
    backgroundColor: Colors.primaryBgColor,
  },
  btnView: {
    height: responsiveHeight(20),
  },
  address: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    lineHeight: responsiveHeight(3),
  },
  headingItem: {
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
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
  addressViewCheckList: {
    flexDirection: 'row',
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
    width: responsiveWidth(85),
  },
  checkViewStep2: {
    position: 'absolute',
    alignItems: 'center',
    zIndex: 1,
  },
  mainViews: {
    backgroundColor: Colors.primaryBgColor,
  },
  submissionView: {
    marginTop: responsiveHeight(4),
  },
  undoView: {
    marginLeft: responsiveWidth(5),
    alignItems: 'center',
    marginTop: responsiveHeight(3),
    flexDirection: 'row',
  },
  undoText: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontWeight: 'bold',
  },
  cosignView: {
    flex: 1,
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    width: responsiveWidth(90),
    flexDirection: 'row',
    alignItems: 'center',
  },
  undoText1: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  undoText2: {
    color: Colors.lightOrange,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
  },
  coSinerBtn: {
    marginHorizontal: responsiveHeight(2),
    height: responsiveHeight(9),
    backgroundColor: Colors.primaryButton,
    marginTop: responsiveHeight(5),
  },
  dealBtn: {
    margin: responsiveHeight(2),
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(5),
  },
  approveBtn: {
    margin: responsiveHeight(2.5),
    backgroundColor: Colors.primaryButton,
    height: responsiveHeight(8.5),
    marginBottom: responsiveHeight(7),
  },
  deliveredBtn: {
    margin: responsiveHeight(2),
    marginVertical: responsiveHeight(5),
  },
  closeBtn: {
    margin: responsiveHeight(2),
    marginVertical: responsiveHeight(5),
    height: responsiveHeight(8.5),
  },
  dateStyle: {
    color: 'white',
    textAlign: 'right',
    fontSize: FONT_SIZE.small,
    marginTop: responsiveHeight(1),
    bottom: responsiveHeight(1),
    padding: responsiveWidth(4),
  },
  description: {
    color: Colors.white,
    lineHeight: responsiveHeight(3),
    marginTop: responsiveHeight(4),
  },
  unlock: {
    flexDirection: 'row',
    width: responsiveWidth(90),
    marginVertical: responsiveHeight(4),
    alignItems: 'center',
    alignSelf: 'center',
  },
  save: {
    color: Colors.white,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.x4Large,
  },
  heart: {
    alignItems: 'center',
    marginTop: responsiveHeight(10),
    justifyContent: 'center',
    flexDirection: 'row',
  },
  box: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    margin: responsiveWidth(5),
    marginTop: responsiveHeight(2),
    color: Colors.white,
    height: responsiveHeight(39),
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
});
export default MuverPipeLineGarage;
