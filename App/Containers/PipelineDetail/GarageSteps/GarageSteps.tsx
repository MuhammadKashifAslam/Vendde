import {cloneDeep} from '../../../Utilities';
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {Loader, SimpleButtons, StatusListLarge} from '../../../Components';
import {
  dateFormat,
  Flow_Type,
  MODIFICATIONTYPES,
  NotificationType,
  Toast_Types,
  PENDING,
  UserRole,
  PipeLineType,
  currentDate,
} from '../../../Constants';
import {
  CategoryActions,
  FunnelActions,
  PipeLineActions,
  VehicleActions,
} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {setNotificationPayload} from '../../../Utilities/notification-handler';

import {getWebBaseUrl} from '../../../Constants/BaseUrl';
import {catchError, getCommaSeparatedValue} from '../../../Utilities';
import {
  AftersalesGarage,
  ApprovalGarage,
  DeliveryGarage,
  FundingGarage,
  InFunnelGarage,
  ListingGarage,
  PendingGarage,
} from '../PipelineIndex';
export interface Props {
  navigation: any;
  item: any;
  apiPayload: any;
  userRoleId: any;
  renderBottom: any;
  length: any;
  filter: any;
  loading: any;
}
const Steps: React.FC<Props> = ({
  navigation,
  item,
  apiPayload,
  userRoleId,
  renderBottom,
  length,
  filter,
  loading,
}) => {
  //////////CONTANTS///////////////////
  const dispatch = useDispatch();
  const setPickUpAddress = useSelector(
    (state: IState) => state?.pipeline?.setPickUpAddress
  );
  const memberEmail = useSelector(
    (state: IState) =>
      state?.pipeline?.pipeLineOverViewDetails?.data?.member?.email
  );

  //////////HOOKS///////////////////

  const [estimatedPrice, setEstimatedPrice] = useState('');
  const [select, setSelect] = useState(
    item?.pipeLineDealStatus?.garagePipelineStatusId - 1
  );
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const user = useSelector((state: IState) => state?.user?.user);
  let arryItem = {
    id: 0,
    title: '',
    isDollar: false,
    value: 0,
    open: '',
  };
  const [step2Sell, setStep2Sell] = useState([PENDING]);
  const [step3Sell, setStep3Sell] = useState([arryItem]);
  const [step2consign, setStep2consign] = useState([arryItem]);
  const [step3Consign, setStep3Consign] = useState([arryItem]);
  const [step4listing, setStep4listing] = useState([arryItem]);
  const [step6Sell, setStep6Sell] = useState([arryItem]);
  const [step6Consign, setStep6Consign] = useState([arryItem]);
  const [stepLoader, setStepLoader] = useState(false);
  const [payload, setPayload] = useState({});
  const [loader, setLoader] = useState(true);
  const [open, setopen] = useState(false);
  const [isMuver, setIsMuver] = useState();
  const [isAgency, setIsAgency] = useState();
  const [isMember, setIsMember] = useState(false);
  const [asDescribed, setAsDescribed] = useState(false);
  const [isBankDetails, setIsBankDetails] = useState(false);
  const [paymentSent, setPaymentSent] = useState(false);
  const [classId, setClassId] = useState();
  const [isDayCallback, setIsDayCallback] = useState(false);
  const [isWeekCallback, setIsWeekCallback] = useState(false);
  const [isMonthCallback, setIsMonthCallback] = useState(false);
  const [isVenddeMember, setIsVenddeMember] = useState(
    memberEmail === 'venddemember@gmail.com' ||
      memberEmail === 'garage@vendde.com'
  );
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
      title: 'Giving Back Call',
      key: MODIFICATIONTYPES.isMonthCallback,
      description:
        'This is the time to allow our vision to shine. With every transaction, Vendde will fund a charitable portfolio that will plant 100 trees. During this call you should shed some light on this initiative and the positive impact on the world that you’ve both helped achieve. A certificate of contribution will be provided to your member to share with their network as they please.\n\nYou may also be looking to actively grow your book of business, so this is the time to ask for a referral. The greatest compliment from your member is a referral to someone they know that could benefit from your experience, so feel free to send them a unique referral link to help you connect with more automotive buyers and sellers.\n\nThis call should occur after 31 days post delivery. ',
      status: false,
      open: false,
    },
  ]);
  /**
   * To get all Details for a garage
   */
  useEffect(() => {
    dispatch(CategoryActions.fetchCarDetailRequest(item?.garageId));
    onSelectDate(new Date());
    setTimeout(() => {
      setLoader(false);
    }, 500);
  }, []);
  /**
   * To set all Details for  step-6
   */
  useEffect(() => {
    setAsDescribed(item?.pipeLineDealStatus?.isVehicleAsDescribed);
    setIsBankDetails(item?.pipeLineDealStatus?.isBankDetailsConfirmed);
    setPaymentSent(item?.pipeLineDealStatus?.isPaymentSentReceived);
    setIsDayCallback(item?.pipeLineDealStatus?.isDayCallback);
    setIsWeekCallback(item?.pipeLineDealStatus?.isWeekCallback);
    setIsMonthCallback(item?.pipeLineDealStatus?.isMonthCallback);
    setSelect(item?.pipeLineDealStatus?.garagePipelineStatusId - 1);
  }, [item?.pipeLineDealStatus]);
  /**
   * To set all Details for a step-2-3-4
   */
  useEffect(() => {
    var date1 = new Date(item?.listedVehicle?.listingStartDate);
    var date2 = new Date(item?.listedVehicle?.listingEndDate);
    // To calculate the time difference of two dates
    var differenceInTime = date2.getTime() - date1.getTime();
    var remainingTime = date2.getTime() - new Date().getTime();
    // To calculate the no. of days between two date
    var Difference_In_Days = differenceInTime / (1000 * 3600 * 24);
    var remainingDays = remainingTime / (1000 * 3600 * 24);
    let duration =
      remainingDays <= 0
        ? '0 Days'
        : (isVenddeMember
            ? getFormatedStringFromDays(remainingDays)
            : Math.round(remainingDays) + ' Days') || 0;
    let agreement = item?.orderFunnel?.agreement;
    let sellerPrice = agreement?.sellerEstimatedPrice;
    let buyerPrice =
      agreement?.dealerEstimatedPrice && agreement?.isDealerApproved
        ? agreement?.dealerEstimatedPrice
        : agreement?.buyerEstimatedPrice;
    if (agreement?.dealerEstimatedPrice && agreement.isDealerApproved) {
      setEstimatedPrice(agreement?.dealerEstimatedPrice);
    } else {
      if (agreement?.buyerEstimatedPrice) {
        setEstimatedPrice(agreement?.buyerEstimatedPrice);
      } else {
        setEstimatedPrice(sellerPrice);
      }
    }

    let amountRem = agreement?.amountRemaining;
    let lienAmount = amountRem ? amountRem : 0;
    //for Step 2 (Pending)
    let lienAmountByMember =
      sellerPrice - amountRem < 0 ? Math.abs(sellerPrice - amountRem) : 0.0;
    let lienAmountToMember =
      sellerPrice - amountRem > 0 ? Math.abs(sellerPrice - amountRem) : 0.0;
    //for Step 3 (Approval)
    let iGotThis = !item?.garageItem?.garageValuation?.garageAssociatedUserId
      ? true
      : false;
    let iGotThisPrice =
      iGotThis && agreement?.dealerEstimatedPrice && agreement?.isDealerApproved
        ? agreement?.dealerEstimatedPrice
        : agreement?.sellerEstimatedPrice;
    let amountByMember3 =
      iGotThisPrice - amountRem < 0 ? Math.abs(iGotThisPrice - amountRem) : 0.0;
    let amountToMember3 =
      iGotThisPrice - amountRem > 0 ? Math.abs(iGotThisPrice - amountRem) : 0.0;
    let lienAmountByMember3 =
      buyerPrice - amountRem < 0 ? Math.abs(buyerPrice - amountRem) : 0.0;
    let lienAmountToMember3 =
      buyerPrice - amountRem > 0 ? Math.abs(buyerPrice - amountRem) : 0.0;
    let listingStartDate = new Date(
      item?.pipeLineDealStatus?.garagePipelineStatusId > 2
        ? item?.listedVehicle?.listingStartDate
        : new Date()
    );
    let deliveryDate = new Date(agreement?.deliveryDate);
    let paymentDate = new Date(agreement?.deliveryDate);
    paymentDate.setDate(paymentDate.getDate() + 7);
    let listingEndDate = new Date(listingStartDate);
    listingEndDate.setDate(listingEndDate.getDate() + 30);
    let paymentDateSelected = item?.orderFunnel?.agreement?.paymentDate
      ? dateFormat(item?.orderFunnel?.agreement?.paymentDate)
      : item?.pipeLineDealStatus?.garagePipelineStatusId > 4 &&
        item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
      ? dateFormat(item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate)
      : 'TBD';
    let deliveryDateSelected =
      item?.pipeLineDealStatus?.garagePipelineStatusId > 4 &&
      item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
        ? dateFormat(
            item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
          )
        : deliveryDate
        ? dateFormat(deliveryDate)
        : 'TBD';

    setIsAgency(agreement?.isDealerApproved);
    setIsMember(agreement?.isSellerApproved);
    setIsMuver(agreement?.isBuyerApproved);
    setStep2Sell([
      {
        id: 1,
        title: 'Selling Price',
        isDollar: true,
        value: sellerPrice,
      },
      {
        id: 2,
        isDollar: true,
        title: 'Lien Amount',
        value: lienAmount,
      },
      {
        id: 3,
        isDollar: true,
        title: 'Lien Amount Paid By Member',
        value: lienAmountByMember,
      },
      {
        id: 4,
        title: 'Amount Paid To Member',
        isDollar: true,
        value: lienAmountToMember,
      },
      {
        id: 5,
        title: 'Delivery Date',
        isDate: true,
        value: deliveryDateSelected,
      },
      {
        id: 6,
        title: 'Payment Date',
        isDate: true,
        value: paymentDateSelected,
      },
    ]);
    setStep2consign([
      {
        id: 1,
        status: 'pending',
        title: 'Listing Price',
        isDollar: true,
        value: item?.garageItem?.garageValuation?.consignListingPrice
          ? Math.round(item?.garageItem?.garageValuation?.consignListingPrice)
          : 0,
      },
      {
        id: 1,
        status: 'pending',
        title: 'Selling Price',
        isDollar: true,
        value: sellerPrice,
      },
      {
        id: 2,
        status: 'unCheck',
        title: 'Lien Amount',
        isDollar: true,
        value: lienAmount,
      },
      {
        id: 3,
        title: 'Lien Amount Paid By Member',
        isDollar: true,
        value: lienAmountByMember,
      },
      {
        id: 4,
        status: 'pending',
        title: 'Amount Paid To Member',
        isDollar: true,
        value: lienAmountToMember,
      },
      {
        id: 5,
        status: 'unCheck',
        title: 'Listing Start Date',
        isDate: false,
        value:
          item?.pipeLineDealStatus?.garagePipelineStatusId < 4
            ? 'TBD'
            : dateFormat(item?.listedVehicle?.listingStartDate),
      },
      {
        id: 6,
        status: 'unCheck',
        title: 'Listing End Date',
        isDate: true,
        value:
          item?.pipeLineDealStatus?.garagePipelineStatusId < 4
            ? 'TBD'
            : dateFormat(item?.listedVehicle?.listingEndDate),
      },
      {
        id: 7,
        status: 'unCheck',
        title: 'Listing Duration',
        isDollar: false,
        value:
          item?.pipeLineDealStatus?.garagePipelineStatusId < 4
            ? 'TBD'
            : Difference_In_Days + ' Days',
      },
      {
        id: 8,
        status: 'unCheck',
        title: 'Is it Being Driven?',
        isDollar: false,
        value: item?.garageItem?.isItBeingDriven === true ? 'Yes' : 'No',
      },
      item?.garageItem?.isItBeingDriven
        ? {
            id: 9,
            status: 'unCheck',
            title: 'Kilometres Driven Per Day',
            isDollar: false,
            value: item?.garageItem?.kmsperday
              ? getCommaSeparatedValue(item?.garageItem?.kmsperday) + ' Km'
              : 0 + ' Km',
          }
        : {
            id: 9,
            status: ' ',
            title: ' ',
            isDollar: false,
            value: '  ',
          },
    ]);
    setStep3Sell([
      {
        id: 1,
        isCheck: false,
        title: 'Selling Price',
        value: estimatedPrice,
      },
      {
        id: 2,
        isCheck: false,
        title: 'Lien Amount',
        value: lienAmount,
      },
      {
        id: 3,
        isCheck: false,
        title: 'Lien Amount Paid By Member',
        value: iGotThis ? amountByMember3 : lienAmountByMember3,
      },
      {
        id: 4,
        isCheck: false,
        title: 'Amount Paid To Member',
        value: iGotThis ? amountToMember3 : lienAmountToMember3,
      },
      {
        id: 5,
        isCheck: true,
        title: 'Member Approved',
        value: agreement?.isSellerApproved,
      },
      {
        id: 6,
        isCheck: true,
        title: 'Venddor Approved',
        value: agreement?.isBuyerApproved,
      },
      {
        id: 7,
        isCheck: true,
        title: 'Vendde Approved',
        value: agreement?.isDealerApproved,
      },
    ]);
    setStep3Consign([
      {
        id: 1,
        status: 'pending',
        title: 'Listing Price',
        value: Math.round(agreement?.buyerListingPrice),
      },
      {
        id: 1,
        status: 'pending',
        title: 'Selling Price',
        value: estimatedPrice,
      },
      {
        id: 2,
        status: 'unCheck',
        title: 'Lien Amount',
        value: lienAmount,
      },
      {
        id: 3,
        status: 'check',
        title: 'Lien Amount Paid By Member',
        value: lienAmountByMember3,
      },
      {
        id: 4,
        status: 'pending',
        title: 'Amount Paid To Member',
        value: lienAmountToMember3,
      },
      {
        id: 5,
        isCheck: true,
        isDollar: false,
        title: 'Member Approved',
        value: agreement?.isSellerApproved,
      },
      {
        id: 6,
        isCheck: true,
        isDollar: false,
        title: 'Venddor Approved',
        value: agreement?.isBuyerApproved,
      },
      {
        id: 7,
        isCheck: true,
        isDollar: false,
        title: 'Vendde Approved',
        value: agreement?.isDealerApproved,
      },
    ]);
    setStep4listing([
      {
        id: 1,
        isDollar: false,
        title: 'Listing Price',
        isDate: false,
        value:
          '$' +
          getCommaSeparatedValue(
            Math.round(
              agreement?.buyerListingPrice || item?.listedVehicle?.listingPrice
            )
          ),
      },
      {
        id: 2,
        isDollar: false,
        title: 'Listing Start Date',
        isDate: true,
        value: dateFormat(item?.listedVehicle?.listingStartDate),
      },
      {
        id: 3,
        isDollar: false,
        title: 'Listing End Date',
        isDate: true,
        value: dateFormat(item?.listedVehicle?.listingEndDate),
      },
      {
        id: 4,
        isDollar: false,
        title:
          'Remaining ' + (duration.length ? duration.split(' ')[1] : 'Days'),
        isDate: false,
        value: duration,
      },
    ]);
  }, [
    item?.pipeLineDealStatus,
    item?.listedVehicle,
    item?.listedVehicle?.vehicleStatus,
    item?.orderFunnel?.agreement,
    estimatedPrice,
    setPickUpAddress?.data,
  ]);

  /**
   * To set data for step-6 and step-7
   */
  useEffect(() => {
    setStep6Consign([
      {
        id: 1,
        open: false,
        status: asDescribed
          ? asDescribed
          : item?.pipeLineDealStatus?.isVehicleAsDescribed,
        title: 'Confirm vehicle is as described',
        key: MODIFICATIONTYPES.isVehicleAsDescribed,
        description:
          'If your member is mailing a cheque, have them make it out to Vendde Dot Com INC. In the amount of $21,345.67. Twenty One Thousand Three Hundred Forty Five\n\nIf your member is sending a wire transfer\ndo that.',
      },
      {
        id: 2,
        open: false,
        status: isBankDetails
          ? isBankDetails
          : item?.pipeLineDealStatus?.isBankDetailsConfirmed,
        title: 'Bank Account Details Confirmed',
        key: MODIFICATIONTYPES.isBankDetailsConfirmed,
        description:
          'Once you’ve received confirmation of deposit from Accounting, check the “Payment Received” circle.\n\nOnce checked, the “Deal Funded” button is now available and you can proceed to deliver the vehicle to your member!',
      },
      {
        id: 3,
        open: false,
        status: paymentSent
          ? paymentSent
          : item?.pipeLineDealStatus?.isPaymentSentReceived,
        title: 'Payment Sent/Received',
        key: MODIFICATIONTYPES.isPaymentSentReceived,
        description:
          'Once you’ve received confirmation of deposit from Accounting, check the “Payment Received” circle.\n\nOnce checked, the “Deal Funded” button is now available and you can proceed to deliver the vehicle to your member!',
      },
    ]);
    setStep6Sell([
      {
        id: 1,
        open: false,
        status: asDescribed
          ? asDescribed
          : item?.pipeLineDealStatus?.isVehicleAsDescribed,
        title: 'Confirm vehicle is as described',
        key: MODIFICATIONTYPES.isVehicleAsDescribed,
        description:
          'Connect with the listing Venddor if you aren’t connected to them yourself\n\nThis step requires a conversation with the selling member to confirm important details and update the vehicle information accordingly. Since the vehicle has sold with an assumed amount of kilometers, please confirm the exact kilometers. Please also confirm the damage on the vehicle is still as described in the listing. It’s possible that the vehicle has incurred other damage while driving around since it’s been listed. You’ll need to identify this damage',
      },
      {
        id: 2,
        open: false,
        status: isBankDetails
          ? isBankDetails
          : item?.pipeLineDealStatus?.isBankDetailsConfirmed,
        title: 'Bank Account Details Confirmed',
        key: MODIFICATIONTYPES.isBankDetailsConfirmed,
        description:
          'Connect with the listing Venddor if you aren’t connected to them yourself\n\nThis step requires a conversation with both member parties. Purchasing members are required to connect the bank account of their choice to the platform through Flinks. This step will confirm their eligibility to transact by verifying their access to the cash needed to execute the transaction.\n\nSelling members are required to connect the bank account of their choice to confirm their account preference for the',
      },
      {
        id: 3,
        open: false,
        status: paymentSent
          ? paymentSent
          : item?.pipeLineDealStatus?.isPaymentSentReceived,
        title: 'Payment Sent/Received',
        key: MODIFICATIONTYPES.isPaymentSentReceived,
        description:
          'Chat with Vendde to confirm\n\nPlease reach out to Vendde to confirm payments have been sent or received and select the completion of this step once confirmed.',
      },
    ]);
  }, [item?.pipeLineDealStatus, asDescribed, isBankDetails, paymentSent]);

  /**
   * updates afterSales step if one of the checks is checked
   */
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
  const getFormatedStringFromDays = (numberOfDays) => {
    var years = Math.floor(numberOfDays / 365);
    var months = Math.floor((numberOfDays % 365) / 30);
    var days = Math.floor((numberOfDays % 365) % 30);

    return years
      ? years + ' Years'
      : months
      ? months + ' Months'
      : days + ' Days';
  };
  //////////COMPONENTS///////////////////

  ////Header is used  in main render ////
  const Header = ({}: any) => {
    return (
      <StatusListLarge
        item={item}
        selected={select}
        selectedId={select}
        onPress={(id: number) => {
          setSelect(id - 1);
        }}
      />
    );
  };

  /**
   *Function used to modify deal to go on next step
   */
  const modifyDeal = () => {
    if (
      (item.dealerId && userRoleId === UserRole?.venddealler) ||
      userRoleId === UserRole?.venddor
    ) {
      let payLoadData = {
        ...item,
        pipeLineDealStatus: {
          ...item?.pipeLineDealStatus,
          garagePipelineStatusId: 3,
        },
      };
      dispatch(
        PipeLineActions.updatePipeLineRequest(
          payLoadData,
          {},
          apiPayload,
          onSuccess,
          {}
        )
      );
    } else {
      catchError(
        'Please claim the deal for further processing',
        Toast_Types.warning
      );
    }
  };

  /**
   * Function used to modify deal to go on next step
   * @param val contains step number where the deal should go to.
   * @param paymentDate payment date added by user
   */
  const changeStep = (val: any, paymentDate: any = null) => {
    let agreement = cloneDeep(item?.orderFunnel?.agreement);
    setLoader(true);
    let payLoadData = {};
    if (val === 7 || val === 6) {
      payLoadData = {
        ...item,
        orderFunnel: {
          ...item?.orderFunnel,
          agreement: {
            ...item?.orderFunnel?.agreement,
            paymentDate: paymentDate,
            modificationType: MODIFICATIONTYPES.UPDATEDELIVERYDETAILS,
          },
        },
        pipeLineDealStatus: {
          ...item?.pipeLineDealStatus,
          garagePipelineStatusId: val,
          isVehicleAsDescribed: true,
          isBankDetailsConfirmed: true,
          isPaymentSentReceived: true,
        },
      };
    } else {
      payLoadData = {
        ...item,
        pipeLineDealStatus: {
          ...item?.pipeLineDealStatus,
          garagePipelineStatusId: val,
        },
      };
    }
    agreement.modificationType =
      userRoleId === UserRole?.venddor
        ? MODIFICATIONTYPES.MUVERUPDATE
        : MODIFICATIONTYPES.MUVOLOGISTUPDATE;
    apiPayload.step = val;
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      payLoadData,
      NotificationType?.TradePurcchaseVenddorModify
    );

    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        agreement,
        apiPayload,
        onSuccess,
        notification
      )
    );
  };
  /**
   * for opening dropDown of funding steps.
   * @param i for opening dropDown of specific index.
   */
  const onPressFundingOpen = (i: any) => {
    let deal = item?.orderFunnel?.orderFunnelTypeId;
    let data = deal === 2 ? step6Sell : step6Consign;
    data[i - 1].open = !data[i - 1].open;
    deal === 2 ? setStep6Sell(data) : setStep6Consign(data);
    setopen(!open);
  };
  /**
   * for opening dropDown of afterSales steps.
   * @param i for opening dropDown of specific index.
   */
  const onPressAfterSaleOpen = (i: any) => {
    let data = afterSales;
    data[i - 1].open = !data[i - 1].open;
    setAfterSales(data);
    setopen(!open);
  };
  //////////FUNCTIONS///////////////////
  /**
   * Function to set valuation values and navigate to valuation screen
   */

  const ValueMyVehicle = () => {
    if (
      (item?.dealerId && userRoleId === UserRole?.venddealler) ||
      userRoleId === UserRole?.venddor
    ) {
      let newPayload = {...item, listedVehicle: payload};
      resetDetails();
      dispatch(VehicleActions.addVehicleField(item?.garageItem, true));
      dispatch(
        PipeLineActions.setSelectedPipeLine(deal === 2 ? item : newPayload)
      );
      dispatch(
        CategoryActions.fetchGarageCarDetailRequest(item?.garageItem?.garageId)
      );

      navigation.navigate(ROUTE.VehicleModal, {
        screen: __DEV__
          ? ROUTE.ReviewValuationStep1Specs
          : ROUTE.ReviewValuationStep1Specs,
        params: {
          item: item,
          flowType: Flow_Type.pipeLine,
        },
      });

      dispatch(VehicleActions.addVehicleFromRequest(ROUTE.MUVERPIPELINEGARAGE));
    } else {
      catchError(
        'Please claim the deal for further processing',
        Toast_Types.warning
      );
    }
  };
  /**
   *
   */
  const resetDetails = () => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
  };
  /**
   * Function to check step in delivery step (DeliveryGarage)
   * @param item
   */
  const onPressCheckFunding = (checkedItem: any) => {
    if (
      checkedItem.key === MODIFICATIONTYPES.isVehicleAsDescribed ||
      (checkedItem.key === MODIFICATIONTYPES.isPaymentSentReceived &&
        isBankDetails) ||
      (checkedItem.key === MODIFICATIONTYPES.isBankDetailsConfirmed &&
        asDescribed)
    ) {
      let pipelineDealItem = {...item?.pipeLineDealStatus};
      let fullItem = {...item, type: PipeLineType.Garage};
      if (checkedItem.key === MODIFICATIONTYPES.isVehicleAsDescribed) {
        pipelineDealItem.isVehicleAsDescribed = true;
        pipelineDealItem.modificationType =
          MODIFICATIONTYPES.isVehicleAsDescribed;
        setAsDescribed(!asDescribed);
      }
      if (
        checkedItem.key === MODIFICATIONTYPES.isBankDetailsConfirmed &&
        asDescribed
      ) {
        pipelineDealItem.isVehicleAsDescribed = true;
        pipelineDealItem.isBankDetailsConfirmed = true;
        pipelineDealItem.modificationType =
          MODIFICATIONTYPES.isBankDetailsConfirmed;
        setIsBankDetails(!isBankDetails);
      }
      if (
        checkedItem.key === MODIFICATIONTYPES.isPaymentSentReceived &&
        isBankDetails
      ) {
        pipelineDealItem.isVehicleAsDescribed = true;
        pipelineDealItem.isBankDetailsConfirmed = true;
        pipelineDealItem.isPaymentSentReceived = true;
        pipelineDealItem.modificationType =
          MODIFICATIONTYPES.isPaymentSentReceived;
        setPaymentSent(!paymentSent);
      }

      fullItem.pipeLineDealStatus = pipelineDealItem;

      dispatch(
        PipeLineActions.updateDealStatusRequest(pipelineDealItem, fullItem)
      );
    }
  };
  /**
   * Function to check step in afterSales step (
   * @param item
   */
  const onPressCheckAfterSales = (checkedItem: any) => {
    if (
      checkedItem?.key === MODIFICATIONTYPES.isDayCallback ||
      (checkedItem?.key === MODIFICATIONTYPES.isWeekCallback &&
        isDayCallback) ||
      (checkedItem?.key === MODIFICATIONTYPES.isMonthCallback && isWeekCallback)
    ) {
      let pipelineDealItem = {...item?.pipeLineDealStatus};
      let fullItem = {...item, type: PipeLineType.Garage};
      if (checkedItem?.key === MODIFICATIONTYPES.isDayCallback) {
        pipelineDealItem.isDayCallback = true;
        pipelineDealItem.modificationType = MODIFICATIONTYPES.isDayCallback;
        setIsDayCallback(!isDayCallback);
      }
      if (checkedItem?.key === MODIFICATIONTYPES.isWeekCallback) {
        pipelineDealItem.isDayCallback = true;
        pipelineDealItem.isWeekCallback = true;
        pipelineDealItem.modificationType = MODIFICATIONTYPES.isWeekCallback;
        setIsWeekCallback(!isWeekCallback);
      }
      if (checkedItem?.key === MODIFICATIONTYPES.isMonthCallback) {
        pipelineDealItem.isDayCallback = true;
        pipelineDealItem.isWeekCallback = true;
        pipelineDealItem.isMonthCallback = true;
        pipelineDealItem.modificationType = MODIFICATIONTYPES.isMonthCallback;
        setIsMonthCallback(!isMonthCallback);
      }
      fullItem.pipeLineDealStatus = pipelineDealItem;
      dispatch(
        PipeLineActions.updateDealStatusRequest(pipelineDealItem, fullItem)
      );
    }
  };
  /**
   * Select date getting from picker
   * @param date
   */
  const onSelectDate = (date: Date) => {
    let startDate = new Date(date);

    startDate.setDate(startDate.getDate() + 30);
    const newArr = step2consign?.map((item, index) => {
      if (date) {
        if (item?.id === 5) {
          item.value = dateFormat(date);
        } else if (item?.id === 6) {
          item.value = dateFormat(startDate);
        }
      }
      return item;
    });
    setStep2consign([...newArr]);
    let data = {
      listingEndDate: startDate,
      listingStartDate: date,
    };
    setPayload({...payload, ...data});
  };
  /**
   * Get data
   */
  const onGetData = (val: any) => {
    if (val) {
      let agreement = cloneDeep(item?.orderFunnel?.agreement);
      let listingEndDate =
        isVenddeMember &&
        currentDate(item?.listedVehicle?.listingStartDate)
          .add(20, 'years')
          .format();
      let listedVehicle = {
        ...val,
        vehicleStatus: 3,
        lockedBy: val?.lockedBy ? val?.lockedBy : 0,
        listedById: val?.listedBy,
        ...(isVenddeMember ? {listingEndDate: listingEndDate} : null),
      };
      agreement.listedVehcile = listedVehicle;
      agreement.modificationType = MODIFICATIONTYPES.LISTCAR;
      agreement.classId = classId;
      agreement.isAgreementCompleted = true;
      let payLoadData = {
        ...item,
        listedVehicle: listedVehicle,
        orderFunnel: {
          ...item?.orderFunnel,
          agreement: {...agreement},
        },
        pipeLineDealStatus: {
          ...item.pipeLineDealStatus,
          garagePipelineStatusId: 4,
        },
      };

      let notification = setNotificationPayload(
        user,
        pipeLineDetailInProcess?.data?.member,
        payLoadData,
        NotificationType.TradePurcchaseVenddorModify
      );
      catchError(
        'You have successfully listed this vehicle.',
        Toast_Types.success
      );
      dispatch(
        PipeLineActions.updatePipeLineRequest(
          payLoadData,
          agreement,
          apiPayload,
          onSuccessList,
          notification
        )
      );
    } else {
      catchError();
    }
  };
  /**
   * List Vehicle after approval step
   */
  const listVehicle = (id: Number) => {
    setStepLoader(true);
    setClassId(id);
    let payload = {
      buyerId: item?.orderFunnel?.agreement.buyerId,
      garageId: item?.garageId,
    };
    dispatch(PipeLineActions.getListedVehicleRequest(payload, onGetData));
  };
  const generateSharedLink = (garage: Object, listingId: Number) => {
    let url = '';
    let baseUrl = getWebBaseUrl();
    url = baseUrl + 'marketPlace/';
    let link =
      url +
      listingId +
      '-' +
      garage?.year +
      '-' +
      garage?.makeName +
      '-' +
      garage?.modelName;
    return link;
  };
  /**
   * On api succcess of List Vehicle send mail to member
   */
  const onSuccessList = () => {
    let link = generateSharedLink(
      item?.garageItem,
      item?.listedVehicle?.listingId
    );
    let emailPayload = {
      garageId: item?.garageId,
      navLink: link,
      yearMakeModel:
        item?.garageItem?.year +
        '-' +
        item?.garageItem?.makeName +
        '-' +
        item?.garageItem?.modelName,
      listedBy: item?.garageId?.listedById,
      toUserEmail: memberEmail,
      isListVehicle: true,
    };
    dispatch(PipeLineActions.sendEmailRequest(emailPayload));
    setStepLoader(false);
    setLoader(false);
    renderBottom(true);
    dispatch(VehicleActions.onReloadMarketPlace());
  };
  /**
   * On api succcess
   */
  const onSuccess = () => {
    setStepLoader(false);
    setLoader(false);
    renderBottom(true);
    dispatch(VehicleActions.onReloadMarketPlace());
  };
  let deal = item?.orderFunnel?.orderFunnelTypeId;

  //////////MAIN RENDER///////////////////April 16th, 2021
  return (
    <>
      <SimpleButtons
        length={length}
        items={item}
        loading={loading}
        type={PipeLineType.Garage}
        userRoleId={userRoleId}
        price={
          item?.orderFunnel?.agreement?.buyerEstimatedPrice
            ? item?.orderFunnel?.agreement?.buyerEstimatedPrice
            : item?.orderFunnel?.agreement?.sellerEstimatedPrice
        }
      />
      <Header />
      {stepLoader && <Loader loading={true} fullScreen />}
      {select === 0 && (
        <InFunnelGarage
          createdDate={item?.orderFunnel?.agreement?.createdDate}
        />
      )}
      {select === 1 && (
        <PendingGarage
          userType={userRoleId}
          item={deal === 2 ? step2Sell : step2consign}
          selectedItem={item}
          status={item?.pipeLineDealStatus?.garagePipelineStatusId}
          ValueMyVehicle={ValueMyVehicle}
          modifyDeal={modifyDeal}
        />
      )}
      {select === 2 && (
        <ApprovalGarage
          userType={userRoleId}
          deal={deal}
          changeStep={changeStep}
          loader={loader}
          filter={filter}
          roleId={userRoleId}
          orderFunnelId={item?.orderFunnel?.orderFunnelId}
          agreement={item?.orderFunnel?.agreement}
          isAgency={isAgency}
          ValueMyVehicle={ValueMyVehicle}
          listVehicle={listVehicle}
          item={deal === 3 ? step3Consign : step3Sell}
          selectedItem={item}
          status={item?.pipeLineDealStatus?.garagePipelineStatusId}
          disable={isMuver && isMember && isAgency}
        />
      )}
      {select === 3 &&
        (deal === 2 ? (
          <DeliveryGarage item={item} navigation={navigation} />
        ) : (
          deal === 3 && (
            <ListingGarage
              item={step4listing}
              apiPayload={apiPayload}
              pipelineItem={item}
              roleId={userRoleId}
              onSelectDate={onSelectDate}
              vehicleStatus={item?.listedVehicle?.vehicleStatus}
              changeStep={changeStep}
              status={item?.pipeLineDealStatus?.garagePipelineStatusId}
              loader={loader}
            />
          )
        ))}
      {select === 4 &&
        (deal === 2 ? (
          <FundingGarage
            deal={deal}
            status={item?.pipeLineDealStatus?.garagePipelineStatusId}
            item={deal === 2 ? step6Sell : step6Consign}
            loader={loader}
            fullItem={item}
            changeStep={changeStep}
            disabled={paymentSent && isBankDetails && asDescribed}
            onPressCheckFunding={onPressCheckFunding}
            onPressFundingOpen={onPressFundingOpen}
          />
        ) : (
          deal === 3 && <DeliveryGarage item={item} navigation={navigation} />
        ))}
      {select === 5 &&
        (deal === 2 ? (
          <AftersalesGarage
            data={afterSales}
            onPressCheckAfterSales={onPressCheckAfterSales}
            onPressAfterSaleOpen={onPressAfterSaleOpen}
          />
        ) : (
          <FundingGarage
            status={item?.pipeLineDealStatus?.garagePipelineStatusId}
            deal={deal}
            item={deal === 2 ? step6Sell : step6Consign}
            loader={loader}
            fullItem={item}
            changeStep={changeStep}
            disabled={
              item?.pipeLineDealStatus?.garagePipelineStatusId !== 5 &&
              paymentSent &&
              isBankDetails &&
              asDescribed
            }
            onPressCheckFunding={onPressCheckFunding}
            onPressFundingOpen={onPressFundingOpen}
          />
        ))}
      {select === 6 && (
        <AftersalesGarage
          data={afterSales}
          onPressAfterSaleOpen={onPressAfterSaleOpen}
          onPressCheckAfterSales={onPressCheckAfterSales}
        />
      )}
    </>
  );
};
//
export default Steps;
