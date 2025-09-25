import React, {useEffect, useRef, useState} from 'react';
import {Modal, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  BuyerSellerDetails,
  DealComponent,
  DescriptionOfAssest,
  DigiSign,
  GradientButton,
  Loader,
  NotesAndSignatures,
  PurchasePriceAndPayment,
  SellingPrice,
  ShowPDF,
  VehicelPriceAndChooseExtra,
} from '../../../Components';
import {setNotificationPayload} from '../../../Utilities/notification-handler';

import AssurancesRBSheet from '../../../Components/VenddeAssurances/AssuranceRBsheet/AssuranceRBsheet';
import {
  Assurances_Type,
  currentDate,
  FONT_SIZE,
  FunnelTypes,
  IOS,
  PermissionRequest,
} from '../../../Constants';
import {FunnelActions, UserActions} from '../../../Constants/ActionNames';
// eslint-disable-next-line
import moment from 'moment';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {simpleImageUpload} from '../../../Sagas/UserSaga';
import {Colors, Fonts} from '../../../Themes';
import {
  actualDownload,
  catchError,
  checkPermission,
  cloneDeep,
  funnelStatus,
  getAssuranceList,
  getCommaSeparatedValue,
  getImageNameFromUri,
} from '../../../Utilities';

const ListingAgreement = () => {
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );
  const orderRequiredDetail = useSelector(
    (state: IState) => state?.funnel?.orderRequiredDetail
  );

  const getAssociatedUser = useSelector(
    (state: IState) => state?.user?.getAssociatedUser
  );

  const pdfCode: any = useSelector((state: IState) => state?.funnel?.getPDF);
  const user: any = useSelector((state: IState) => state?.user?.user);
  const [lienAmountMember, setLienAmountMember]: any = useState('');
  const [pdfVisible, setpdfVisible]: any = useState(false);
  const [balanced, setBalanced]: any = useState('');
  const [disabled, setDisabled]: any = useState(true);
  const dispatch = useDispatch();
  const [isUploadingSignature, setisUploadingSignature]: any = useState(false);
  const refRBSheet: any = useRef(null);
  const [localCode, setLocalCode]: any = useState('');
  const [inputfieldValue, setinputfieldValue]: any = useState('');
  const [seller, setseller]: any = useState(null);
  const [intial1, setIntial1]: any = useState('');
  const [intial2, setIntial2]: any = useState('');
  const [intial3, setIntial3]: any = useState('');
  const [intial4, setIntial4]: any = useState('');
  const [intial5, setIntial5]: any = useState('');
  const [initials, setAllInitials] = useState([
    {
      init1: intial1,
      init2: intial2,
      init3: intial3,
      init4: intial4,
      init5: intial5,
    },
    {
      signature: '',
    },
  ]);

  useEffect(() => {
    let firstname = user?.firstName.charAt(0);
    let lastname = user?.lastName.charAt(0);
    setinputfieldValue(firstname.concat('', lastname).toUpperCase());

    setseller(orderRequiredDetail?.data?.buyer);
  }, []);

  const [DATEOFAGREEMENT, setDATEOFAGREEMENT]: any = useState(
    moment().format('DD/MM/YYYY')
  );

  const [buyerSignature, setbuyerSignature]: any = useState(null);
  const [costOfFinancing, setcostOfFinancing]: any = useState(0);

  const [EXPECTEDDELIVERYDATE, setEXPECTEDDELIVERYDATE] = useState(
    currentDate().add(30, 'days').format('DD/MM/YYYY')
  );
  const getPaymentDetail = () => {
    return orderRequiredDetail?.data?.approvalOrderPaymentDetail
      ? orderRequiredDetail?.data?.approvalOrderPaymentDetail
      : orderRequiredDetail?.data?.paymentDetail;
  };

  useEffect(() => {
    if (vehicleForTrade?.data) {
      let payload = {
        funnelType: vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId,
        garageId: vehicleForTrade?.data?.garageId,
      };
      dispatch(UserActions.getAssociatedUserRequest(payload));
    }
  }, []);

  useEffect(() => {
    let calculateLienAmountPaidMember =
      getPaymentDetail()?.estimatedTradinInPrice -
      getPaymentDetail()?.lienAmount;
    // myVehicleForTrade?.data?.garageValuation?.tradeInEstimatedPrice -
    // myVehicleForTrade?.data?.lienAmount;
    if (calculateLienAmountPaidMember > 0) {
      setLienAmountMember('0');
      setBalanced(getCommaSeparatedValue(calculateLienAmountPaidMember));
    } else {
      setLienAmountMember(
        getCommaSeparatedValue(
          getPaymentDetail()?.estimatedTradinInPrice -
            getPaymentDetail()?.lienAmount
          // myVehicleForTrade?.data?.garageValuation?.tradeInEstimatedPrice -
          //   myVehicleForTrade?.data?.lienAmount
        )
      );
      setBalanced('0');
    }
    setEXPECTEDDELIVERYDATE(currentDate().add(30, 'days').format('DD/MM/YYYY'));
    getPaymentDetail();

    setseller(orderRequiredDetail?.data?.buyer);
  }, [orderRequiredDetail?.data]);

  const dealerName = () => {
    let dealerName = orderRequiredDetail?.data?.dealerDetail
      ? orderRequiredDetail?.data?.dealerDetail?.lastName
        ? orderRequiredDetail?.data?.dealerDetail?.firstName +
          ' ' +
          orderRequiredDetail?.data?.dealerDetail?.lastName +
          ' ' +
          orderRequiredDetail?.data?.buyerDetail?.provisonalLicenseNumber
        : ''
      : '';

    return dealerName;
  };

  const getSellerId = () => {
    let sellerId = orderRequiredDetail?.data?.buyerDetail
      ? orderRequiredDetail?.data?.buyerDetail?.userId
      : user?.connectedMuver
      ? user?.connectedMuver?.userId
      : getAssociatedUser?.data?.userId;
    return sellerId;
  };

  const sellerName = () => {
    let sellerName = orderRequiredDetail?.data?.buyerDetail
      ? orderRequiredDetail?.data?.buyerDetail?.firstName +
        ' ' +
        orderRequiredDetail?.data?.buyerDetail?.lastName +
        ' / ' +
        orderRequiredDetail?.data?.buyerDetail?.provisonalLicenseNumber
      : user?.connectedMuver
      ? user?.connectedMuver?.firstName +
        ' ' +
        user?.connectedMuver?.lastName +
        ' / ' +
        user?.connectedMuver?.provisonalLicenseNumber
      : getAssociatedUser?.data?.firstName +
        ' ' +
        getAssociatedUser?.data?.lastName +
        ' / ' +
        getAssociatedUser?.data?.provisonalLicenseNumber;
    return sellerName;
  };
  const goBack = () => {
    refRBSheet.current.close();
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

  const onSaveSign = (sign: any) => {
    if (!user?.userSignature) {
      //it will save signature  first time

      dispatch(
        UserActions.uploadusersignatureRequest({
          image: sign,
          type: 7,
        })
      );
    }

    setbuyerSignature(sign);
    initials[1].signature = sign;
    let list = initials;
    initials[0].init1 = intial1;
    initials[0].init2 = intial2;
    initials[0].init3 = intial3;
    initials[0].init4 = intial4;
    initials[0].init5 = intial5;
    setAllInitials([...list]);
    refRBSheet.current.close();
  };

  const reSubmitSignature = () => {
    let payLoadData = {
      garagePipelineStatusId: 4,
      orderFunnelId: orderRequiredDetail?.data?.orderFunnel?.orderFunnelId,
    };

    let resubmitPayload = cloneDeep(
      orderRequiredDetail?.data?.orderFunnel?.agreement
    );
    resubmitPayload.isSellerApproved = true;
    resubmitPayload.isAgreementCompleted = true;

    resubmitPayload.dealStatus = 1;
    resubmitPayload.sellerSignature = buyerSignature;
    resubmitPayload.sellerSignatureDate = currentDate();
    resubmitPayload.modificationType = 'RESUBMIT-MEMBER-TRADE';
    resubmitPayload.orderFunnelId =
      orderRequiredDetail?.data?.orderFunnel?.orderFunnelId;

    dispatch(
      FunnelActions.reSubmitAgreementRequest(payLoadData, resubmitPayload)
    );
  };

  const onsubmit = async () => {
    let image = getImageNameFromUri(buyerSignature);

    const body = new FormData();
    setisUploadingSignature(true);

    const newFile = {
      uri: buyerSignature,
      name: `${image.name}.${image.type}`,
      type: `image/${image.type}`,
    };
    body.append('files', newFile);

    const response = await simpleImageUpload(body);

    if (response && response?.result) {
      let data = {
        orderFunnelId: orderRequiredDetail?.data?.orderFunnelId
          ? orderRequiredDetail?.data?.orderFunnelId
          : 0,
        orderFunnelTypeId: orderRequiredDetail?.data?.orderFunnelTypeId
          ? orderRequiredDetail?.data?.orderFunnelTypeId
          : orderRequiredDetail?.data?.orderFunnel?.orderFunnelId,
        agreementDate:
          orderRequiredDetail?.data?.agreementDate || currentDate(),
        deliveryDate:
          orderRequiredDetail?.data?.deliveryDate ||
          currentDate().add(30, 'days'),
        sellerEstimatedPrice: vehicleForTrade?.data?.garageValuation
          ? vehicleForTrade?.data?.garageValuation?.sellEstimatedPrice
          : 0,

        dealCharges: 0,
        amountRemaining: getPaymentDetail()?.lienAmount || 0,

        buyerId: getSellerId(),
        sellerSignature: buyerSignature,
        sellerSignatureDate: currentDate(),
        sellerId: user?.userId,
        isSellerApproved: true,
        isAgreementCompleted: false,
        isVehicleNew: false,
        isVehiclePreOwned: true,
        disclouserDocuments: myVehicleForTrade?.data
          ? myVehicleForTrade?.data?.declarations
            ? myVehicleForTrade?.data?.declarations?.replace(/\r\n/gi, '')
            : '-'
          : vehicleForTrade?.data?.declarations
          ? vehicleForTrade?.data?.declarations?.replace(/\r\n/gi, '')
          : '-',
        modificationType: vehicleForTrade?.data?.agreement
          ? 'RESUBMIT-MEMBER-TRADE'
          : 'FUNNEL-ADD',

        totalOutstanding: myVehicleForTrade?.data
          ? vehicleForTrade?.data?.garageValuation?.sellEstimatedPrice -
            getPaymentDetail()?.lienAmount
          : 0,
      };

      if (orderRequiredDetail?.data?.orderFunnel?.isCompleted) {
        reSubmitSignature(response?.result);
        return;
      }

      let payLoad = {
        orderFunnelTypeId: orderRequiredDetail?.data?.orderFunnelTypeId
          ? orderRequiredDetail?.data?.orderFunnelTypeId
          : orderRequiredDetail?.data?.orderFunnel?.orderFunnelId,
        orderFunnelId: getPaymentDetail()?.orderFunnelId
          ? getPaymentDetail()?.orderFunnelId
          : 0,
        garageId:
          orderRequiredDetail?.data?.orderFunnelTypeId === FunnelTypes.Purchase
            ? vehicleForTrade?.data?.garageId
              ? vehicleForTrade?.data?.garageId
              : 0
            : myVehicleForTrade?.data?.garageId
            ? myVehicleForTrade?.data?.garageId
            : 0,
        tradeInGarageId:
          orderRequiredDetail?.data?.orderFunnelTypeId === FunnelTypes.Purchase
            ? myVehicleForTrade?.data?.garageId
              ? myVehicleForTrade?.data?.garageId
              : 0
            : vehicleForTrade?.data?.garageId
            ? vehicleForTrade?.data?.garageId
            : 0,
        ListingMuverId: vehicleForTrade?.data?.approvedById,
        // orderFunnelTypeId: getPaymentDetail()?.orderFunnelTypeId,
        stepNumber: 6,
        IsCompleted: true,
      };
      setisUploadingSignature(false);

      let notification = setNotificationPayload(
        user,
        user?.connectedMuver,
        vehicleForTrade?.data,
        'MemberSubmitFunnel',
        false,
        true
      );

      dispatch(
        FunnelActions.signAgreementRequest(
          data,
          payLoad,
          ROUTE.MYCARS,
          {},
          notification
        )
      );
      return;
    } else {
      catchError();
    }
  };

  const openRBSheet = () => {
    if (user?.userSignature) {
      setbuyerSignature(user?.userSignature);
      initials[1].signature = user?.userSignature;
      setbuyerSignature(user?.userSignature);
      setAllInitials([...initials]);
    } else {
      refRBSheet.current.open();
    }
  };

  const downloadFile = async (code) => {
    setLocalCode(code);
    let fileName = `${vehicleForTrade?.data?.year}${vehicleForTrade?.data?.makeName}.pdf`;
    if (IOS) {
      actualDownload(code, fileName, 'editAble');
      return;
    }
    checkPermission(
      PermissionRequest.READ_WRITEFILE,
      // onSuccess
      () => actualDownload(code, fileName)
    );
  };

  const closePdf = () => {
    setpdfVisible(!pdfVisible);
  };
  const loadPDF = () => {
    let Payload = {
      garageId: vehicleForTrade?.data?.garageId,
      pDFGenerateType:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Purchase ||
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
          FunnelTypes.Trade
          ? 1
          : 2,
      orderFunnelId: vehicleForTrade?.data?.orderFunnel?.orderFunnelId,
    };

    dispatch(FunnelActions.getPDFRequest(Payload, downloadFile));
  };
  const isReSubmit = () => {
    return (
      // // orderRequiredDetail?.data?.orderFunnel?.isCompleted &&
      // // vehicleForTrade?.data?.agreement &&
      // (orderRequiredDetail?.data?.isSellerApproved &&
      //   !orderRequiredDetail?.data?.isBuyerApproved &&
      //   !orderRequiredDetail?.data?.isDealerApproved) ||
      // (!orderRequiredDetail?.data?.isSellerApproved &&
      //   orderRequiredDetail?.data?.isBuyerApproved &&
      //   !orderRequiredDetail?.data?.isDealerApproved) ||
      // (orderRequiredDetail?.data?.isSellerApproved &&
      //   orderRequiredDetail?.data?.isBuyerApproved &&
      //   orderRequiredDetail?.data?.isDealerApproved) ||
      // (orderRequiredDetail?.data?.isSellerApproved &&
      //   orderRequiredDetail?.data?.isBuyerApproved &&
      //   !orderRequiredDetail?.data?.isDealerApproved)
      funnelStatus(orderRequiredDetail?.data)
    );
  };

  const checkDisabled = () => {
    if (disabled || buyerSignature === null) {
      return true;
    } else {
      if (isReSubmit()) {
        return true;
      } else {
        return false;
      }
    }
  };
  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={
          isUploadingSignature ||
          orderRequiredDetail?.loading ||
          pdfCode?.loading
        }
      />
      <>
        <ScrollView contentContainerStyle={styles?.listPaddingBottom}>
          <AvoideKeyBoard>
            <View style={styles?.mainView}>
              <Text style={styles?.textStyle}>
                {/* Please review the details of your order before proceeding. Once
                confirmed and submitted, the vehicle’s listing Venddor will
                contact you shortly thereafter to fine-tune any remaining
                details. */}
                Please review the details of your order. Once submitted, your
                Venddor help coordinate any remaining details.
              </Text>
              <DealComponent
                noHeader={true}
                orderDetail={orderRequiredDetail?.data}
                dateOfAgreement={DATEOFAGREEMENT}
                expectedDateOfDelivery={EXPECTEDDELIVERYDATE}
              />
              <BuyerSellerDetails
                from={'Trade'}
                orderRequiredDetail={user?.userAddresses[0]}
                name={user?.firstName + ' ' + user?.lastName}
                sellerAddress={seller?.userAddress}
              />
              <DescriptionOfAssest
                from={'Trade'}
                vehicle_Data={vehicleForTrade?.data}
                TradeData={myVehicleForTrade?.data || null}
              />
              {myVehicleForTrade?.data ? (
                <SellingPrice
                  sellerPrice={getCommaSeparatedValue(
                    getPaymentDetail()?.estimatedTradinInPrice
                    // myVehicleForTrade?.data?.garageValuation
                    //   ?.tradeInEstimatedPrice
                  )}
                  lienAmount={
                    getPaymentDetail()?.lienAmount
                    // myVehicleForTrade?.data?.lienAmount
                  }
                  lienAmountMember={lienAmountMember}
                  balanced={balanced}
                  from={'Trade'}
                />
              ) : null}

              <VehicelPriceAndChooseExtra
                vehicleForTrade={vehicleForTrade?.data}
                orderRequiredDetail={getPaymentDetail()}
              />
              <PurchasePriceAndPayment
                orderDetail={getPaymentDetail()}
                totalVehiclePrice={vehicleForTrade?.data?.approvedPrice}
                costOfFinancing={costOfFinancing.toFixed(2)}
                payment={
                  vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
                    FunnelTypes.Purchase &&
                  !vehicleForTrade?.data?.orderFunnel?.tradeInGarageId
                    ? 0
                    : getPaymentDetail()?.monthylPrice
                }
              />

              <NotesAndSignatures
                inputfieldValue={inputfieldValue}
                orderDetail={getPaymentDetail()}
                onSaveSign={onSaveSign}
                openRBSheet={openRBSheet}
                user={user}
                type={'Purchaser'}
                Signature={initials[1]}
                getDisabled={getDisabled}
                dealerName={dealerName()}
                sellerName={sellerName()}
                orderedRequiredDetail={orderRequiredDetail}
                from={'Trade'}
                preSelected={isReSubmit()}
                setDisable={setDisabled}
              />

              <GradientButton
                color={Colors?.primaryGradientUnselected}
                title={'Save PDF'}
                disabled={
                  funnelStatus(orderRequiredDetail?.data)
                    ? false
                    : checkDisabled()
                }
                onPress={loadPDF}
                style={styles.pdfButton}
                titleStyle={styles?.titleStyle}
              />
              {isReSubmit() ? null : (
                <Button
                  disabled={checkDisabled()}
                  title={'Continue'}
                  onPress={onsubmit}
                  style={styles.button}
                />
              )}
            </View>

            <DigiSign
              title={'Buyer'}
              ref={refRBSheet}
              onSaveSign={onSaveSign}
              onclose={goBack}
            />
          </AvoideKeyBoard>
        </ScrollView>
      </>
      <Modal onRequestClose={closePdf} visible={pdfVisible}>
        <ShowPDF />
      </Modal>
    </View>
  );
};

export default ListingAgreement;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  mainView: {
    width: '95%',
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },

  logo: {height: responsiveFontSize(8), width: responsiveFontSize(8)},

  ButtonsView: {
    marginHorizontal: responsiveFontSize(2),
    marginVertical: '1%',
    flexDirection: 'row',
  },
  pdf: {
    flex: 1,
    width: responsiveWidth(100),
    height: responsiveHeight(100),
  },
  buttonTitle: {
    color: 'white',
    fontFamily: Fonts.bold,
  },
  listPaddingBottom: {
    paddingBottom: responsiveHeight(4),
  },

  enableButton: {
    // backgroundColor: Colors.primaryButton,
    marginHorizontal: '1%',
    width: responsiveWidth(90),
    borderRadius: 5,
  },
  disabledButton: {
    // backgroundColor: Colors.optionsView,
    marginHorizontal: '1%',
    width: responsiveWidth(90),
    borderRadius: 5,
  },
  titleStyle: {
    textTransform: 'none',
  },
  textStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    marginVertical: responsiveHeight(2),
    marginLeft: responsiveWidth(2),
  },
  pdfButton: {
    width: responsiveWidth(85),
    borderRadius: responsiveFontSize(0.5),
    marginTop: responsiveHeight(10),
    alignSelf: 'center',
  },
  button: {
    // backgroundColor: Colors.primaryBorderColor,
    width: responsiveWidth(85),
    borderRadius: responsiveFontSize(0.5),
    borderWidth: 1,
    borderColor: Colors.primaryBorderColor,
    marginTop: responsiveHeight(1.5),
    alignSelf: 'center',
  },

  buttonRegister: {
    backgroundColor: Colors.lightOrange,
  },
});
// Example to Make PDF in React Native from HTML Text
// https://aboutreact.com/make-pdf-in-react-native-from-html-text/
// import React   , { Component } from 'react';

// import {
//   Text,
//   TouchableHighlight,
//   View,
// } from 'react-native';

// import RNHTMLtoPDF from 'react-native-html-to-pdf';

// export default class Example extends Component {
//   async createPDF() {
//     let options = {
//       html: '<h1>PDF TEST</h1>',
//       fileName: 'test',
//       directory: 'Documents',
//     };

//     let file = await RNHTMLtoPDF.convert(options)

//   }

//   render() {
//     return(
//       <View style={{backgroundColor: 'red'}}>
//         <TouchableHighlight onPress={this.createPDF}>
//           <Text>Create PDF</Text>
//         </TouchableHighlight>
//       </View>
//     )
//   }
// }

// import React   , {Component} from 'react';
// import {
//   AppRegistry,
//   Button,
//   StyleSheet,
//   NativeModules,
//   Platform,
//   Text,
//   View,
// } from 'react-native';

// import RNHTMLtoPDF from 'react-native-html-to-pdf';

// export default class RNPrintExample extends Component {
//   state = {
//     selectedPrinter: null,
//   };

//   // @NOTE iOS Only
//   selectPrinter = async () => {
//     const selectedPrinter = await RNPrint.selectPrinter({x: 100, y: 100});
//     this.setState({selectedPrinter});
//   };

//   // @NOTE iOS Only
//   silentPrint = async () => {
//     if (!this.state.selectedPrinter) {

//     }

//     const jobName = await RNPrint.print({
//       printerURL: this.state.selectedPrinter.url,
//       html: '<h1>Silent Print</h1>',
//     });
//   };

//   async printHTML() {
//     await RNPrint.print({
//       html: '<h1>Heading 1</h1><h2>Heading 2</h2><h3>Heading 3</h3>',
//     });
//   }

//   async printPDF() {
//     const results = await RNHTMLtoPDF.convert({
//       html: '<h1>Custom converted PDF Document</h1>',
//       fileName: 'test',
//       base64: true,
//     });

//     await RNPrint.print({filePath: results.filePath});
//   }

//   async printRemotePDF() {
//     await RNPrint.print({
//       filePath: 'https://graduateland.com/api/v2/users/jesper/cv',
//     });
//   }

//   customOptions = () => {
//     return (
//       <View>
//         {this.state.selectedPrinter && (
//           <View>
//             <Text>{`Selected Printer Name: ${this.state.selectedPrinter.name}`}</Text>
//             <Text>{`Selected Printer URI: ${this.state.selectedPrinter.url}`}</Text>
//           </View>
//         )}
//         <Button onPress={this.selectPrinter} title="Select Printer" />
//         <Button onPress={this.silentPrint} title="Silent Print" />
//       </View>
//     );
//   };

//   render() {
//     return (
//       <View style={styles.container}>
//         {IOS && this.customOptions()}
//         <Button onPress={this.printHTML} title="Print HTML" />
//         <Button onPress={this.printPDF} title="Print PDF" />
//         <Button onPress={this.printRemotePDF} title="Print Remote PDF" />
//       </View>
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#F5FCFF',
//   },
// });
