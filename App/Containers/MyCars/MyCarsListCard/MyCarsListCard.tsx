import React, {useContext, useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {
  CarfaxReportModal,
  MyCarsButtonsRow,
  MyCarsDetailRow,
} from '../../../Components';
import {
  allowedModulesDisabled,
  allowedModulesOnPress,
  allowedModulesTitle,
} from '../../../Constants/UserManagement';
import FavouriteGrageContext from '../../../Context/FavouriteGarageContext/FavouriteGarageContext';
import GarageContext from '../../../Context/GarageContext/GarageContext';
import {ROUTE} from '../../../Navigation/RouteNames';

export const MyCarsListCard = ({
  item,
  onPress,
  usedIn,
  unSave,
  userManagement = {},
}: any) => {
  const favouriteVehicleContext = useContext(FavouriteGrageContext);
  const GarageVehicleContext = useContext(GarageContext);
  const [buttonList, setbuttonList] = useState([]);
  const [reportModal, setReportModal] = useState(false);

  useEffect(() => {
    let list = [];
    if (usedIn === ROUTE.FAVOURITEVEHICLES) {
      list = favouriteVehicleContext?.getFavouriteButtonList(item, 'list');
    } else if (usedIn === ROUTE.MyListedVehicles) {
      list = [
        {
          title: allowedModulesTitle(
            userManagement?.isCarFaxReportEnabled,
            'CARFAX'
          ),
          onPress: allowedModulesOnPress(
            userManagement?.isCarFaxReportEnabled,
            () =>
              favouriteVehicleContext?.onPressViewCarfax(
                item?.vin,
                setReportModal
              )
          ),
          disable: allowedModulesDisabled(
            userManagement?.isCarFaxReportEnabled,
            false
          ),
          selected: false,
        },
        {
          id: 1,
          title: 'INSPECTION REPORT',
          onPress: () => favouriteVehicleContext?.checkInspectionReport(item),
          disable: false,
          selected: false,
        },
      ];
    } else if (usedIn === ROUTE.SOLDPURCHASE) {
      if (item?.garageStatusId === 5) {
        if (item?.tradeGarage) {
          list = [
            {
              id: 0,
              title: 'TRADED',
              disable: true,
              selected: true,
            },
          ];
        } else {
          list = [
            {
              id: 0,
              title: 'SOLD',
              disable: true,
              selected: true,
            },
          ];
        }
      } else if (item?.garageStatusId === 6) {
        if (item?.tradeGarage) {
          list = [
            {
              id: 0,
              title: 'TRADED',
              disable: true,
              selected: true,
            },
          ];
        } else {
          list = [
            {
              id: 0,
              title: 'PURCHASED',
              //onPress,
              disable: true,
              selected: true,
            },
          ];
        }
      }
    } else {
      list = GarageVehicleContext?.getGaragrButtonList(item, 'list');
    }
    setbuttonList(list);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item]);
  return (
    <>
      <CarfaxReportModal
        setReportModal={setReportModal}
        reportModal={reportModal}
      />
      <View style={styles.containerWrapper}>
        <MyCarsDetailRow
          item={item}
          onPress={onPress}
          usedIn={usedIn}
          unSave={unSave}
        />
        <MyCarsButtonsRow data={buttonList} newDesign={true} />
        {/* newDesign={true} */}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    marginBottom: responsiveHeight(5),
    paddingHorizontal: '2%',
  },
});
