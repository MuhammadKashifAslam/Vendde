import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {FunnelHeader, Loader, UploadDocuments} from '../../Components';
import {
  CONSIGNFUNNELLIST,
  Documents_List,
  Flow_Type,
  SELLFUNNELLIST,
} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {checkIfEmpty, getCommaSeparatedValue} from '../../Utilities';

const DocumentsUpload = ({navigation, route}: any) => {
  const from = route?.params?.from;
  const dispatch = useDispatch();
  const licenseImageFront = useSelector(
    (state: IState) => state?.user?.user?.licenseImageFront
  );
  const licenseImageBack = useSelector(
    (state: IState) => state?.user?.user?.licenseImageBack
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const garageIdDocuments = useSelector(
    (state: IState) => state?.funnel?.garageIdDocuments
  );
  const addFunnel = useSelector((state: IState) => state?.funnel?.addFunnel);
  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );

  const [isLoading, setisLoading] = useState(false);
  const [documentsList, setdocumentsList] = useState(
    cloneDeep(Documents_List(Flow_Type.funnel, vehicle_Data?.vehicleFullyPaid))
  );
  const [price, setprice] = useState('');

  useEffect(() => {
    let data = {
      garageId: vehicle_Data?.garageId,
      addedById: userId,
    };
    dispatch(FunnelActions.getDocumentByGarageIdRequest(data));
    let isSellFunnel = from === ROUTE.FunnelsBillOfSale;
    let funnelValues = isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    let lien = vehicle_Data?.lienAmount;

    let sellerEstimatedPrice = isSellFunnel
      ? vehicle_Data?.garageValuation?.sellEstimatedPrice
      : vehicle_Data?.garageValuation?.consignEstimatedPrice;
    if (lien) {
      sellerEstimatedPrice -= lien;
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
    } else {
      setprice(`${getCommaSeparatedValue(funnelValues)}`);
    }
  }, []);

  useEffect(() => {
    let docList = garageIdDocuments?.data?.result;

    if (docList) {
      const newArr = documentsList.map((item: any) => {
        const found = docList.find((docItem: any) => {
          return docItem?.attachmentType === item?.imageType;
        });

        if (found) {
          item.image = {
            uri: found?.imagePath,
          };
        }

        return item;
      });

      setdocumentsList([...newArr]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garageIdDocuments.data]);

  const onContinuePressed = () => {
    if (
      checkIfEmpty(
        licenseImageFront,
        "Please upload the front of your driver's license"
      )
    ) {
      return;
    }

    if (
      checkIfEmpty(
        licenseImageBack,
        "Please upload the back of your driver's license"
      )
    ) {
      return;
    }

    let sellFunnel = from === ROUTE.FunnelsBillOfSale;
    let payLoad = {
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
      garageId: vehicle_Data?.garageId,
      orderFunnelTypeId: sellFunnel ? 2 : 3,
      isCompleted: false,
      stepNumber: 3,
      associatedMuverId: funnelMuver?.userId,
    };

    let documentChanged = false;

    const newArr = documentsList.filter((item: any) => {
      if (item?.image?.uri.includes('file:///')) {
        documentChanged = true;
        item.garageId = vehicle_Data?.garageId;
        return true;
      } else {
        return false;
      }
    });

    if (documentChanged) {
      setisLoading(true);
      dispatch(VehicleActions.uploadDocumentsRequest(newArr, null, changeStep));
    } else {
      changeStep();
    }

    //Passing null because i dont want navigation from this call

    // dispatch(
    //   FunnelActions.addFunnelRequest(payLoad, goToScreen, {}, fromScreen)
    // );
  };

  const changeStep = () => {
    let sellFunnel = from === ROUTE.FunnelsBillOfSale;
    let payLoad = {
      orderFunnelId: vehicle_Data?.orderFunnel?.orderFunnelId,
      garageId: vehicle_Data?.garageId,
      orderFunnelTypeId: sellFunnel ? 2 : 3,
      isCompleted: false,
      stepNumber: 3,
      associatedMuverId: funnelMuver?.userId,
    };

    let goToScreen = sellFunnel
      ? ROUTE.FunnelsBillOfSale
      : ROUTE.ListingAgreement;
    let fromScreen = sellFunnel ? ROUTE.FunnelsBillOfSale : ROUTE.CONSIGNFUNNEL;

    dispatch(
      FunnelActions.addFunnelRequest(payLoad, goToScreen, {}, fromScreen)
    );

    setisLoading(false);
  };

  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={garageIdDocuments?.loading || addFunnel?.loading || isLoading}
      />

      <FunnelHeader
        goBack={navigation.goBack}
        navigation={navigation}
        headerTitle={
          from === ROUTE.FunnelsBillOfSale ? 'Sell' : 'Add to market'
        }
        price={price}
        firstItem={vehicle_Data}
        step={'Upload Documents'}
        stepList={
          from === ROUTE.FunnelsBillOfSale ? SELLFUNNELLIST : CONSIGNFUNNELLIST
        }
        from={from}
      />

      <UploadDocuments
        style={styles.documents}
        documentsList={documentsList}
        setdocumentsList={setdocumentsList}
        onContinue={onContinuePressed}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  documents: {
    paddingTop: responsiveHeight(5),
    paddingBottom: responsiveHeight(5),
  },
});

export default DocumentsUpload;
