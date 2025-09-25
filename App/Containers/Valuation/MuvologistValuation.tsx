import React, {useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  DatePicker,
  DigiSign,
  Header,
  Loader,
  MuvologistStatistics,
  TextInput,
  VehicleTitleAndSubTitle,
} from '../../Components';

import {
  dateFormat,
  FONT_SIZE,
  MODIFICATIONTYPES,
  Standards,
  UserRole,
} from '../../Constants';
import {PipeLineActions, VehicleActions} from '../../Constants/ActionNames';
import {Meeting_Time} from '../../Constants/MetaData';
import {ArrowRight, Undo} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {
  catchError,
  cloneDeep,
  getCommaSeparatedValue,
  getImageNameFromUri,
  onNumberChange,
} from '../../Utilities';
export interface Props {
  navigation?: any;
  route?: any;
}
export const MuvologistValuation: React.FC<Props> = ({navigation, route}) => {
  const refRBSheet: any = useRef(null);
  const selectedPipeLine = useSelector(
    (state: IState) => state?.pipeline?.selectedPipeLine
  );
  const reValue = route?.params?.from === 'reValue';
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const user = useSelector((state: IState) => state?.user?.user);

  const [sellingPrice, setSellingPrice] = useState(0);
  const [sellingPrice2, setSellingPrice2] = useState('0');
  const GetValuation = useSelector(
    (state: IState) => state?.vehicle?.GetValuation
  );

  const [lienAmount, setLienAmount] = useState(0);
  const [listingPrice, setListingPrice] = useState('');
  const [suggestedValueListing, setSuggestedValueListing]: any = useState(0);
  const [amountPaidBy, setAmountPaidBy] = useState(0);
  const [amountPaidTo, setAmountPaidTo] = useState(0);
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');
  const [dealType, setDealType] = useState(0);
  const [estimatedProfitShare, setEstimatedProfitShare] = useState(0);
  const [suggestedValue, setSuggestedValue] = useState('');
  const [added, setAdded] = useState(false);
  const [selectedDate, setSelectedDate] = useState();
  const dispatch = useDispatch();
  const [year, setYear] = useState('');
  const [time, setTime] = useState('');
  const isChangePickUpTime = useRef(false);
  const getValuationMarketInfo = useSelector(
    (state: IState) => state.pipeline.getValuationMarketInfo
  );
  const getMarketPlaceStatistic = useSelector(
    (state: IState) => state.vehicle.getMarketPlaceStatistic
  );

  const [loader, setloader] = useState(true);
  useEffect(() => {
    listingPriceChange(getListingPrice());
    getProfit(
      selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice,
      GetValuation?.data?.result?.calculatedEstimatedPrice
    );
  }, [GetValuation?.data?.result?.calculatedEstimatedPrice]);
  const getProfit = (val: any = 0, avgPrice: any = 0) => {
    const estimatedProfit = avgPrice - val;
    var est;
    if (
      !selectedPipeLine?.garageItem?.garageValuation?.garageAssociatedUserId
    ) {
      est = Math.round(estimatedProfit - 1700);
    } else {
      est = Math.round((estimatedProfit - 1700) / 2);
    }
    setEstimatedProfitShare(est > 0 ? est : 0);
  };
  useEffect(() => {
    if (selectedPipeLine?.orderFunnel?.orderFunnelAddress) {
      setTime(
        selectedPipeLine?.orderFunnel?.orderFunnelAddress?.pickUpTimeType
      );
    }
  }, []);

  useEffect(() => {
    let agreement = selectedPipeLine?.orderFunnel?.agreement;
    let lienAmount = agreement?.amountRemaining;

    ////Deal Type 2 for sell 3 for consign used for view change
    let dealtype = selectedPipeLine?.orderFunnel?.orderFunnelTypeId;
    setDealType(dealtype);
    let sellingPrice =
      agreement?.dealStatus === 4
        ? agreement?.sellerEstimatedPrice
        : agreement?.dealerEstimatedPrice && agreement?.isDealerApproved
        ? agreement?.dealerEstimatedPrice
        : agreement?.buyerEstimatedPrice
        ? agreement?.buyerEstimatedPrice
        : agreement?.sellerEstimatedPrice;
    if (
      (agreement?.isSellerApproved &&
        agreement?.sellerEstimatedPrice === agreement?.buyerEstimatedPrice) ||
      (selectedPipeLine?.orderFunnel?.agreement?.dealStatus === 4 &&
        agreement?.isSellerApproved &&
        agreement?.sellerEstimatedPrice === sellingPrice)
    ) {
      setAdded(true);
    }

    setSellingPrice(sellingPrice);
    sellingPriceChange(Math.round(sellingPrice) + '');
    setLienAmount(
      agreement?.amountRemaining ? agreement?.amountRemaining : 0.0
    );
    if (sellingPrice - lienAmount < 0) {
      setAmountPaidBy(Math.abs(sellingPrice - lienAmount));
      setAmountPaidTo(0);
    }
    if (sellingPrice - lienAmount > 0) {
      setAmountPaidTo(sellingPrice - lienAmount);
      setAmountPaidBy(0);
    }
    const d = dateFormat(new Date());
    let newDate = d.split('/');
    setDay(newDate[0]);
    setMonth(newDate[1]);
    setYear(newDate[2]);
  }, [selectedPipeLine]);
  useEffect(() => {
    let payloadMarket = {
      ...vehicle_Data,
      type: 'pipeline',
      vin: vehicle_Data?.vin,
      Milage: vehicle_Data?.milage,
      MilageUnit: vehicle_Data?.milageUnit,
      Color: vehicle_Data?.exteriorColor,
      Year: vehicle_Data?.year,
      makeName: vehicle_Data?.makeName,
      Model: vehicle_Data?.modelName,
      Displacement: vehicle_Data?.displacement,
      Cylinders: vehicle_Data?.cylinders,
      garageId: vehicle_Data?.garageId,
      id: vehicle_Data?.garageValuation?.id,
      demageEstimatedAmount: vehicle_Data?.estimatedDamageAmount,
      bodyType: vehicle_Data?.bodyType,
    };

    dispatch(PipeLineActions.getValuationMarketInfoRequest(payloadMarket));
    dispatch(
      VehicleActions.getValuationRequest(
        payloadMarket,
        null,
        null,
        vehicle_Data
      )
    );
    const unsubscribe = navigation.addListener('beforeRemove', changeIndex);
    setTimeout(() => {
      setloader(false);
    }, 4000);
    return unsubscribe;
  }, []);

  const changeIndex = () => {
    dispatch(PipeLineActions.getValuationMarketInfoSuccess([]));
    dispatch(VehicleActions.getMarketPlaceStatisticSuccess({}));
  };
  const setPickUpTime = (item: any) => {
    isChangePickUpTime.current = true;
    setTime(item);
  };
  const RowTime = ({item}: any) => {
    return (
      <TouchableOpacity
        onPress={() => setPickUpTime(item?.id)}
        style={[
          styles.containerRow,
          styles.rowTimeView,
          {
            backgroundColor:
              item?.id !== time
                ? Colors.primaryBorderColor
                : Colors.primaryButton,
          },
        ]}>
        <Text style={[styles.heading, styles.rowTimeTitle]}>{item?.title}</Text>
        <Text style={styles?.timeStyle}>{item?.time}</Text>
      </TouchableOpacity>
    );
  };
  const renderStep = (item: any) => {
    return (
      <View style={styles.rowContainer}>
        <RowTime item={item} />
      </View>
    );
  };

  const getListingPrice = () => {
    return GetValuation?.data?.result?.calculatedEstimatedPrice
      ? Math.ceil(GetValuation?.data?.result?.calculatedEstimatedPrice) + ''
      : '0';
  };
  const goBack = () => {
    refRBSheet.current?.close();
  };

  const changeValue = (value: any) => {
    let val = onNumberChange(value, setSellingPrice2, Standards.price);
    val = val?.replace(/\,/gi, '');
    let listingPriceNew = listingPrice?.replace(/,/g, '');
    if (!val) {
      setSellingPrice2('0');
      getProfit(0, parseInt(listingPriceNew));
      return;
    }
    setSuggestedValue(val);

    getProfit(parseInt(val), parseInt(listingPriceNew));
    if (parseInt(val) - lienAmount < 0) {
      setAmountPaidBy(Math.abs(parseInt(val) - lienAmount));
      setAmountPaidTo(0);
      if (val?.length < 1) {
        setAmountPaidTo(sellingPrice - lienAmount);
        setAmountPaidBy(0);
      }
    } else {
      setAmountPaidTo(parseInt(val) - lienAmount);
      setAmountPaidBy(0);
    }
    if (val?.length < 1) {
      setAmountPaidTo(sellingPrice - lienAmount);
      setAmountPaidBy(0);
    }
    if (
      val?.length &&
      parseInt(val) !==
        selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice
    ) {
      setAdded(false);
    } else {
      setAdded(true);
    }
  };
  const submitVehicle = (uri: any) => {
    let currentPrice =
      selectedPipeLine?.orderFunnel?.agreement?.dealStatus === 4
        ? selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice
        : selectedPipeLine?.orderFunnel?.agreement?.dealerEstimatedPrice
        ? selectedPipeLine?.orderFunnel?.agreement?.dealerEstimatedPrice
        : selectedPipeLine?.orderFunnel?.agreement?.buyerEstimatedPrice;
    let newAgreement = {...selectedPipeLine?.orderFunnel?.agreement};
    const chargesToSubstract =
      selectedPipeLine?.orderFunnel?.agreement?.amountRemaining;

    let totalOutstanding = currentPrice - chargesToSubstract;
    newAgreement.dealerEstimatedPrice =
      dealType === 2
        ? suggestedValue.length
          ? suggestedValue
          : currentPrice
        : suggestedValueListing.length
        ? suggestedValueListing
        : currentPrice;
    newAgreement.dealerId = user?.userId;
    newAgreement.dealerSignature = uri;
    newAgreement.dealerSignatureDate = new Date();
    newAgreement.totalOutstanding =
      user?.roleId === UserRole?.venddealler
        ? listingPrice?.replace(/,/g, '')
        : totalOutstanding;

    newAgreement = {
      ...newAgreement,
      listedVehcile: null,
    };
    newAgreement.isSellerApproved = added ? true : false;
    newAgreement.isDealerApproved = true;
    newAgreement.dealStatus = newAgreement.isSellerApproved && added ? 1 : 5;
    newAgreement.dealerEstimatedPrice = suggestedValue?.length
      ? suggestedValue
      : newAgreement.dealerEstimatedPrice;

    newAgreement.modificationType = MODIFICATIONTYPES.MUVOLOGISTUPDATE;
    newAgreement.dealerEstProfit = estimatedProfitShare;
    newAgreement.buyerListingPrice = parseInt(listingPrice?.replace(/,/g, ''));
    let payLoadData = {
      ...selectedPipeLine,
      garageItem: cloneDeep(vehicle_Data),
      orderFunnel: {
        ...selectedPipeLine?.orderFunnel,
        agreement: newAgreement,
      },
    };

    if (isChangePickUpTime.current || selectedDate) {
      let updateTime = {
        City: selectedPipeLine?.orderFunnel?.orderFunnelAddress?.city,
        Street: selectedPipeLine?.orderFunnel?.orderFunnelAddress?.street,
        Province: selectedPipeLine?.orderFunnel?.orderFunnelAddress?.province,
        PickUpAddressType:
          selectedPipeLine?.orderFunnel?.orderFunnelAddress?.pickUpAddressType,
        PickUpTimeType: isChangePickUpTime.current
          ? time
          : selectedPipeLine?.orderFunnel?.orderFunnelAddress?.pickUpTimeType,
        isDeliveryCheckList: false,
        OrderDetailUserAddressId:
          selectedPipeLine?.orderFunnel?.orderFunnelAddress
            ?.orderDetailUserAddressId,
        AddressType:
          selectedPipeLine?.orderFunnel?.orderFunnelAddress?.addressType,
        PickupDeliveryDate: selectedDate
          ? {PickupDeliveryDate: selectedDate}
          : new Date(),
      };

      dispatch(VehicleActions.saveCheckListRequest(updateTime));
    }

    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        newAgreement,
        {},
        onSuccess,
        {}
      )
    );
  };
  const reValueDeal = () => {
    setloader(true);
    let newAgreement = {...selectedPipeLine?.orderFunnel?.agreement};
    let listedVehicle = {
      ...selectedPipeLine?.listedVehicle,
      listingPrice: parseInt(listingPrice?.replace(/,/g, '')),
    };

    newAgreement.buyerListingPrice = parseInt(listingPrice?.replace(/,/g, ''));
    newAgreement.listedVehcile = listedVehicle;
    newAgreement.buyerListingPrice = parseInt(listingPrice?.replace(/,/g, ''));

    //Discussed with ismail bhai to comment this for now newAgreement.isAgreementCompleted = false;
    newAgreement.modificationType = MODIFICATIONTYPES.REVALUE;
    let payLoadData = {
      ...selectedPipeLine,
      orderFunnel: {
        ...selectedPipeLine?.orderFunnel,
        agreement: newAgreement,
      },
    };

    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        newAgreement,
        {},
        onSuccess,
        {}
      )
    );
  };
  const onSuccess = (val: any) => {
    if (val) {
      navigation.navigate(ROUTE.MUVERPIPELINEGARAGE);
    } else if (!val) {
      catchError();
    }
    setloader(false);
  };
  const onSaveSign = async (sign: any) => {
    setloader(true);
    let image = getImageNameFromUri(sign);
    const body = new FormData();
    const newFile = {
      uri: sign,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);

    const response = await simpleImageUpload(body);
    if (response && response?.result) {
      submitVehicle(response.result);
    }
    refRBSheet.current?.close();
  };
  const onSelectDate = (date: any) => {
    setSelectedDate(date);
    onChangeData(date);
  };
  const onChangeData = (date: any) => {
    const d = dateFormat(date);
    let newDate = d.split('/');
    setDay(newDate[0]);
    setMonth(newDate[1]);
    setYear(newDate[2]);
  };
  const listingPriceChange = (text: any) => {
    let num = onNumberChange(text, setListingPrice, Standards.price);
    let newValue = num?.replace(/,/g, '');
    let sellingPrice = sellingPrice2?.replace(/,/g, '');
    getProfit(sellingPrice, newValue ? newValue : 0);
  };
  const sellingPriceChange = (text: any) => {
    onNumberChange(text, setSellingPrice2, Standards.price);
  };
  const resetValues = (val: any) => {
    let agreement = selectedPipeLine?.orderFunnel?.agreement;
    let sellingPrice = agreement?.dealerEstimatedPrice
      ? agreement?.dealerEstimatedPrice
      : agreement?.buyerEstimatedPrice
      ? agreement?.buyerEstimatedPrice
      : agreement?.sellerEstimatedPrice;
    if (val === 'Listing Price') {
      listingPriceChange(getListingPrice());
    }
    if (val === 'Selling Price') {
      changeValue(Math.round(sellingPrice) + '');
    }
    if (val === 'Lien Amount') {
      setLienAmount(
        agreement?.amountRemaining ? agreement?.amountRemaining : 0.0
      );
    }
    if (val === 'Pick Up Date') {
      onSelectDate(new Date());
    }
    if (val === 'Pick Up time') {
      if (selectedPipeLine?.orderFunnel?.orderFunnelAddress) {
        setTime(
          selectedPipeLine?.orderFunnel?.orderFunnelAddress?.pickUpTimeType
        );
      }
    }
  };
  const onGoBack = () => {
    navigation?.goBack();
  };

  const Row = ({val}: any) => {
    return (
      <View style={styles.mainViewOfApprovalModal}>
        <Text style={styles.text}>{val}</Text>
        <TouchableOpacity onPress={() => resetValues(val)} style={styles.undo}>
          <Undo
            height={FONT_SIZE.x4Large}
            width={FONT_SIZE.x4Large}
            fill={Colors.white}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {getValuationMarketInfo?.loading ||
      loader ||
      getMarketPlaceStatistic?.loading ? (
        <Loader fullScreen loading={loader} />
      ) : (
        <DigiSign
          ref={refRBSheet}
          onSaveSign={onSaveSign}
          onclose={goBack}
          title={'Venddealer'}
        />
      )}
      <Header
        title={'Valuation'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        onBackPress={onGoBack}
        TextIncrease={true}
      />
      <AvoideKeyBoard>
        <ScrollView>
          <MuvologistStatistics vehicle_Data={vehicle_Data} />

          {dealType === 3 && (
            <View style={styles.fields}>
              <Row val={'Listing Price'} />
              <TextInput
                editable={true}
                keyboardType={'decimal-pad'}
                value={listingPrice}
                type={'PriceInput'}
                placeholderTextColor={Colors.white}
                style={[
                  styles.textInputView,
                  {marginTop: reValue ? responsiveHeight(2) : 0},
                ]}
                onChangeText={listingPriceChange}
              />
            </View>
          )}
          {!reValue ? (
            <>
              <View style={styles.fields}>
                <Row val={'Selling Price'} />
                <TextInput
                  editable={true}
                  keyboardType={'decimal-pad'}
                  value={sellingPrice2}
                  type={'PriceInput'}
                  maxLength={Standards.price}
                  placeholderTextColor={Colors.white}
                  style={styles.textInputView}
                  onChangeText={changeValue}
                />
              </View>
              <View style={styles.fields}>
                <Text style={styles.text}>Lien Amount</Text>
                <TextInput
                  editable={false}
                  value={
                    lienAmount
                      ? '$ ' + getCommaSeparatedValue(lienAmount)?.toString()
                      : '$ 0.0'
                  }
                  placeholderTextColor={Colors.white}
                  style={styles.textInputView}
                />
              </View>
              <View style={styles.fields}>
                <Text style={styles.text}>Lien Amount Paid By Member</Text>
                <Text style={styles.textInputViewDisabled}>
                  {amountPaidBy
                    ? '$ ' + getCommaSeparatedValue(amountPaidBy)?.toString()
                    : '$ 0.0'}
                </Text>
              </View>
              <View style={styles.fields}>
                <Text style={styles.text}>Amount Paid To Member</Text>
                <Text style={styles.textInputViewDisabled}>
                  {amountPaidTo
                    ? '$ ' + getCommaSeparatedValue(amountPaidTo)?.toString()
                    : '$ 0.0'}
                </Text>
              </View>
              <View style={styles.fields}>
                <Text style={styles.text}>Estimated PROFIT</Text>
                <Text
                  style={[styles.textInputViewDisabled, styles.changeColor]}>
                  $ {getCommaSeparatedValue(estimatedProfitShare) || 0}
                </Text>
              </View>
              <View style={styles.ViewForDate}>
                <Row val={'Pick Up Date'} />
                <DatePicker
                  disabled={false}
                  selectedDate={selectedDate ? selectedDate : new Date()}
                  onPressSave={onSelectDate}>
                  <View style={styles.MainViewOfEditDate}>
                    <Text style={styles.dateText}>{day}</Text>
                    <Text style={styles.slash}>/</Text>
                    <Text style={styles.dateText}>{month}</Text>
                    <Text style={styles.slash}>/</Text>
                    <Text style={styles.dateText}>{year}</Text>
                  </View>
                </DatePicker>
              </View>
              <View style={styles.fields}>
                <Row val={'Pick Up time'} />
              </View>
              <View style={styles.ViewOfFlatlist}>
                {Meeting_Time.map(renderStep)}
              </View>
            </>
          ) : null}
          <Button
            onPress={() => {
              reValue ? reValueDeal() : refRBSheet?.current?.open();
            }}
            disabled={added ? false : true}
            title={'Approve'}
            style={[
              styles.button,
              {
                marginTop: reValue ? responsiveHeight(3) : 0,
                backgroundColor: !added
                  ? Colors.optionsView
                  : Colors.primaryButton,
              },
            ]}
          />
          {!reValue ? (
            <Button
              onPress={() => {
                refRBSheet?.current?.open();
              }}
              disabled={added ? true : false}
              Icon={ArrowRight}
              title={'\tRe Submit'}
              style={[
                styles.button,
                {
                  backgroundColor: added
                    ? Colors.optionsView
                    : Colors.primaryButton,
                },
              ]}
            />
          ) : null}
          <View style={styles.gap} />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};
//styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.skeletonHighlight,
    width: responsiveWidth(100),
    paddingTop: responsiveHeight(2),
  },
  header: {
    marginBottom: '3%',
    marginLeft: responsiveWidth(10),
    paddingTop: responsiveHeight(2),
  },

  mainViewOfApprovalModal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  undo: {
    marginTop: responsiveHeight(4),
  },
  ViewOfFlatlist: {
    marginVertical: responsiveHeight(2),
  },
  containerRow: {
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveHeight(19),
    borderTopWidth: 1.5,
    borderColor: Colors.primary,
  },
  rowTimeView: {
    height: responsiveHeight(12),
    width: responsiveWidth(93),
    alignSelf: 'center',
    marginTop: responsiveHeight(0.5),
    backgroundColor: Colors.primaryButton,
  },
  button: {
    width: responsiveWidth(92),
    alignSelf: 'center',
    height: responsiveHeight(7),
    backgroundColor: Colors.primaryButton,
    marginBottom: responsiveHeight(2),
  },
  rowTimeTitle: {
    marginHorizontal: 0,
    textAlign: 'center',
    fontSize: FONT_SIZE.x1Large,
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  changeColor: {
    color: Colors.paratColor,
  },
  flatList: {
    flex: 1,
  },

  MainViewOfEditDate: {
    flexDirection: 'row',
    flex: 0.4,
  },
  timeStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    marginTop: responsiveHeight(0.5),
  },
  fields: {
    paddingHorizontal: '4%',
  },
  ViewForDate: {
    flex: 1,
    paddingHorizontal: '4%',
    marginTop: responsiveHeight(2),
  },
  text: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    marginTop: responsiveHeight(3),
    paddingVertical: '2%',
    marginLeft: responsiveWidth(0.5),
  },
  textInputView: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    borderRadius: 3,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors?.white,
    height: responsiveHeight(6.5),
    paddingHorizontal: responsiveWidth(5),
    alignSelf: 'center',
    width: '100%',
  },
  textInputViewDisabled: {
    borderColor: Colors.optionsView,
    borderRadius: 3,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: 'white',
    marginLeft: responsiveWidth(2),
    padding: responsiveHeight(1),
  },
  dateText: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    borderRadius: 3,
    fontFamily: Fonts.bold,
    color: 'white',
    fontSize: FONT_SIZE.x1Large,
    padding: responsiveWidth(3),
  },
  slash: {
    color: Colors.white,
    width: responsiveWidth(3),
    textAlign: 'center',
    paddingVertical: responsiveHeight(2),
  },
  gap: {...LISTPADDINGBOTTOM},
  rowContainer: {flex: 1},
});

export default MuvologistValuation;
