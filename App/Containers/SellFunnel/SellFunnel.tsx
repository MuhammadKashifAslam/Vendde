import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {WebView} from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import {
  Agreement1,
  AvoideKeyBoard,
  Button,
  DigiSign,
  FunnelHeader,
  Loader,
} from '../../Components';
import {
  CONSIGNFUNNELLIST,
  currentDate,
  MODIFICATIONTYPES,
  SELLFUNNELLIST,
  Standards,
} from '../../Constants';
import {FunnelActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {
  catchError,
  cloneDeep,
  getCommaSeparatedValue,
  getImageNameFromUri,
  getInitials,
  onNumberChange,
} from '../../Utilities';

const SellFunnel = ({navigation, route}) => {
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

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const user = useSelector((state: IState) => state?.user?.user);
  const orderRequiredDetail = useSelector(
    (state: IState) => state?.funnel?.orderRequiredDetail
  );

  const [price, setprice] = useState('');
  const [buyerSignature, setbuyerSignature] = useState('');

  const [inputfieldValue, setinputfieldValue] = useState('');
  const [isUploadingSignature, setisUploadingSignature] = useState(false);
  const [intial1, setIntial1] = useState('');
  const [intial2, setIntial2] = useState('');
  const [intial3, setIntial3] = useState('');
  const [intial4, setIntial4] = useState('');
  const [intial5, setIntial5] = useState('');

  const from = route?.params?.from;

  const isCompleted = route?.params?.isCompleted;
  const agreement = vehicle_Data?.agreement;

  const [DATEOFAGREEMENT, setDATEOFAGREEMENT] = useState('');

  const [EXPECTEDDELIVERYDATE, setEXPECTEDDELIVERYDATE] = useState('');

  const refRBSheet = useRef(null);
  const [checked, setChecked] = useState({});

  const [sellerPrice, setsellerPrice] = useState('');
  const [lienAmount, setlienAmount] = useState('');
  const [balanced, setbalanced] = useState('');
  const [lienAmountMember, setlienAmountMember] = useState('');
  const [type, setType] = useState('');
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
  const reSubmitSignature = (image) => {
    let payLoadData = {
      garagePipelineStatusId: from === ROUTE.FunnelsBillOfSale ? 4 : 5,
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
    };

    if (from !== ROUTE.FunnelsBillOfSale) {
      payLoadData = null;
    }

    let data1 = cloneDeep(agreement);

    // data1.buyer.imageUrl = image;
    // data1.dealer.imageUrl = image;
    data1.isSellerApproved = 1;
    data1.modificationType = MODIFICATIONTYPES.RESUBMITMEMBER;
    data1.orderFunnelId = vehicle_Data?.orderFunnel?.orderFunnelId;

    dispatch(FunnelActions.reSubmitAgreementRequest(payLoadData, data1));
  };
  const goToNextScreen = async () => {
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;
    let sellerEstimatedPrice = isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    let image = getImageNameFromUri(buyerSignature);
    const body = new FormData();
    const newFile = {
      uri: buyerSignature,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);

    setisUploadingSignature(true);
    const response = await simpleImageUpload(body);
    if (response && response?.result) {
      if (vehicle_Data?.orderFunnel?.isCompleted) {
        reSubmitSignature(response?.result);
        return;
      }

      let data = {
        agreementDate: currentDate(),
        amountRemaining: lienAmount,
        dealCharges: 2000,
        deliveryDate: currentDate().add(28, 'days'),
        disclouserDocuments:
          'Ownership Document, Lien Payout, License, Insurence Proof',
        isSellerApproved: true,
        isVehicleNew: checked['1'] ? true : false,
        isVehiclePreOwned: checked['2'] ? true : false,
        modificationType: MODIFICATIONTYPES.FUNNELADD,
        orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
        sellerEstimatedPrice: sellerEstimatedPrice,
        sellerId: user?.userId,

        sellerSignature: response?.result,
        sellerSignatureDate: currentDate(),
        associatedMuverId:
          vehicle_Data?.garageValuation?.garageAssociatedUserId,
        totalOutstanding: balanced ? parseInt(balanced?.replace(/,/g, '')) : 0,
      };
      let payLoad = {
        orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
        garageId: vehicle_Data?.garageId,
        orderFunnelTypeId: isSellFunnel ? 2 : 3,
        isCompleted: true,
        stepNumber: 3,
        associatedMuverId: funnelMuver?.userId,
      };

      let fromScreen = isSellFunnel
        ? ROUTE.FunnelsBillOfSale
        : ROUTE.CONSIGNFUNNEL;
      dispatch(FunnelActions.signAgreementRequest(data, payLoad, ROUTE.MYCARS));
      setisUploadingSignature(false);
      return;

      // setTimeout(() => {
      //   dispatch(
      //     FunnelActions.addFunnelRequest(payLoad, ROUTE.MYCARS, {}, fromScreen),
      //   );
      // }, 1);
    } else {
      catchError();
    }
    setisUploadingSignature(false);
  };

  const onSaveSign = (sign) => {
    setbuyerSignature(sign);
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;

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
    refRBSheet.current.close();
  };

  //render item for center dropoff

  const goBack = () => {
    refRBSheet.current.close();
  };
  const openRBSheet = () => {
    refRBSheet.current.open();
  };
  const goback = () => {
    navigation.navigate(ROUTE.MYCARS);
  };

  const makeAddress = () => {
    if (funnelMuver?.userAddress) {
      let funnelMuverAddress =
        funnelMuver?.userAddress || funnelMuver?.userAddresses[0];
      // let funnelMuverAddress = {
      //   userAddressId: 62,
      //   userId: 16,
      //   street: '1 King St West Suite 4800',
      //   city: 'Toronto',
      //   province: 'Ontario',
      //   provinceAbrivation: 'ON',
      //   postalCode: 'V0E 2W0',
      //   addressType: 1,
      //   isSameBillingAddress: false,
      //   isSameShippingAddress: false,
      //   latitude: 0,
      //   longitude: 0,
      //   distance: 0,
      //   isDeleted: false,
      //   createdBy: 0,
      //   updatedBy: 16,
      //   createdDate: '0001-01-01T00:00:00',
      //   updatedDate: '2021-08-02T09:18:06.893845',
      // };
      let muverAddress = {
        title: 'BUYER NAME & ADDRESS',
        name: 'TYLER FRENCH',
        Address: '389 BOXWOORD ST,',
        detail: 'KINGSTON',
        Loc: 'K7M7118, CANADA',
        OMVIC: 'OMVIC#',
        HST: 'HST#',
      };

      muverAddress.name = funnelMuver.firstName + ' ' + funnelMuver.lastName;
      muverAddress.Address = funnelMuverAddress.street;
      muverAddress.detail =
        funnelMuverAddress.province +
        ', ' +
        funnelMuverAddress.provinceAbrivation;
      muverAddress.Loc = funnelMuverAddress.postalCode;
      let newList = Buyer_SellerAdress;
      newList[0] = muverAddress;

      setBuyer_SellerAdress([...newList]);
    }
    // if (funnelMuver?.userAddresses && funnelMuver?.userAddresses.length) {
    //   let funnelMuverAddress = funnelMuver?.userAddresses[0];
    //   // let funnelMuverAddress = {
    //   //   userAddressId: 62,
    //   //   userId: 16,
    //   //   street: '1 King St West Suite 4800',
    //   //   city: 'Toronto',
    //   //   province: 'Ontario',
    //   //   provinceAbrivation: 'ON',
    //   //   postalCode: 'V0E 2W0',
    //   //   addressType: 1,
    //   //   isSameBillingAddress: false,
    //   //   isSameShippingAddress: false,
    //   //   latitude: 0,
    //   //   longitude: 0,
    //   //   distance: 0,
    //   //   isDeleted: false,
    //   //   createdBy: 0,
    //   //   updatedBy: 16,
    //   //   createdDate: '0001-01-01T00:00:00',
    //   //   updatedDate: '2021-08-02T09:18:06.893845',
    //   // };
    //   let muverAddress = {
    //     title: 'BUYER NAME & ADDRESS',
    //     name: 'TYLER FRENCH',
    //     Address: '389 BOXWOORD ST,',
    //     detail: 'KINGSTON',
    //     Loc: 'K7M7118, CANADA',
    //     OMVIC: 'OMVIC#',
    //     HST: 'HST#',
    //   };
    //   muverAddress.name = funnelMuver.firstName + ' ' + funnelMuver.lastName;
    //   muverAddress.Address = funnelMuverAddress.street;
    //   muverAddress.detail =
    //     funnelMuverAddress.province +
    //     ', ' +
    //     funnelMuverAddress.provinceAbrivation;
    //   muverAddress.Loc = funnelMuverAddress.postalCode;
    //   let newList = Buyer_SellerAdress;
    //   newList[0] = muverAddress;

    //   setBuyer_SellerAdress([...newList]);
    // }

    if (user?.userAddresses && user?.userAddresses.length) {
      let myAddress = user?.userAddresses[0];

      let address = {
        title: 'SELLER NAME & ADDRESS',
        name: 'TYLER FRENCH',
        Address: '389 BOXWOORD ST,',
        detail: 'KINGSTON',
        Loc: 'K7M7118, CANADA',
        OMVIC: 'OMVIC#',
        HST: 'HST#',
      };
      address.name = user.firstName + ' ' + user.lastName;
      address.Address = myAddress.street;
      address.detail = myAddress.province + ', ' + myAddress.provinceAbrivation;
      address.Loc = myAddress.postalCode;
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
  useEffect(() => {
    let dealerEstimatedPrice = agreement?.dealerEstimatedPrice;
    setType(from === ROUTE.CONSIGNFUNNEL ? 'Listing' : 'sell');
    if (isCompleted) {
      getMuverMuvologistSignature();
    }
    let priceLocal =
      from === ROUTE.CONSIGNFUNNEL
        ? vehicle_Data?.garageValuation?.consignEstimatedPrice + ''
        : dealerEstimatedPrice
        ? dealerEstimatedPrice + ''
        : vehicle_Data?.garageValuation?.sellEstimatedPrice + '';
    let lien = vehicle_Data?.lienAmount;
    let remaining = priceLocal;
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;

    // if (!isSellFunnel) {
    //   remaining -= 2000;
    // }

    if (lien) {
      remaining -= lien;
      onNumberChange(lien + '', setlienAmount, Standards.price);
      if (remaining < 0) {
        setprice(`${getCommaSeparatedValue(remaining)}`);
        setlienAmountMember(`${getCommaSeparatedValue(remaining * -1)}`);
        setbalanced(0);
      } else {
        setprice(`${getCommaSeparatedValue(remaining)}`);
        onNumberChange(remaining + '', setbalanced, Standards.price);
      }
    } else {
      setprice(`${getCommaSeparatedValue(priceLocal)}`);
      onNumberChange(lien + '', setlienAmount);
      setlienAmountMember('0');
      setlienAmount('0');
      onNumberChange(remaining + '', setbalanced);
    }
    onNumberChange(priceLocal + '', setsellerPrice, Standards.price);

    setDATEOFAGREEMENT(currentDate().format('DD/MM/YYYY'));

    setEXPECTEDDELIVERYDATE(
      from === 'SellFunnel'
        ? currentDate().add(14, 'days').format('DD/MM/YYYY')
        : currentDate().add(28, 'days').format('DD/MM/YYYY')
    );

    let initials = route?.params?.inputfieldValue;

    if (!initials) {
      initials = getInitials(user.firstName, user.lastName);
    }
    makeAddress();

    setinputfieldValue(initials);
  }, []);
  const OnMessage = (message) => {
    let id = message.nativeEvent.data;

    if (id === '1') {
      setIntial1(inputfieldValue);
    }
    if (id === '2') {
      setIntial2(inputfieldValue);
    }
    if (id === '3') {
      setIntial3(inputfieldValue);
    }
    if (id === '4') {
      setIntial4(inputfieldValue);
    }
    if (id === '5') {
      setIntial5(inputfieldValue);
    }
  };
  useEffect(() => {
    if (agreement) {
      let payload = {
        detailId: vehicle_Data?.agreement?.id,
      };

      dispatch(FunnelActions.orderRequiredDetailRequest(payload));
    }
  }, []);

  return (
    <View style={styles.container}>
      <AvoideKeyBoard>
        <FunnelHeader
          goBack={navigation.goBack}
          navigation={navigation}
          headerTitle={from === ROUTE.CONSIGNFUNNEL ? 'Add to market' : 'sell'}
          price={price}
          firstItem={vehicle_Data}
          stepList={
            from === ROUTE.CONSIGNFUNNEL ? CONSIGNFUNNELLIST : SELLFUNNELLIST
          }
          step={'Review & Submit Order'}
        />

        <WebView
          style={styles.webViewStyles}
          originWhitelist={['*']}
          allowUniversalAccessFromFileURLs={true}
          allowFileAccessFromFileURLs={true}
          allowFileAccess={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          onMessage={OnMessage}
          androidLayerType={'hardware'}
          source={{
            baseUrl: '',
            ...Agreement1(
              vehicle_Data,
              DATEOFAGREEMENT,
              EXPECTEDDELIVERYDATE,
              Buyer_SellerAdress[2],
              sellerPrice,
              lienAmount,
              lienAmountMember,
              balanced,
              inputfieldValue,
              Signature,
              type,
              orderRequiredDetail,
              from
            ),
          }}
        />

        <Button
          titleStyle={styles.buttonTitle}
          style={styles.buttonForDigiSign}
          title={'DIGI Sign'}
          onPress={openRBSheet}
        />

        {/* <Button
          disabled={
            buyerSignature
              ? intial1 && intial2 && intial3 && intial4 && intial5
                ? false
                : true
              : true
          }
          titleStyle={styles.buttonTitle}
          style={
            buyerSignature
              ? intial1 && intial2 && intial3 && intial4 && intial5
                ? styles.buttonForSavePdf
                : styles.buttonForSavepdfPressed
              : styles.buttonForSavepdfPressed
          }
          title={'Submit for review'}
          onPress={goToNextScreen}
        /> */}
        <DigiSign
          title={'Member'}
          ref={refRBSheet}
          onSaveSign={onSaveSign}
          onclose={goBack}
        />
      </AvoideKeyBoard>

      <Loader
        fullScreen
        loading={
          addFunnel.loading ||
          isUploadingSignature ||
          reSubmitAgreement.loading ||
          signAgreement.loading ||
          orderRequiredDetail?.loading
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },

  webViewStyles: {
    marginHorizontal: responsiveFontSize(1),
    paddingHorizontal: responsiveWidth(5),
    height: responsiveHeight(80),
    backgroundColor: 'black',
  },

  buttonTitle: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
  },
  buttonForSavepdfPressed: {
    width: '90%',
    backgroundColor: '#292929',
    alignSelf: 'center',
    flex: 0,
    ...BORDERRADIUS,
    height: responsiveHeight(7),
    marginVertical: responsiveHeight(0.1),
    marginTop: responsiveHeight(1.5),
    bottom: responsiveHeight(1),
  },
  buttonForSavePdf: {
    width: '90%',
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    flex: 0,
    ...BORDERRADIUS,
    height: responsiveHeight(7),
    marginVertical: responsiveHeight(0.1),
    marginTop: responsiveHeight(1.5),
    bottom: responsiveHeight(1),
  },

  checkboxStyle: {
    backgroundColor: 'black',
  },
  paymentTermView: {
    marginTop: responsiveHeight(10),
  },
  Notes_signContentView: {
    marginTop: responsiveHeight(5),
  },
  DigiSignButtonView: {
    margin: responsiveWidth(5),
    backgroundColor: 'green',
  },
  CheckboxtitleView: {
    flexDirection: 'row',
    marginRight: responsiveWidth(10),
  },
  checkBox: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    marginVertical: '2%',
    fontFamily: Fonts.bold,
  },

  buttonForDigiSign: {
    width: '90%',
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    ...BORDERRADIUS,
    height: responsiveHeight(7),
    marginVertical: responsiveHeight(0.1),
  },
  savePDf: {
    width: '49%',
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    flex: 0,
    ...BORDERRADIUS,
    height: responsiveHeight(7),
    marginVertical: responsiveHeight(0.1),
  },
});

export default SellFunnel;
