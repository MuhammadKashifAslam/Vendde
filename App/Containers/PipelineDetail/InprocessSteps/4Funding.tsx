import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  CheckDropDown,
  DatePicker,
  Loader,
  Row,
} from '../../../Components';
import {
  FONT_SIZE,
  FunnelTypes,
  MODIFICATIONTYPES,
  newDateFormat,
  NotificationType,
  PAYMENTFREQUENCY,
  Toast_Types,
} from '../../../Constants';
import {PipeLineActions} from '../../../Constants/ActionNames';
import {setNotificationPayload} from '../../../Utilities/notification-handler';

import {Check} from '../../../Images/SVGIcons/SvgIcons';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {
  catchError,
  cloneDeep,
  getCommaSeparatedValue,
} from '../../../Utilities';
export interface Props {
  item?: any;
  dealType?: any;
  fundingListSmall?: any;
  onPressFundingOpen?: any;
  onPressCheckFunding?: any;
  bankDetails?: any;
  fundingItem?: any;
  disabled?: any;
  onFundingDeal?: any;
}
const StepComponent: React.FC<Props> = ({
  item,
  dealType,
  fundingListSmall,
  onPressFundingOpen,
  onPressCheckFunding,
  bankDetails,
  fundingItem,
  disabled,
  onFundingDeal,
}) => {
  const dispatch = useDispatch();
  const [fundingList, setFundingList] = useState([
    {
      heading: '',
      value: '',
      isPicker: true,
      list: [],
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [estFinalDate, setEstFinalDate] = useState(new Date());
  const [cashOnDelivery, setCashOnDelivery] = useState('');
  const [bankReserve, setBankReserve] = useState();
  const [disable, setdisable] = useState(false);
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const [paymentDate, setPaymentDate] = useState(
    item?.orderFunnel?.agreement?.paymentDate
      ? new Date(item?.orderFunnel?.agreement?.paymentDate)
      : new Date()
  );

  const [data, setData] = useState({
    lendingInstitute: '',
    loanAccountNo: '',
    bankReserve: '',
    dateFunded: new Date(),
    bankingInstitution: '',
    bankAddress: '',
    bankAcccountNo: '',
    institution: '',
    transit: '',
    nameOnAccount: '',
    cashOnDelivery: '',
    paymentDate: new Date(),
    estPaymentDate: estFinalDate,
    banksName: '',
    lendingName: '',
  });
  useEffect(() => {
    setLoading(false);
    let funding = fundingItem?.data?.pipelineFundingStatus;
    setLoading(false);
    var newDate = new Date(
      new Date(
        funding?.paymentDate ? funding?.paymentDate : new Date()
      ).setMonth(
        new Date().getMonth() + item?.orderFunnel?.paymentDetail?.lengthOfLoan
      )
    );
    setEstFinalDate(newDate);
    let newData = {...data};
    newData.estPaymentDate = newDate;
    setData({
      lendingInsitutionId: funding?.lendingInstituteId,
      pipeLineDealStatusId: item?.pipeLineDealStatusId,
      loanAcountNo: funding?.loanAccountNo,
      bankReserve: funding?.bankReserve,
      dateFunded: funding?.dateFunded ? funding?.dateFunded : new Date(),
      bankingInstitutionId: funding?.bankingInstitutionId,
      branchAddress: funding?.branchAddress,
      bankAccountNo: funding?.bankAcccountNo,
      institutionNo: funding?.institutionNo,
      transitNo: funding?.transitNo,
      nameOfAccount: funding?.nameOfAccount,
      cashOnDelivery: cashOnDelivery,
      paymentDate: funding?.paymentDate ? funding?.paymentDate : new Date(),
      finalPaymentDate: newDate,
    });
  }, []);
  useEffect(() => {
    let funding = fundingItem?.data?.pipelineFundingStatus;
    let pipelineItem = item?.orderFunnel?.agreement?.approvalOrderPaymentDetail;
    let list = [];
    bankDetails?.data?.forEach((item: any, index: any) => {
      let obj = {
        name: item?.bankName,
        id: item?.id,
      };
      list.push(obj);
    });
    let COD =
      item?.orderFunnel?.agreement?.approvalOrderPaymentDetail?.cashDown;
    setCashOnDelivery(COD);
    let frequency =
      pipelineItem?.frequency === 12
        ? PAYMENTFREQUENCY[0].name
        : pipelineItem?.frequency === 26
        ? PAYMENTFREQUENCY[1].name
        : PAYMENTFREQUENCY[2].name;
    setFundingList([
      {
        heading: 'Lending Institution',
        value: funding?.lendingName
          ? funding?.lendingName
          : 'Select Institution',
        isPicker: true,
        list: list,
      },
      {
        heading: 'Loan Account #',
        number: true,
        length: 100,
        value: funding?.loanAcountNo ? funding?.loanAcountNo : '',
        isTextInput: true,
      },
      {
        heading: 'Bank Reserve',
        value: bankReserve
          ? bankReserve
          : funding?.bankReserve
          ? funding?.bankReserve
          : '',
        isTextInput: true,
        length: 24,
      },
      {
        heading: 'Date Funded',
        value:
          funding?.dateFunded && funding?.dateFunded != 'undefined'
            ? item?.pipeLineDealStatus?.garagePipelineStatusId > 4
              ? newDateFormat(funding?.dateFunded)
              : funding?.dateFunded
            : new Date(),
        isDate:
          item?.pipeLineDealStatus?.garagePipelineStatusId > 4 ? false : true,
        editable: true,
      },
      {
        heading: 'Amount Financed',
        isDolar: true,
        value: pipelineItem?.estimatedFinancePrice
          ? pipelineItem?.estimatedFinancePrice
          : '',
      },

      {
        heading: 'Frequency',
        value: frequency ? frequency : '',
      },
      {
        heading: 'Term',
        value: pipelineItem?.lengthOfLoan ? pipelineItem?.lengthOfLoan : '',
      },
      {
        heading: 'Rate',
        isPercentage: true,
        value: pipelineItem?.apr ? pipelineItem?.apr : '',
      },
      {
        heading: 'Payment (' + frequency + ')',
        isDolar: true,
        value: pipelineItem?.monthylPrice ? pipelineItem?.monthylPrice : '$0',
      },

      {
        heading: 'Finance Charge',
        isDolar: true,
        value: pipelineItem?.financeCharge ? pipelineItem?.financeCharge : '',
      },
      {
        heading: 'Total Contract Amount',
        isDolar: true,
        value: pipelineItem?.estimatedFinancePrice
          ? pipelineItem?.estimatedFinancePrice + pipelineItem?.financeCharge
          : '',
      },
      {
        heading: 'Banking Institution',
        list: list,
        isPicker: true,
        type: 'ModifyDeal',
        value: funding?.banksName ? funding?.banksName : 'Select Institution',
      },
      {
        heading: 'Branch Address',
        length: 50,
        isTextInput: true,
        value: funding?.branchAddress ? funding?.branchAddress : '',
      },
      {
        heading: 'Bank Account #',
        number: true,
        length: 7,
        isTextInput: true,
        value: funding?.bankAccountNo ? funding?.bankAccountNo : '',
      },
      {
        heading: 'Institution #',
        isTextInput: true,
        number: true,
        length: 3,
        value: funding?.institutionNo ? funding?.institutionNo : '',
      },
      {
        heading: 'Transit #',
        isTextInput: true,
        number: true,
        length: 5,
        value: funding?.transitNo ? funding?.transitNo : '',
      },
      {
        heading: 'Name on Account',
        isTextInput: true,
        length: 50,
        value: funding?.nameOfAccount ? funding?.nameOfAccount : '',
      },
      {
        disabled: true,
        heading: 'Cash On Delivery',
        isDolar: true,
        value: COD,
      },
      {
        heading: 'Payment Date',
        value:
          funding?.paymentDate && funding?.paymentDate != 'undefined'
            ? item?.pipeLineDealStatus?.garagePipelineStatusId > 4
              ? newDateFormat(funding?.paymentDate)
              : funding?.paymentDate
            : new Date(),
        isDate:
          item?.pipeLineDealStatus?.garagePipelineStatusId > 4 ? false : true,
        editable: true,
      },
    ]);
  }, [fundingItem, bankReserve]);

  const fundDealCash = () => {
    setLoading(true);
    let garageId =
      item?.orderFunnel.orderFunnelTypeId === 1
        ? item?.orderFunnel?.garageId
        : item?.orderFunnel?.tradeInGarageId;
    let payloadDeal = {
      garageId: garageId,
      LinkPipelineDealsStatusId: item?.pipeLineDealStatusId,
    };
    let agreementData = {...item?.orderFunnel?.agreement};
    agreementData.paymentDate = paymentDate;
    agreementData.modificationType = MODIFICATIONTYPES.UPDATEDELIVERYDETAILS;
    dispatch(
      PipeLineActions.updatePipeLineDealStatusByGarageRequest(
        payloadDeal,
        agreementData,
        onSuccessCash
      )
    );
  };
  const onSuccessCash = (val: any) => {
    if (val) {
      let fullItem = {
        ...item,
        orderFunnel: {
          ...item?.orderFunnel,
          agreement: {
            ...item?.orderFunnel?.agreement,
            paymentDate: paymentDate,
          },
        },
      };
      onFundingDeal(fullItem);
    } else {
      catchError();
    }
  };

  const renderFunding = (item: any, index: any) => {
    return (
      <CheckDropDown
        key={index}
        checked={item.status}
        text={item.description}
        list={item.isPicker ? item.list : []}
        item={item}
        onPressCheck={() => onPressCheckFunding(item)}
        onpress={onPressFundingOpen}
        dropDown={true}
        check={Check}
      />
    );
  };

  const onChangeText = (val: any, key: any) => {
    let ChangedData = {...data};
    if (key === 'Lending Institution') ChangedData.lendingInstitute = val;
    if (key === 'Loan Account #') ChangedData.loanAccountNo = val;
    if (key === 'Bank Reserve') {
      let val2 = val
        .replace(/\$/gi, '')
        .replace(/^\s+|\s+$/g, '')
        .replace(/,/g, '');
      ChangedData.bankReserve = val2;
      setBankReserve(val2 === 0 ? 0 : val2);
    }
    if (key === 'Date Funded') ChangedData.dateFunded = val;
    if (key === 'Banking Institution') ChangedData.bankingInstitution = val;
    if (key === 'Branch Address') ChangedData.bankAddress = val;
    if (key === 'Bank Account #') ChangedData.bankAcccountNo = val;
    if (key === 'Institution #') ChangedData.institution = val;
    if (key === 'Transit #') ChangedData.transit = val;
    if (key === 'Name on Account') ChangedData.nameOnAccount = val;
    if (key === 'Cash On Delivery')
      ChangedData.cashOnDelivery = `$${getCommaSeparatedValue(val)}`;
    if (key === 'Payment Date') {
      ChangedData.paymentDate = val;
      let newVal = cloneDeep(val);
      var newDate = new Date(
        newVal.setMonth(
          newVal.getMonth() + item?.orderFunnel?.paymentDetail?.lengthOfLoan
        )
      );
      setEstFinalDate(newDate);
      ChangedData.estPaymentDate = newDate;
    }
    setData(ChangedData);
  };
  const checkData = () => {
    let ChangedData = {...data};
    if (!ChangedData.lendingInstitute) return 'Please add lending institution';
    if (!ChangedData.loanAccountNo) return 'Please add a loan account number';
    if (!ChangedData.bankReserve) return 'Please add a bank reserve amount';
    if (!ChangedData.dateFunded) return 'Please confirm the funded date';
    if (!ChangedData.bankingInstitution)
      return 'Please add banking institution';
    if (!ChangedData.bankAddress) return 'Please add branch address';
    if (!ChangedData.bankAcccountNo) return 'Please add bank account number';
    if (ChangedData.bankAcccountNo.length !== 7)
      return 'length of bank account number must be 7';
    if (!ChangedData.institution) return 'Please add institution number';
    if (ChangedData.institution.length !== 3)
      return 'length of institution number must be 3';
    if (!ChangedData.transit) return 'Please add  transit number';
    if (ChangedData.transit.length !== 5)
      return 'length of institution number must be 5';
    if (!ChangedData.nameOnAccount) return 'Please add a name on the account';
    if (!ChangedData.paymentDate) return 'Please confirm Payment Date';
  };

  const checkDeal = () => {
    if (checkData()) {
      catchError(checkData(), Toast_Types.warning);
    } else {
      setLoading(true);
      fundDeal();
    }
  };
  /**
   *Function used to modify deal to go on next step
   * @param item
   */

  const fundDeal = () => {
    let garageId =
      item?.orderFunnel.orderFunnelTypeId === FunnelTypes.Purchase
        ? item?.orderFunnel?.garageId
        : item?.orderFunnel?.tradeInGarageId;
    let payLoadData = {
      lendingInsitutionId: data?.lendingInstitute?.id,
      pipeLineDealStatusId: item?.pipeLineDealStatusId,
      loanAcountNo: data.loanAccountNo,
      bankReserve: data.bankReserve,
      dateFunded: data.dateFunded ? data.dateFunded : new Date(),
      bankingInstitutionId: data?.bankingInstitution?.id,
      branchAddress: data.bankAddress,
      bankAccountNo: data.bankAcccountNo,
      institutionNo: data.institution,
      transitNo: data.transit,
      nameOfAccount: data.nameOnAccount,
      cashOnDelivery: cashOnDelivery,
      paymentDate: data.paymentDate ? data.paymentDate : new Date(),
      finalPaymentDate: data.estPaymentDate,
      garageId: garageId,
    };
    let notification = setNotificationPayload(
      user,
      pipeLineDetailInProcess?.data?.member,
      item,
      NotificationType.TradePurcchaseVenddealerFundDeal,
      true
    );

    setdisable(true);
    dispatch(
      PipeLineActions.saveFundingRequest(payLoadData, onSuccess, notification)
    );
  };
  const onSuccess = (isSuccess: any) => {
    dispatch(PipeLineActions.getFundingRequest(item?.pipeLineDealStatusId));

    if (isSuccess) {
      setLoading(false);
      let payLoadData = {
        ...item,
        pipeLineDealStatus: {
          ...item?.pipeLineDealStatus,
          garagePipelineStatusId: 5,
        },
      };
      let notification = setNotificationPayload(
        user,
        pipeLineDetailInProcess?.data?.member,
        payLoadData,
        NotificationType?.TradePurcchaseVenddealerFundDeal,
        true
      );
      dispatch(
        PipeLineActions.addUpdatePipelineDealStatusRequest(
          payLoadData,
          notification
        )
      );
    } else {
      setLoading(false);
      catchError('Unable to complete the deal..');
    }
  };
  const renderApproval = (item: any, index: any) => {
    return (
      <Row
        index={index}
        size={44}
        text={item?.heading}
        isDolar={item?.isDolar}
        isDate={item?.isDate}
        {...(item?.Date === true ? {isDate: item?.Date} : null)}
        list={item?.list}
        disabledInput={disableButton() || item?.disabled}
        isTextInput={item?.isTextInput}
        disabled={disableButton()}
        isNumber={item?.number}
        inputLength={item?.length}
        priceValue={item?.value}
        onChangeText={onChangeText}
        isPercentage={item?.isPercentage}
        isPicker={item?.isPicker}
        height={6}
        minimumDate={new Date()}
        maximumDate={null}
        pickerContainerStyle={{flex: 0.95}}
      />
    );
  };

  const disableButton = () => {
    return !(item?.pipeLineDealStatus?.garagePipelineStatusId === 4);
  };

  /////////////MAIN RENDER/////////

  return dealType === 'Finance' ? (
    <>
      <Loader loading={loading} fullScreen />

      {!disable && (
        <View style={styles.flatListContainer}>
          {fundingList.map(renderApproval)}
          <View style={styles.MainViewofPayment}>
            <Text style={styles.TextStyle}>{'Est Final Payment Date'}</Text>
            <Text style={[styles.TextStyle, styles.text]}>
              {newDateFormat(estFinalDate)}
            </Text>
          </View>
          <Button
            disabled={disableButton()}
            onPress={checkDeal}
            title={'Deal Funded'}
            style={[
              styles.approveBtn,
              {
                backgroundColor: disableButton()
                  ? Colors.primaryBorderColor
                  : Colors.primaryButton,
              },
            ]}
          />
        </View>
      )}
    </>
  ) : (
    <View style={styles.containerFunding}>
      {fundingListSmall.map(renderFunding)}
      <View style={styles.dateRow}>
        <Text style={styles.dateText}>Payment Date :</Text>
        <DatePicker
          placeHolder={'12/02/2020'}
          selectedDate={paymentDate}
          disabled={disabled ? false : true}
          onPressSave={(val) => {
            setPaymentDate(val);
          }}
          minimumDate={new Date()}>
          <Text
            style={[
              styles.dateText,
              {
                color: disabled ? Colors.primaryButtonLight : Colors.white,
                opacity: disabled ? 1 : 0.5,
              },
            ]}>
            {' '}
            {newDateFormat(paymentDate)}
          </Text>
        </DatePicker>
      </View>
      <Button
        disabled={disabled ? false : true}
        onPress={fundDealCash}
        title={'Deal Funded'}
        style={[
          styles.approveBtn,
          {
            backgroundColor: disabled
              ? Colors.primaryButton
              : Colors.primaryBorderColor,
          },
        ]}
      />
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
    height: responsiveFontSize(15),
    borderColor: Colors.primary,
  },
  flatListContainer: {
    paddingVertical: responsiveFontSize(5),
    backgroundColor: Colors.primary,
  },
  dateRow: {
    flexDirection: 'row',
    marginTop: responsiveWidth(6),
    marginLeft: responsiveWidth(5),
    width: responsiveWidth(70),
    alignSelf: 'center',
  },
  dateText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },
  MainViewofPayment: {
    flexDirection: 'row',
    alignItems: 'center',
    height: responsiveFontSize(4),
    alignSelf: 'center',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: responsiveFontSize(1),
  },
  TextStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  text: {fontSize: responsiveFontSize(1.5)},
  containerFunding: {
    paddingBottom: responsiveFontSize(7),
    backgroundColor: Colors.primary,
  },

  approveBtn: {
    margin: responsiveFontSize(2.5),
    backgroundColor: Colors.primaryButton,
    height: responsiveFontSize(7),
    marginBottom: responsiveFontSize(7),
  },
  flatList: {
    paddingBottom: responsiveFontSize(3),
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    height: responsiveFontSize(10),
    marginBottom: responsiveFontSize(5),
  },
});

export default StepComponent;
