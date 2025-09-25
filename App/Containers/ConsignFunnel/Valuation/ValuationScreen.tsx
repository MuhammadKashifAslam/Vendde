import React, {useEffect, useRef, useState} from 'react';
import {StatusBar, StyleSheet, View} from 'react-native';

import {useDispatch, useSelector} from 'react-redux';
import {IOS} from '../../../Constants';
import {
  FunnelActions,
  UserActions,
  VehicleActions,
} from '../../../Constants/ActionNames';
import MuverDetail from '../../../Containers/MuverDetails/MuverDetails';
import ConnectedMuver from '../../../Containers/MyProfile/Info/Connectedmuver';
import SearchMuver from '../../../Containers/MyProfile/Info/SearchMuver';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';

const ValuationScreen = ({navigation, route}: any) => {
  const user = useSelector((state: IState) => state?.user?.user);
  const dispatch = useDispatch();
  const fromScreen = route?.params?.from;
  const [modalVisible, setmodalVisible] = useState(true);
  const [searchMuverVisible, setsearchMuverVisible] = useState(true);
  const [muverDetailsVisible, setmuverDetailsVisible] = useState(false);

  const garageVehiclesList = useSelector(
    (state: IState) => state?.category?.garageVehiclesList
  );

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const selectedMuverDetails = useRef({});

  const [selectedMuverModalVisible, setselectedMuverModalVisible] =
    useState(false);
  const [updatedList, setUpdatedList] = useState([]);

  const [muverDetails, setmuverDetails] = useState(null);

  const goToNextScreen = (detail: any) => {
    selectedMuverDetails.current = detail;
    dispatch(FunnelActions.setFunnelMuver(detail));
    if (
      fromScreen === ROUTE.CONSIGNFUNNEL ||
      fromScreen === ROUTE.ValuationStep2Confirmation
    ) {
      let data = {
        vin: vehicle_Data?.vin?.toUpperCase(),
        color: vehicle_Data?.exteriorColor,
        cylinders: vehicle_Data?.cylinders,
        displacement: vehicle_Data?.displacement,
        makeName: vehicle_Data?.makeName,
        milage: vehicle_Data?.milage,
        milageUnit: vehicle_Data?.milageUnit,
        modelName: vehicle_Data?.modelName,
        year: vehicle_Data?.year,
        garageId: vehicle_Data?.garageId,
        isMember: true,
        type: 'valuationIGotThis',
        id:
          vehicle_Data?.garageValuation?.id || updatedList?.garageValuation?.id,
      };
      dispatch(
        VehicleActions.getValuationRequest(
          data,
          selectedMuverDetails?.current?.userId,
          null,
          vehicle_Data
        )
      );
    }
    (fromScreen !== ROUTE.CONSIGNFUNNEL ||
      fromScreen !== ROUTE.ValuationStep2Confirmation) &&
      navigation.goBack();

    let goToScreen =
      fromScreen === ROUTE.FunnelsBillOfSale
        ? ROUTE.DOCUMENTSUPLOAD
        : ROUTE.DELIVERYPREFERENCE;
    let from =
      fromScreen === ROUTE.FunnelsBillOfSale
        ? ROUTE.FunnelsBillOfSale
        : ROUTE.CONSIGNFUNNEL;
    navigation.navigate(ROUTE.FunnelsStack, {
      screen: goToScreen,
      params: {from: from},
    });
  };

  useEffect(() => {
    //Why added it like this? TODO: refactor it it was creating exception crash that is why i added it
    if (fromScreen !== 'Chat') {
      garageVehiclesList?.data.filter((item) => {
        if (item?.garageId === vehicle_Data?.garageId) {
          setUpdatedList(item);
        }
        return;
      });
    }
  }, [garageVehiclesList]);

  const closeModal = () => {
    setmodalVisible(false);

    setsearchMuverVisible(false);
    setmuverDetailsVisible(false);
    setselectedMuverModalVisible(false);
  };
  const onTapMuver = (muverDetails: any) => {
    if (muverDetails?.userId === user?.connectedMuver?.userId) {
      setmuverDetails(muverDetails);

      setsearchMuverVisible(false);
      setmuverDetailsVisible(false);
      setselectedMuverModalVisible(true);
    } else {
      setmuverDetails(muverDetails);
      setmuverDetailsVisible(true);
      setsearchMuverVisible(false);
    }
  };

  const onBackFromMuverDetails = () => {
    setmuverDetailsVisible(false);
    setsearchMuverVisible(true);
  };
  const onBackFromConnectDetails = () => {
    if (muverDetails?.userId === user?.connectedMuver?.userId) {
      setselectedMuverModalVisible(false);
      setsearchMuverVisible(true);
    } else {
      setmuverDetailsVisible(true);
      setselectedMuverModalVisible(false);
    }
  };

  const onConnectWithMuver = (muverData: any) => {
    setmuverDetails(muverData);
    if (!user?.connectedMuver) {
      dispatch(UserActions.connectMuverRequest(muverData));
      let newData = {
        IGT: false,
      };
      dispatch(FunnelActions.setIGotThisRedux(newData));
    }
    let newData = {
      IGT: false,
    };
    dispatch(FunnelActions.setIGotThisRedux(newData));

    setsearchMuverVisible(false);
    setmuverDetailsVisible(false);
    if (fromScreen === 'Chat') {
      navigation.goBack();
    } else {
      setselectedMuverModalVisible(true);
    }
  };

  return (
    <View style={styles.container}>
      {searchMuverVisible ? (
        <SearchMuver
          data={vehicle_Data}
          onSelectMuver={onTapMuver}
          closeModal={closeModal}
          GoToBack={navigation.goBack}
          from={fromScreen}
        />
      ) : null}

      {muverDetailsVisible ? (
        <MuverDetail
          isIGotThis
          closeModal={onBackFromMuverDetails}
          isModal
          muverDetails={muverDetails}
          onConnectWithMuver={onConnectWithMuver}
        />
      ) : null}

      {selectedMuverModalVisible ? (
        <ConnectedMuver
          closeModal={onBackFromConnectDetails}
          muverDetails={muverDetails}
          Title={
            fromScreen === ROUTE.FunnelsBillOfSale
              ? 'PROCEED TO SELL'
              : 'PROCEED TO CONSIGN'
          }
          gotoNext={goToNextScreen}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
    ...(!IOS ? {paddingTop: StatusBar.currentHeight} : null),
  },
});

export default ValuationScreen;
