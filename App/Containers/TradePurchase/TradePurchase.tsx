import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {FunnelHeader, Loader} from '../../Components';
import UploadDocuments from '../../Components/UploadDocuments/UploadDocuments';
import {
  Documents_List,
  Flow_Type,
  FunnelTypes,
  TRADEFUNNELLIST,
} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import DeliveryPreference from '../../Containers/DeliveryPreference/DilveryPreference';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Images} from '../../Themes';
import PickYourPaymentProtectionStep from './PickYourPayment&ProtectionStep';
import TradePurchaseAggremment from './PurchaseAgreement/PurchaseAgreement';
import Shop from './ShopandTradeIn/ShopandTradeIn';

const TradePurchase = ({navigation, route}: any) => {
  const tradeInPrice = route?.params?.price;
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );
  const tradeStep = useSelector((state: IState) => state?.funnel?.tradeStep);
  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );
  const garageIdDocuments = useSelector(
    (state: IState) => state?.funnel?.garageIdDocuments
  );
  const saveOrderFunnel = useSelector(
    (state: IState) => state?.funnel?.saveOrderFunnel
  );
  const cancelOrderFunnel = useSelector(
    (state: IState) => state?.funnel?.cancelOrderFunnel
  );
  const garageItem = useSelector((state: IState) => state?.funnel?.garageItem);
  const signAgreement = useSelector(
    (state: IState) => state?.funnel?.signAgreement
  );

  const documentsUpload = useSelector(
    (state: IState) => state?.vehicle?.documentsUpload
  );

  const dispatch = useDispatch();

  const from = route?.params?.from;

  const [price, setprice]: any = useState(null);
  const [vehicle_with_trade, setvehicle_with_trade]: any = useState(
    vehicleForTrade?.data && vehicleForTrade?.data
  );
  const [vehicle_with_trade_Loading, setvehicle_with_trade_Loading]: any =
    useState(vehicleForTrade?.loading);
  const [selectedVehicle, setSelectedVehicle]: any = useState(
    myVehicleForTrade?.data
  );
  const [selectedVehicleLoading, setselectedVehicleLoading]: any = useState(
    myVehicleForTrade?.loading
  );
  const [step, setstep]: any = useState(tradeStep?.step);

  const [documentsList, setdocumentsList]: any = useState([]);

  const [filteredDocumentsList, setfilteredDocumentsList]: any = useState([
    {
      id: 3,
      placeHolder: Images.document4,
      title: 'Proof of insurance',
      sliderText: 'Capture proof of insurance',
      heading: 'Capture Proof of Insurance',
      imageType: 3,
      image: null,
      hide: false,
      garageId: 0,
    },
  ]);

  useEffect(() => {
    setstep(tradeStep?.step);
  }, [tradeStep]);

  const onGoBack = () => {
    dispatch(VehicleActions.addVehicleFromRequest(''));
  };

  useEffect(() => {
    const unsubscribe: any = navigation.addListener('beforeRemove', () => {
      onGoBack();
    });

    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    setSelectedVehicle(myVehicleForTrade?.data);
    if (myVehicleForTrade?.data?.garageId) {
      if (garageIdDocuments.loading === false) {
        if (garageIdDocuments?.data?.result.length) {
          let list = cloneDeep(
            Documents_List(
              Flow_Type.funnel,
              myVehicleForTrade?.data?.vehicleFullyPaid
            )
          );
          let documentListClone = list;
          const newArr = documentListClone.map((item: any) => {
            const newArr1 = garageIdDocuments?.data.result.map(
              (newArrindex: any) => {
                if (item.imageType === 1) {
                  return item;
                } else {
                  if (
                    item.imageType ===
                    garageIdDocuments?.data?.result[newArrindex]?.attachmentType
                  ) {
                    let image = {
                      uri: garageIdDocuments?.data.result[newArrindex]
                        .imagePath,
                    };
                    item.image = image;
                    item.garageId = myVehicleForTrade
                      ? myVehicleForTrade?.data.garageId
                      : 0;
                  } else {
                    item.garageId = myVehicleForTrade
                      ? myVehicleForTrade?.data.garageId
                      : 0;
                  }
                }
              }
            );

            return item;
          });

          setdocumentsList([...newArr]);
        } else {
          let list = cloneDeep(
            Documents_List(
              Flow_Type.funnel,
              myVehicleForTrade?.data?.vehicleFullyPaid
            )
          );

          let documentListClone = list;
          // let documentListClone = documentsList;

          const newArr = documentListClone.map((item: any) => {
            let image = null;
            item.image = image;
            item.garageId = myVehicleForTrade
              ? myVehicleForTrade?.data?.garageId
              : 0;
            return item;
          });
          setdocumentsList([...newArr]);
        }
      }
    } else {
      if (garageIdDocuments.loading === false) {
        if (garageIdDocuments?.data?.result.length) {
          let documentListClone = filteredDocumentsList;
          const newArr = documentListClone.map((item: any) => {
            const newArr1 = garageIdDocuments.data.result.map(
              (newArritem: any, newArrindex: any) => {
                if (item.imageType === 1) {
                  return item;
                } else {
                  if (
                    item.id ===
                    garageIdDocuments?.data?.result[newArrindex]?.attachmentType
                  ) {
                    let image = null;
                    // {
                    //   uri: garageIdDocuments.data.result[newArrindex].imagePath,
                    // };
                    item.image = image;
                    item.garageId = vehicleForTrade?.data?.garageId
                      ? vehicleForTrade?.data?.garageId
                      : 0;
                  } else {
                    item.garageId = vehicleForTrade?.data?.garageId
                      ? vehicleForTrade?.data?.garageId
                      : 0;
                  }
                }
              }
            );
            return item;
          });
          setfilteredDocumentsList([...newArr]);
        } else {
          let documentListClone = filteredDocumentsList;
          const newArr = documentListClone.map((item: any) => {
            let image = null;
            item.image = image;
            item.garageId = vehicleForTrade?.data?.garageId
              ? vehicleForTrade?.data.garageId
              : 0;
            return item;
          });
          setfilteredDocumentsList([...newArr]);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myVehicleForTrade, garageIdDocuments, vehicleForTrade]);

  useEffect(() => {
    setvehicle_with_trade(vehicleForTrade?.data && vehicleForTrade?.data);
    setprice(
      vehicleForTrade?.data?.listingPrice
        ? vehicleForTrade?.data?.listingPrice
        : vehicleForTrade?.data?.approvedPrice
    );
  }, [vehicleForTrade]);

  const goBack = () => {
    if (from === ROUTE.ValuationStep2Confirmation) {
      navigation.navigate(ROUTE.MYCARS);
    } else {
      navigation.goBack();
    }
  };

  const onContinue = () => {
    let dataForSaveOrderFunnel = {
      orderFunnelId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? vehicleForTrade?.data?.orderFunnel?.orderFunnelId
            ? vehicleForTrade?.data.orderFunnel.orderFunnelId
            : 5
          : myVehicleForTrade?.data?.orderFunnel?.orderFunnelId
          ? myVehicleForTrade.data.orderFunnel.orderFunnelId
          : 4,
      garageId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? vehicleForTrade?.data?.garageId && vehicleForTrade?.data.garageId
          : myVehicleForTrade?.data?.garageId &&
            myVehicleForTrade.data.garageId,

      tradeInGarageId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? myVehicleForTrade?.data?.garageId && myVehicleForTrade.data.garageId
          : vehicleForTrade?.data?.garageId && vehicleForTrade?.data.garageId,

      ListingMuverId: vehicleForTrade?.data?.listedBy
        ? vehicleForTrade?.data?.listedBy
        : vehicleForTrade?.data?.approvedById,
      orderFunnelTypeId: myVehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId
        ? myVehicleForTrade.data.orderFunnel.orderFunnelTypeId
        : vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId,
      stepNumber: 5,
      IsCompleted: false,
    };

    let getGarageData = {
      garageId:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? !vehicleForTrade?.data?.tradeInGarageId
            ? vehicleForTrade?.data.garageId
            : vehicleForTrade?.data.tradeInGarageId
          : myVehicleForTrade?.data?.garageId &&
            myVehicleForTrade.data.garageId,
      Status:
        vehicleForTrade?.data?.orderFunnel?.orderFunnelTypeId ===
        FunnelTypes.Purchase
          ? !vehicleForTrade?.data.tradeInGarageId
            ? 'vehicleForTrade'
            : 'myVehicleForTrade'
          : 'myVehicleForTrade',
    };

    vehicleForTrade?.data?.orderFunnel?.tradeInGarageId
      ? dispatch(
          VehicleActions.uploadDocumentsRequest(
            myVehicleForTrade?.data?.garageId
              ? documentsList
              : filteredDocumentsList
          )
        )
      : dispatch(
          VehicleActions.uploadDocumentsRequest(
            myVehicleForTrade?.data?.garageId
              ? documentsList
              : filteredDocumentsList
          )
        );

    dispatch(
      FunnelActions.saveOrderFunnelRequest({
        dataForSaveOrderFunnel,
        getGarageData,
      })
    );
  };

  return (
    <View style={styles.container}>
      <FunnelHeader
        isTrade
        goBack={goBack}
        price={tradeInPrice || price}
        navigation={navigation}
        from={from}
        headerTitle={'Purchase order'}
        firstItem={selectedVehicle}
        secondItem={vehicle_with_trade}
        firstItemLoader={selectedVehicleLoading}
        secondItemLoader={vehicle_with_trade_Loading}
        step={step}
        stepList={TRADEFUNNELLIST}
        type
      />

      {garageItem.loading ||
      saveOrderFunnel?.loading ||
      vehicleForTrade?.loading ||
      cancelOrderFunnel?.loading ||
      myVehicleForTrade?.loading ? (
        <Loader loading={true} />
      ) : step === 'shop' || step === 'trade-In' ? (
        <Shop
          vehicle_with_trade={vehicle_with_trade}
          selectedVehicle={selectedVehicle}
          navigation={navigation}
          onpress={(item: any) => {
            if (step === 'shop') {
              setvehicle_with_trade(item);
            } else {
              setSelectedVehicle(item);
            }
          }}
        />
      ) : step === 'Pick your payment & protection' ? (
        <PickYourPaymentProtectionStep
          myVehicleForTrade={myVehicleForTrade}
          vehicleForTrade={vehicleForTrade}
          vehicle_with_trade={vehicle_with_trade}
          navigation={navigation}
        />
      ) : step === 'Upload Documents' ? (
        garageIdDocuments?.loading ||
        documentsUpload?.loading ||
        myVehicleForTrade?.loading ||
        vehicleForTrade?.loading ? (
          <Loader loading={true} />
        ) : (
          <UploadDocuments
            documentsList={
              myVehicleForTrade?.data?.garageId
                ? documentsList
                : filteredDocumentsList
            }
            // disabled
            setdocumentsList={
              myVehicleForTrade?.data?.garageId
                ? setdocumentsList
                : setfilteredDocumentsList
            }
            onContinue={onContinue}
          />
        )
      ) : step === 'Delivery preference' ? (
        garageIdDocuments?.loading ||
        documentsUpload?.loading ||
        myVehicleForTrade?.loading ? (
          <Loader loading={true} />
        ) : (
          <DeliveryPreference navigation={navigation} From={'TradePurchase'} />
        )
      ) : step === 'Bill of Sale' ? (
        myVehicleForTrade?.loading ||
        vehicleForTrade?.loading ||
        signAgreement?.loading ? (
          <Loader loading={true} />
        ) : (
          <TradePurchaseAggremment />
        )
      ) : null}
    </View>
  );
};

export default TradePurchase;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  vehicleListContainer: {marginBottom: '0%'},
});
