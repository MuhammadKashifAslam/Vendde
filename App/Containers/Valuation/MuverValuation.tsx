import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  DigiSign,
  GradientButton,
  Header,
  Image,
  Loader,
  MultiLineTextInput,
  MuvologistStatistics,
  TextInput,
} from '../../Components';
import AvoideKeyBoard from '../../Components/AvoideKeyBoard/AvoideKeyBoard';
import {
  FONT_SIZE,
  FunnelTypes,
  MODIFICATIONTYPES,
  SIZE,
  Standards,
  VenddeAgency,
} from '../../Constants';
import {PipeLineActions, VehicleActions} from '../../Constants/ActionNames';
import {GoldenTick} from '../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {
  cloneDeep,
  getCommaSeparatedValue,
  getImageNameFromUri,
  onNumberChange,
} from '../../Utilities';

export const MuverValuation = ({navigation}: any) => {
  const selectedPipelineMember = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );

  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const getValuationMarketInfo = useSelector(
    (state: IState) => state.pipeline.getValuationMarketInfo
  );
  const user = useSelector((state: IState) => state.user.user);
  const vehicle_Data = useSelector(
    (state: IState) => state.vehicle.vehicle_Data
  );
  const GetValuation = useSelector(
    (state: IState) => state.vehicle.GetValuation
  );

  const getMarketPlaceStatistic = useSelector(
    (state: IState) => state.vehicle.getMarketPlaceStatistic
  );

  const dispatch = useDispatch();
  const refRBSheet = useRef(null);
  const [loader, setloader] = useState(false);
  const [data, setData] = useState({});
  const [comments, setComments] = useState('');
  const [isEnabled, setIsEnabled] = useState(false);
  const [suggestedValue, setSuggestedValue] = useState('');
  const [estimatedProfitShare, setEstimatedProfitShare] = useState(0);

  const [disable, setDisable] = useState(false);
  useEffect(() => {
    setloader(false);
    let payloadMarket = {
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

    // setComments(`Hi ${selectedPipelineMember?.name}`)
    //will add after taking approval from kashif
  }, []);
  useEffect(() => {
    let val =
      selectedPipeLine?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase ||
      selectedPipeLine?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
        ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
          ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
              ?.estimatedTradinInPrice
          : selectedPipeLine?.orderFunnel?.paymentDetail?.estimatedTradinInPrice
        : selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice || 0;
    getProfit(val);
  }, [GetValuation?.data?.result?.calculatedEstimatedPrice]);
  const getProfit = (val: any) => {
    let avgPrice = GetValuation?.data?.result?.calculatedEstimatedPrice;
    let funnnelType = selectedPipeLine?.orderFunnel?.orderFunnelTypeId;
    const estimatedProfit = avgPrice - val;
    var est;

    if (funnnelType === 3) {
      est = (estimatedProfit - 1700) / 4;
    } else if (funnnelType === 2 || funnnelType === 1 || funnnelType === 4) {
      est = (estimatedProfit - 1700) / 2;
    }
    setEstimatedProfitShare(est > 0 ? est : 0);
  };

  const setNewSuggestedValue = (val: any) => {
    let num = onNumberChange(val, setSuggestedValue, Standards.price);
    let newValue = num?.replace(/,/g, '');
    getProfit(
      newValue?.length
        ? newValue
        : selectedPipeLine?.orderFunnel?.orderFunnelTypeId ===
            FunnelTypes.Purchase ||
          selectedPipeLine?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
        ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
          ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
              ?.estimatedTradinInPrice
          : selectedPipeLine?.orderFunnel?.paymentDetail?.estimatedTradinInPrice
        : selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice || 0
    );
  };
  const goBack = () => {
    refRBSheet?.current?.close();
    setDisable(false);
  };
  const submitDeal = async () => {
    let payLoadData = {
      ...selectedPipeLine,
      pipeLineDealStatus: {
        ...selectedPipeLine?.pipeLineDealStatus,
        garagePipelineStatusId: 3,
      },
      orderFunnel: {
        ...selectedPipeLine?.orderFunnel,
        agreement: {
          ...selectedPipeLine?.orderFunnel?.agreement,
          ...(suggestedValue.length > 0
            ? {
                estimatedTradInShowPrice: parseInt(
                  suggestedValue?.replace(/,/g, '')
                ),
              }
            : null),
        },
      },
    };
    dispatch(PipeLineActions.pipeLineDetailsInprocessUpdate(payLoadData));
    onSuccessUpdatePipeline();
  };
  const submitVehicle = (buyerSignature: any) => {
    let newData = vehicle_Data;
    newData = {
      ...vehicle_Data,
      garageVerifiedBy: isEnabled ? user?.userId : null,
    };
    dispatch(
      VehicleActions.addVehicleStepRequest(
        newData,
        '',
        '',
        '',
        onSuccess(buyerSignature)
      )
    );
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      dispatch(VehicleActions.getMarketPlaceStatisticSuccess({}));
      dispatch(PipeLineActions.getValuationMarketInfoSuccess([]));
    });
    return unsubscribe;
  }, []);

  const onSuccess = (buyerSignature: any) => {
    let localSuggestedvalue = suggestedValue?.replace(/,/gi, '');

    let estPrice =
      selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice;
    let avgPrice = GetValuation?.data?.result?.calculatedEstimatedPrice;
    let agreement = {...selectedPipeLine?.orderFunnel?.agreement};
    const chargesToSubstract =
      selectedPipeLine?.orderFunnel?.agreement?.amountRemaining;
    let totalOutstanding = estPrice - chargesToSubstract;
    agreement.buyerEstimatedPrice = localSuggestedvalue.length
      ? localSuggestedvalue
      : estPrice;
    agreement.buyerId = user?.userId;
    agreement.buyerSignature = buyerSignature;
    agreement.dealId = selectedPipeLine?.pipeLineDealStatus?.dealId;
    agreement.buyerSignatureDate = new Date();
    let listedVehicle = {
      ...selectedPipeLine?.listedVehicle,
      listingPrice: avgPrice,
    };
    agreement.isSellerApproved = localSuggestedvalue.length
      ? parseInt(localSuggestedvalue) !== parseInt(estPrice)
        ? false
        : true
      : true;
    agreement.listedVehcile = listedVehicle;
    agreement.buyerEstProfit = estimatedProfitShare;
    agreement.isBuyerApproved = true;
    agreement.modificationType = MODIFICATIONTYPES.MUVERUPDATE;
    agreement.buyerListingPrice = Math.ceil(avgPrice);
    agreement.totalOutstanding = totalOutstanding;

    if (comments.length) {
      agreement.buyerComments = comments;
    }
    let payLoadData = {
      ...selectedPipeLine,
      garageItem: cloneDeep(vehicle_Data),
      listedVehicle: {
        ...selectedPipeLine?.listedVehicle,
        listingPrice: avgPrice,
      },
      pipeLineDealStatus: {
        ...selectedPipeLine?.pipeLineDealStatus,
        garagePipelineStatusId: 3,
        GarageVerifiedBy: isEnabled ? user?.userId : null,
      },
      orderFunnel: {
        ...selectedPipeLine?.orderFunnel,
        agreement: agreement,
      },
    };
    dispatch(
      PipeLineActions.updatePipeLineRequest(
        payLoadData,
        agreement,
        {},
        onSuccessUpdatePipeline,
        {}
      )
    );
  };

  const onSuccessUpdatePipeline = () => {
    setloader(false);
    navigation.navigate(ROUTE.MUVERPIPELINEGARAGE);
  };

  const onSaveSign = async (sign: any) => {
    refRBSheet?.current?.close();
    setTimeout(() => {
      setloader(true);
    }, 300);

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
      if (
        selectedPipeLine?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Purchase ||
        selectedPipeLine?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
      ) {
        submitDeal();
      } else {
        submitVehicle(response.result);
      }
    }
  };

  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  let avgPrice = getCommaSeparatedValue(
    selectedPipeLine?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
      selectedPipeLine?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
      ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
        ? selectedPipeLine?.orderFunnel?.agreement?.approvalOrderPaymentDetail
            ?.estimatedTradinInPrice
        : selectedPipeLine?.orderFunnel?.paymentDetail?.estimatedTradinInPrice
      : selectedPipeLine?.orderFunnel?.agreement?.sellerEstimatedPrice || 0
  );
  const onGoBack = () => {
    navigation?.goBack();
  };

  return (
    <View style={styles.container}>
      {getValuationMarketInfo?.loading ||
      loader ||
      getMarketPlaceStatistic?.loading ? (
        <Loader
          fullScreen
          loading={loader || getMarketPlaceStatistic?.loading}
        />
      ) : (
        <DigiSign
          title={'Venddor'}
          ref={refRBSheet}
          onSaveSign={onSaveSign}
          onclose={goBack}
        />
      )}

      <Header
        onBackPress={onGoBack}
        TextIncrease={true}
        title={'Valuation'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        text={''}
        // muver={{
        //   ...VenddeAgency,
        //   userId: selectedPipeLine?.dealerId ? selectedPipeLine?.dealerId : 1,
        // }}
      />

      <AvoideKeyBoard>
        <ScrollView
          contentContainerStyle={LISTPADDINGBOTTOM}
          style={styles?.scrollStyle}>
          <MuvologistStatistics vehicle_Data={vehicle_Data} />
          <View style={styles.mainView}>
            <View style={styles.muverVerificationWrapper}>
              <View style={styles.HeaderWrapper}>
                <View>
                  <Text style={styles.headerTitle}>Venddor Verification</Text>
                </View>
                <View style={styles.tickWrapper}>
                  <GoldenTick
                    width={FONT_SIZE.x4Large}
                    height={FONT_SIZE.x4Large}
                  />
                </View>
              </View>
              <View style={styles.muverVerificationDetailWrapper}>
                <View style={styles.muverPictureWrapper}>
                  <View style={styles.cardImageview}>
                    <Image
                      style={styles.cardImage}
                      placeHolderType={'User'}
                      source={{uri: user?.imageUrl ? user?.imageUrl : ''}}
                    />
                  </View>
                </View>
                <View style={styles.muverDetailWrapper}>
                  <Text style={styles.muverDetail}>
                    I, {user?.firstName + ' ' + user?.lastName}, have verified
                    that this vehicle is as described in the valuation.
                  </Text>
                  <View style={styles.switchWrapper}>
                    <Switch
                      trackColor={{
                        false: Colors.switch_track_false,
                        true: Colors.lightOrange,
                      }}
                      onValueChange={toggleSwitch}
                      thumbColor={Colors.switch_thumnail}
                      ios_backgroundColor={Colors.ios_switchBackground}
                      value={isEnabled}
                      style={{
                        transform: [
                          {scaleX: responsiveScreenFontSize(0.09)},
                          {scaleY: responsiveScreenFontSize(0.09)},
                        ],
                      }}
                    />
                  </View>
                </View>
              </View>
            </View>
            <Text style={styles.headings}>CURRENT SELLING PRICE</Text>
            <Text style={styles.text}>${avgPrice ? avgPrice : 0}</Text>
            <Text style={styles.headings}>AVERAGE MARKET PRICE</Text>
            <Text style={styles?.averageMarketPlaceTextStyle}>
              $
              {getCommaSeparatedValue(
                Math.ceil(GetValuation?.data?.result?.calculatedEstimatedPrice)
              )}
            </Text>

            <Text style={styles.headings}>ESTIMATED PROFIT SHARE</Text>
            <Text style={styles.text}>
              $
              {estimatedProfitShare
                ? getCommaSeparatedValue(estimatedProfitShare, true, 0)
                : 0}
            </Text>

            <Text style={styles.headings}>SUGGESTED NEW PRICE</Text>
            <TextInput
              value={suggestedValue}
              placeholder={'$29,550'}
              keyboardType={'number-pad'}
              type={'PriceInput'}
              maxLength={12}
              style={styles.ListingPricePlaceholder}
              placeholderTextColor={Colors.placeHolder}
              onChangeText={setNewSuggestedValue}
            />
            {suggestedValue.length ? (
              <>
                <Text style={styles.headings}>REASON FOR SUGGESTION</Text>
                <MultiLineTextInput
                  textInputStyle={styles.suggestion}
                  onChangeText={(val) => {
                    setComments(val);
                  }}
                  placeHolderText="SUGGESTION"
                  value={comments}
                  showLength={false}
                  optional
                />
              </>
            ) : null}
            <GradientButton
              onPress={() => {
                setDisable(true);
                refRBSheet?.current?.open();
              }}
              disabled={disable}
              title={
                selectedPipeLine?.orderFunnel?.orderFunnelTypeId ===
                  FunnelTypes.Purchase ||
                selectedPipeLine?.orderFunnel?.orderFunnelTypeId ===
                  FunnelTypes.Trade
                  ? 'UPDATE VALUATION'
                  : 'Submit to agency'
              }
              style={styles.button}
            />
          </View>
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.skeletonHighlight,
  },
  mainView: {
    width: '90%',
    alignSelf: 'center',
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },
  text: {
    color: Colors?.white,
    fontSize: responsiveFontSize(2.5),
    fontWeight: 'bold',
    marginTop: responsiveHeight(2),
  },

  ListingPricePlaceholder: {
    color: Colors.white,
    fontSize: FONT_SIZE.x2Large,
    borderColor: Colors.optionsView,
    borderWidth: 0.5,
    ...BORDERRADIUSNew,
    width: '80%',
    paddingLeft: responsiveWidth(4),
    marginTop: '2%',
    backgroundColor: Colors?.optionsView,
  },
  scrollStyle: {
    marginTop: responsiveHeight(2),
  },
  muverDetailWrapper: {
    flex: 3,
    marginLeft: responsiveHeight(2),
  },
  switchWrapper: {
    marginTop: responsiveFontSize(3),
    alignItems: 'flex-start',
  },
  button: {
    width: responsiveWidth(90),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveHeight(3),
    height: responsiveHeight(7),
  },
  headings: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.8),
    fontWeight: 'bold',
    marginTop: responsiveHeight(5),
  },
  suggestion: {
    color: Colors?.white,
    backgroundColor: Colors.skeletonBackground,
    ...BORDERRADIUSNew,
  },
  muverDetail: {color: Colors.white, fontSize: FONT_SIZE.small},
  muverVerificationWrapper: {marginVertical: responsiveHeight(9)},
  muverVerificationDetailWrapper: {flexDirection: 'row', flex: 1},
  muverPictureWrapper: {flex: 1},
  tickWrapper: {marginLeft: responsiveHeight(2)},
  headerTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: SIZE.small,
  },
  HeaderWrapper: {
    flexDirection: 'row',
    marginBottom: responsiveHeight(2),
    alignItems: 'center',
  },
  cardImageview: {
    height: responsiveFontSize(10),
    width: responsiveFontSize(10),
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors.greyText,
    borderRadius: responsiveFontSize(10) / 2,
    overflow: 'hidden',
  },
  cardImage: {
    height: '100%',
    width: '100%',
  },
  header: {
    marginBottom: '3%',
    marginLeft: responsiveWidth(10),
    paddingTop: responsiveHeight(2),
  },
  averageMarketPlaceTextStyle: {
    color: Colors?.white,
    fontSize: responsiveFontSize(2.5),
    fontWeight: 'bold',
    marginTop: responsiveHeight(2),
  },
});
