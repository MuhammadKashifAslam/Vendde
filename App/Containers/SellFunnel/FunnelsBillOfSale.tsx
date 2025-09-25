import {cloneDeep} from '../../Utilities';
import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  BuyerSellerDetails,
  DealComponent,
  DescriptionOfAssest,
  DigiSign,
  FunnelHeader,
  GradientButton,
  Loader,
  MiddleText,
  NotesAndSignatures,
  OnFido,
  SellingPrice,
} from '../../Components';
import {
  CONSIGNFUNNELLIST,
  currentDate,
  FONT_SIZE,
  FunnelsBillOfSaleEnum,
  FunnelTypes,
  IOS,
  MODIFICATIONTYPES,
  PermissionRequest,
  SELLFUNNELLIST,
  Standards,
} from '../../Constants';
import {
  FunnelActions,
  UserActions,
  VehicleActions,
} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {
  actualDownload,
  checkPermission,
  getCommaSeparatedValue,
  getImageNameFromUri,
  getInitials,
  isImageLocal,
  onNumberChange,
} from '../../Utilities';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

const FunnelsBillOfSale = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const addFunnel = useSelector((state: IState) => state?.funnel?.addFunnel);
  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );
  const reSubmitAgreement = useSelector(
    (state: IState) => state?.funnel?.reSubmitAgreement
  );
  const signAgreement = useSelector(
    (state: IState) => state?.funnel?.signAgreement
  );
  const getAssociatedUser = useSelector(
    (state: IState) => state?.user?.getAssociatedUser
  );
  const getPDF = useSelector((state: IState) => state?.funnel?.getPDF);

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const orderRequiredDetail = useSelector(
    (state: IState) => state?.funnel?.orderRequiredDetail
  );

  const isCompleted = route?.params?.isCompleted;
  const userSignature = route?.params?.Signature;
  const [disabled, setDisabled] = useState(true);

  const agreement = vehicle_Data?.agreement;
  const [sellerPrice, setsellerPrice]: any = useState('');
  const [lienAmount, setlienAmount]: any = useState('');
  const [balanced, setbalanced]: any = useState('');
  const [lienAmountMember, setlienAmountMember]: any = useState('');
  const [type, setType]: any = useState('');
  const refRBSheet: any = useRef(null);
  const [price, setprice]: any = useState('');
  const from: any = route?.params?.from;
  const [DATEOFAGREEMENT, setDATEOFAGREEMENT]: any = useState('');
  const [EXPECTEDDELIVERYDATE, setEXPECTEDDELIVERYDATE]: any = useState('');
  const [inputfieldValue, setinputfieldValue]: any = useState('');
  const [isUploadingSignature, setisUploadingSignature]: any = useState(false);
  const [intial1, setIntial1]: any = useState('');
  const [intial2, setIntial2]: any = useState('');
  const [intial3, setIntial3]: any = useState('');
  const [intial4, setIntial4]: any = useState('');
  const [intial5, setIntial5]: any = useState('');
  const disable = useRef(true);
  const [buyerSignature, setbuyerSignature] = useState(null);
  const [loader, setLoader] = useState(true);
  const [onfidoStart, setOnfidoStart] = useState(false);
  const [disableButton, setDisable] = useState(true);

  const [isNotesAndSignatureShow, setisNotesAndSignatureShow] = useState(false);

  const checkOnfidoResult = useSelector(
    (state: IState) => state?.user?.checkOnfidoResult
  );
  const garageDataAgreement = useSelector(
    (state: IState) =>
      state?.vehicle?.GetOrderFunnelByGarageAndFunnelType?.data?.agreement
  );
  const [onfidoStatus, setOnfidoStatus] = useState(false);

  const getOnfidoStatus = useSelector(
    (state: IState) => state?.user?.getOnfidoStatus
  );
  const isIGotThis = useSelector(
    (state: IState) => state?.funnel?.setIGotThisRedux
  );

  useEffect(() => {
    setOnfidoStart(false);
    setOnfidoStatus(getOnfidoStatus?.data?.isVerified);
  }, [getOnfidoStatus?.data, onfidoStatus, checkOnfidoResult?.data]);
  const [Buyer_SellerAdress, setBuyer_SellerAdress] = useState([
    {
      title: 'BUYER NAME & ADDRESS',
      name: 'N/A',
      Address: 'N/A',
      detail: 'N/A',
      Loc: 'N/A',
      OMVIC: 'N/A',
      HST: 'N/A',
    },
    {
      title: 'CO-BUYER NAME & ADDRESS',
      name: 'N/A',
      Address: 'N/A',
      detail: 'N/A',
      Loc: 'N/A',
      OMVIC: 'N/A',
      HST: 'N/A',
    },
    {
      title: 'SELLER NAME & ADDRESS',
      name: 'N/A',
      Address: 'N/A',
      detail: 'N/A',
      Loc: 'N/A',
      OMVIC: 'N/A',
      HST: 'N/A',
    },
  ]);
  const [Signature, setSignature] = useState([
    {
      signature: '',
      Name: '',
      DATE: '',
    },
    {
      signature: '',
      Name: '',
      DATE: '',
    },
    {
      signature: '',
      Name: '',
      DATE: '',
      LICENSENO: '5653298',
    },
    {
      signature: '',
      Name: '',
      DATE: '',
      LICENSENO: '5653291',
    },
    {
      init1: intial1,
      init2: intial2,
      init3: intial3,
      init4: intial4,
      init5: intial5,
    },
  ]);

  useEffect(() => {
    let payload = {
      funnelType: vehicle_Data?.orderFunnel?.orderFunnelTypeId,
      garageId: vehicle_Data?.garageId,
    };
    dispatch(UserActions.getAssociatedUserRequest(payload));
  }, []);

  const onSaveSign = (sign) => {
    if (!user?.userSignature) {
      dispatch(
        UserActions.uploadusersignatureRequest({
          image: sign,
          type: 7,
        })
      );
    }

    setbuyerSignature(sign);

    let list = Signature;
    //Shahzeb did this 'IOS?'
    Signature[2].signature = sign;
    let date = currentDate().format('DD/MM/YYYY');
    Signature[2].DATE = date;
    (Signature[4].init1 = intial1),
      (Signature[4].init2 = intial2),
      (Signature[4].init3 = intial3),
      (Signature[4].init4 = intial4),
      (Signature[4].init5 = intial5),
      setSignature([...list]);
    disable.current = true;
    refRBSheet.current.close();
  };
  const makeAddress = () => {
    if (funnelMuver?.userAddress) {
      let funnelMuverAddress =
        funnelMuver?.userAddress || funnelMuver?.userAddresses[0];
      let muverAddress = {
        title: 'BUYER NAME & ADDRESS',
        name: 'TYLER FRENCH',
        Address: '389 BOXWOORD ST,',
        detail: 'KINGSTON, ONTARIO',
        Loc: 'K7M7118, CANADA',
        OMVIC: 'OMVIC#',
        HST: 'HST#',
      };

      muverAddress.name = funnelMuver?.firstName + ' ' + funnelMuver?.lastName;
      muverAddress.Address = funnelMuverAddress?.street;
      muverAddress.detail =
        funnelMuverAddress.province +
        (funnelMuverAddress.provinceAbrivation
          ? ', ' + funnelMuverAddress.provinceAbrivation
          : null);
      muverAddress.Loc = funnelMuverAddress?.postalCode;
      let newList = Buyer_SellerAdress;

      newList[0] = muverAddress;

      setBuyer_SellerAdress([...newList]);
    }

    if (user?.userAddresses && user?.userAddresses.length) {
      let myAddress = user?.userAddresses[0];

      let address = {
        title: 'SELLER NAME & ADDRESS',
        name: 'TYLER FRENCH',
        Address: '389 BOXWOORD ST,',
        detail: 'KINGSTON, ONTARIO',
        Loc: 'K7M7118, CANADA',
        OMVIC: 'OMVIC#',
        HST: 'HST#',
      };
      address.name = user?.firstName + ' ' + user?.lastName;
      address.Address = myAddress?.street;

      address.detail =
        myAddress?.city +
        (myAddress?.province ? ', ' + myAddress?.province : '') +
        (myAddress?.provinceAbrivation
          ? ', ' + myAddress?.provinceAbrivation
          : '');

      address.Loc = myAddress?.postalCode;
      let newList = Buyer_SellerAdress;
      newList[2] = address;

      setBuyer_SellerAdress([...newList]);
    }

    if (user) {
      let userName = user?.firstName + ' ' + user?.lastName;

      let newList = cloneDeep(Signature);
      newList[2].Name = userName;
      setSignature([...newList]);
    }
  };

  const reSubmitSignature = () => {
    let payLoadData = {
      garagePipelineStatusId: from === ROUTE.FunnelsBillOfSale ? 4 : 5,
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
    };

    if (from !== ROUTE.FunnelsBillOfSale) {
      payLoadData = null;
    }

    let data1 = cloneDeep(agreement);
    data1.isSellerApproved = 1;
    data1.dealStatus = 1;
    data1.sellerSignature = buyerSignature;
    data1.sellerSignatureDate = currentDate();
    data1.modificationType = MODIFICATIONTYPES?.RESUBMITMEMBER;
    data1.orderFunnelId = vehicle_Data?.orderFunnel?.orderFunnelId;
    dispatch(FunnelActions.reSubmitAgreementRequest(payLoadData, data1));
  };

  const getMuverMuvologistSignature = () => {
    const muverSignature = agreement?.buyerSignature;
    const muvologistSignature = agreement?.dealerSignature;
    const sellerSignature = agreement?.sellerSignature;
    const muvologist = agreement?.dealer;
    let muvologistName = muvologist?.firstName + ' ' + muvologist?.lastName;

    const muver = agreement?.buyer;
    let muverName = muver?.firstName + ' ' + muver?.lastName;

    let list = Signature;

    Signature[0].signature = muverSignature;
    Signature[0].DATE = currentDate(muverSignature?.updatedDate).format(
      'DD/MM/YYYY'
    );
    Signature[0].Name = muverName;
    // Signature[2].signature = sellerSignature;
    Signature[3].signature = muvologistSignature;
    Signature[3].Name = muvologistName;
    Signature[3].DATE = currentDate(muvologist?.updatedDate).format(
      'DD/MM/YYYY'
    );

    setSignature([...list]);
  };

  const goback = () => {
    navigation.navigate(ROUTE.MYCARS);
  };
  const goBack = () => {
    refRBSheet.current.close();
  };

  useEffect(() => {
    let payload = {
      funnelTypeId: vehicle_Data?.orderFunnel?.orderFunnelTypeId,
      garageId: vehicle_Data?.garageId,
    };
    dispatch(
      VehicleActions.GetOrderFunnelByGarageAndFunnelTypeRequest(payload)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let initials = route?.params?.inputfieldValue;

    if (!initials) {
      initials = getInitials(user?.firstName, user?.lastName);
    }
    setinputfieldValue(initials);
    setTimeout(() => {
      setisNotesAndSignatureShow(true);
    }, 3000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let dealerEstimatedPrice = agreement?.dealerEstimatedPrice;
    setType(from === ROUTE.CONSIGNFUNNEL ? 'Listing' : 'sell');
    if (isCompleted) {
      getMuverMuvologistSignature();
    }

    //changed by sarfraz //only request to cancel case test in sell funnel
    let funnelValues =
      garageDataAgreement?.isDealerApproved ||
      garageDataAgreement?.dealStatus === 3
        ? garageDataAgreement?.dealerEstimatedPrice
        : garageDataAgreement?.isBuyerApproved &&
          garageDataAgreement?.isDealerApproved //Add this AND Condition If dealer approved then price change kashif
        ? garageDataAgreement?.buyerEstimatedPrice
        : from === ROUTE.CONSIGNFUNNEL
        ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
        : dealerEstimatedPrice
        ? dealerEstimatedPrice + ''
        : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';

    // let funnelValues = isCompleted
    //   ? garageDataAgreement?.dealerEstimatedPrice
    //   : from === ROUTE.CONSIGNFUNNEL
    //   ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
    //   : dealerEstimatedPrice
    //   ? dealerEstimatedPrice + ''
    //   : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';

    let priceLocal = isCompleted
      ? garageDataAgreement?.dealerEstimatedPrice
      : from === ROUTE.CONSIGNFUNNEL
      ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
      : dealerEstimatedPrice
      ? dealerEstimatedPrice + ''
      : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';
    let lien = vehicle_Data?.lienAmount;
    let remaining = garageDataAgreement?.dealerEstimatedPrice
      ? garageDataAgreement?.dealerEstimatedPrice
      : priceLocal;
    if (lien) {
      remaining -= lien;
      onNumberChange(lien + '', setlienAmount, Standards.price);
      if (remaining < 0) {
        setprice(`${getCommaSeparatedValue(funnelValues)}`);
        setlienAmountMember(`${getCommaSeparatedValue(remaining * -1)}`);
        setbalanced(0);
      } else {
        setprice(`${getCommaSeparatedValue(funnelValues)}`);
        onNumberChange(remaining + '', setbalanced, Standards.price);
        setlienAmountMember('0');
      }
    } else {
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
      onNumberChange(lien + '', setlienAmount);
      setlienAmountMember('0');
      setlienAmount('0');
      onNumberChange(remaining + '', setbalanced);
    }
    onNumberChange(
      (garageDataAgreement?.dealerEstimatedPrice
        ? garageDataAgreement?.dealerEstimatedPrice
        : priceLocal) + '',
      setsellerPrice,
      Standards.price
    );

    setDATEOFAGREEMENT(currentDate().format('DD/MM/YYYY'));

    setEXPECTEDDELIVERYDATE(
      from === 'FunnelsBillOfSale'
        ? currentDate().add(15, 'days').format('DD/MM/YYYY')
        : currentDate().add(15, 'days').format('DD/MM/YYYY')
    );
    makeAddress();

    setLoader(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garageDataAgreement]);
  useEffect(() => {
    if (userSignature) {
      let newList = cloneDeep(Signature);
      newList[2].signature = userSignature;
      setSignature([...newList]);
      setbuyerSignature(userSignature);
    }
  }, []);
  useEffect(() => {
    let payload = {
      detailId: vehicle_Data?.orderFunnel?.orderFunnelId,
    };
    dispatch(FunnelActions.orderRequiredDetailRequest(payload));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToNextScreen = async () => {
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;
    let sellerEstimatedPrice = isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    var response;

    if (isImageLocal(buyerSignature)) {
      let image = getImageNameFromUri(buyerSignature);
      const body = new FormData();
      const newFile = {
        uri: buyerSignature,
        name: `${image.name}.${image.type}`,
        type: `image/${image.type}`,
      };
      body.append('files', newFile);

      setisUploadingSignature(true);
      response = await simpleImageUpload(body);
      if (response && response?.result) {
        if (vehicle_Data?.orderFunnel?.isCompleted) {
          reSubmitSignature(response?.result);
          return;
        }
      }
    }
    if (vehicle_Data?.orderFunnel?.isCompleted) {
      reSubmitSignature(buyerSignature);
      return;
    }

    let associatedMuverId =
      getAssociatedUser?.data?.userId ||
      vehicle_Data?.garageValuation?.garageAssociatedUserId ||
      funnelMuver?.userId;
    let data = {
      agreementDate: currentDate(),
      amountRemaining: lienAmount,
      dealCharges: 0,

      deliveryDate: currentDate().add(15, 'days'),
      disclouserDocuments: `Ownership Document,${
        !vehicle_Data?.vehicleFullyPaid ? 'Lien Payout,' : ''
      } Insurence Proof`,
      isSellerApproved: true,
      isVehicleNew: false,
      isVehiclePreOwned: true,
      modificationType: MODIFICATIONTYPES.FUNNELADD,
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
      sellerEstimatedPrice: sellerEstimatedPrice,
      sellerId: user?.userId,

      sellerSignature: isImageLocal(buyerSignature)
        ? response?.result
        : buyerSignature,
      sellerSignatureDate: currentDate(),
      associatedMuverId: associatedMuverId,
      totalOutstanding: balanced ? parseInt(balanced?.replace(/,/g, '')) : 0,
    };

    if (!data?.associatedMuverId) {
      data.associatedMuverId =
        getAssociatedUser?.data?.userId ||
        user?.connectedMuver?.userId ||
        funnelMuver?.userId;
    }
    data.buyerId = data?.associatedMuverId;

    let payLoad = {
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
      garageId: vehicle_Data?.garageId,
      orderFunnelTypeId: isSellFunnel ? 2 : 3,
      isCompleted: true,
      stepNumber: 3,
      associatedMuverId: associatedMuverId,
      valuationEstimatedPrice: sellerEstimatedPrice,
    };
    dispatch(FunnelActions.signAgreementRequest(data, payLoad, ROUTE.MYCARS));
    setisUploadingSignature(false);
  };
  const openRBSheet = () => {
    if (onfidoStatus) {
      // let newList = cloneDeep(Signature);
      if (user?.userSignature || userSignature) {
        let newList = cloneDeep(Signature);
        newList[2].signature = user?.userSignature || userSignature;
        setSignature([...newList]);
        setbuyerSignature(user?.userSignature || userSignature);
      } else {
        refRBSheet.current.open();
      }
    } else {
      setOnfidoStart(true);
    }
  };

  const isReSubmit = () => {
    return (
      (orderRequiredDetail?.data?.isSellerApproved &&
        !orderRequiredDetail?.data?.isBuyerApproved &&
        !orderRequiredDetail?.data?.isDealerApproved) ||
      (!orderRequiredDetail?.data?.isSellerApproved &&
        orderRequiredDetail?.data?.isBuyerApproved &&
        !orderRequiredDetail?.data?.isDealerApproved) ||
      (orderRequiredDetail?.data?.isSellerApproved &&
        orderRequiredDetail?.data?.isBuyerApproved &&
        orderRequiredDetail?.data?.isDealerApproved) ||
      (orderRequiredDetail?.data?.isSellerApproved &&
        orderRequiredDetail?.data?.isBuyerApproved &&
        !orderRequiredDetail?.data?.isDealerApproved)
    );
  };

  const downloadFile = async (code: any) => {
    let fileName = `${vehicle_Data?.year}${vehicle_Data?.makeName}.pdf`;

    if (IOS) {
      actualDownload(code, fileName, 'editAble');

      return;
    }

    checkPermission(PermissionRequest.READ_WRITEFILE, () =>
      actualDownload(code, fileName, 'editAble')
    );
    return;
    // check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE)
    //   .then((result) => {
    //     switch (result) {
    //       case RESULTS.UNAVAILABLE:
    //         catchError(
    //           'This feature is not available (on this device / in this context)',
    //           Toast_Types.error
    //         );
    //         break;
    //       case RESULTS.DENIED:
    //         request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE).then(
    //           (result) => {
    //             check(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE);

    //             switch (result) {
    //               case RESULTS.UNAVAILABLE:
    //                 catchError(
    //                   'This feature is not available (on this device / in this context)',
    //                   Toast_Types.error
    //                 );
    //                 break;
    //               case RESULTS.DENIED:
    //                 request(PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE).then(
    //                   (result) => {}
    //                 );
    //                 break;

    //               case RESULTS.BLOCKED:
    //                 catchError(
    //                   'The permission is denied and not requestable anymore',
    //                   Toast_Types.error
    //                 );
    //                 break;

    //               default:
    //                 actualDownload(code, vehicle_Data);
    //               //   case RESULTS.LIMITED:
    //               //     console.log(
    //               //       'The permission is limited: some actions are possible'
    //               //     );
    //               //     break;
    //               //   case RESULTS.GRANTED:
    //               //     console.log('The permission is granted');

    //               //     break;
    //             }
    //           }
    //         );
    //         break;

    //       case RESULTS.BLOCKED:
    //         catchError(
    //           'The permission is denied and not requestable anymore',
    //           Toast_Types.error
    //         );
    //         break;

    //       default:
    //         actualDownload(code, vehicle_Data);
    //     }
    //   })
    //   .catch((error) => {
    //     catchError('Something went wrong', Toast_Types.error);
    //   });
  };
  const loadPDF = () => {
    let Payload = {
      garageId: vehicle_Data?.garageId,
      pDFGenerateType:
        vehicle_Data?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
        vehicle_Data?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade
          ? 1
          : 2,
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
    };

    dispatch(FunnelActions.getPDFRequest(Payload, downloadFile));
  };

  const getDisabled = (List: any) => {
    if (List) {
      List.map((item: any) => {
        if (item?.initialShow === false) {
          setDisabled(true);
          return;
        } else {
          setDisabled(false);
        }
      });
    }
  };
  return (
    <View style={styles.container}>
      <FunnelHeader
        goBack={goback}
        headerTitle={from === ROUTE.CONSIGNFUNNEL ? 'Consign' : 'sell'}
        price={price}
        firstItem={vehicle_Data}
        stepList={
          from === ROUTE.CONSIGNFUNNEL ? CONSIGNFUNNELLIST : SELLFUNNELLIST
        }
        from={from}
        step={isCompleted ? 'Review Bill Of Sale' : 'Bill Of Sale'}
        navigation={navigation}
      />
      <Loader
        fullScreen
        loading={
          addFunnel?.loading ||
          isUploadingSignature ||
          reSubmitAgreement?.loading ||
          signAgreement?.loading ||
          orderRequiredDetail?.loading ||
          getPDF?.loading ||
          loader ||
          !isNotesAndSignatureShow
        }
      />
      <ScrollView contentContainerStyle={styles?.listPaddingBottom}>
        <View style={styles?.mainView}>
          <Text style={styles?.textStyle}>
            {FunnelsBillOfSaleEnum?.mainText}
          </Text>

          <MiddleText
            text="Bill Of Sale"
            left
            isBold
            style={styles?.middleText}
          />

          <DealComponent
            dateOfAgreement={DATEOFAGREEMENT}
            expectedDateOfDelivery={EXPECTEDDELIVERYDATE}
          />
          <BuyerSellerDetails
            orderRequiredDetail={orderRequiredDetail}
            sellerAddress={Buyer_SellerAdress[2]}
          />
          <DescriptionOfAssest vehicle_Data={vehicle_Data} isSell={from} />
          {isNotesAndSignatureShow && (
            <>
              <SellingPrice
                sellerPrice={sellerPrice}
                lienAmount={lienAmount}
                lienAmountMember={lienAmountMember}
                balanced={balanced}
                garageDataAgreement={garageDataAgreement?.dealerEstimatedPrice}
              />

              <NotesAndSignatures
                isIGotThis={isIGotThis?.data?.IGT}
                inputfieldValue={inputfieldValue}
                onSaveSign={onSaveSign}
                getDisabled={getDisabled}
                type={'Seller'}
                openRBSheet={openRBSheet}
                user={user}
                Signature={Signature[2]}
                setDisable={setDisable}
                from={from === ROUTE.FunnelsBillOfSale ? 'Sell' : 'Consign'}
                orderedRequiredDetail={orderRequiredDetail}
                onfidoResult={getOnfidoStatus?.data?.isVerified}
                preSelected={orderRequiredDetail}
              />
            </>
          )}
        </View>

        <GradientButton
          color={Colors?.primaryGradientUnselected}
          title={'Save PDF'}
          disabled={
            // orderRequiredDetail?.data?.orderFunnel?.isCompleted &&
            // vehicleForTrade?.data?.agreement &&
            (orderRequiredDetail?.data?.isSellerApproved &&
              !orderRequiredDetail?.data?.isBuyerApproved &&
              !orderRequiredDetail?.data?.isDealerApproved) ||
            (!orderRequiredDetail?.data?.isSellerApproved &&
              orderRequiredDetail?.data?.isBuyerApproved &&
              !orderRequiredDetail?.data?.isDealerApproved) ||
            (orderRequiredDetail?.data?.isSellerApproved &&
              orderRequiredDetail?.data?.isBuyerApproved &&
              orderRequiredDetail?.data?.isDealerApproved) ||
            (orderRequiredDetail?.data?.isSellerApproved &&
              orderRequiredDetail?.data?.isBuyerApproved &&
              !orderRequiredDetail?.data?.isDealerApproved)
              ? false
              : disableButton || buyerSignature === null
          }
          onPress={loadPDF}
          style={styles.pdfButton}
          titleStyle={styles?.titleStyle}
        />
        {isReSubmit() ? null : (
          <GradientButton
            titleStyle={styles?.titleStyle}
            // disabled={true}
            disabled={disableButton || buyerSignature === null}
            title={
              from === ROUTE?.FunnelsBillOfSale
                ? 'Sell my vehicle'
                : from === ROUTE.CONSIGNFUNNEL
                ? 'List my vehicle'
                : 'Continue'
            }
            onPress={goToNextScreen}
            style={[styles.button, styles.buttonRegister]}
          />
        )}

        <DigiSign
          title={'Member'}
          ref={refRBSheet}
          onSaveSign={onSaveSign}
          onclose={goBack}
        />
        {onfidoStart && <OnFido from={true} />}
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.blackLight,
  },
  mainView: {
    width: '95%',
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },
  middleText: {
    paddingVertical: 0,
    marginVertical: 0,
    paddingTop: responsiveHeight(5),
    width: responsiveWidth(94),
    alignSelf: 'center',
    paddingHorizontal: responsiveWidth(2),
    textTransform: 'none',
    fontSize: FONT_SIZE?.x1Large,
  },
  textStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
    marginTop: responsiveHeight(2),
    marginLeft: responsiveWidth(2),
  },
  button: {
    // backgroundColor: Colors.primaryBorderColor,
    width: responsiveWidth(85),
    borderWidth: 1,
    borderColor: Colors.primaryBorderColor,
    marginTop: responsiveHeight(1.5),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    textTransform: 'none',
  },
  buttonRegister: {
    // backgroundColor: Colors.lightOrange,
  },
  titleStyle: {
    textTransform: 'none',
  },

  pdfButton: {
    width: responsiveWidth(85),
    ...BORDERRADIUSNew,
    borderColor: Colors.primaryBorderColor,
    marginTop: responsiveHeight(5),
    alignSelf: 'center',
    textTransform: 'none',
  },
  listPaddingBottom: {
    paddingBottom: responsiveHeight(4),
  },
});

export default FunnelsBillOfSale;
