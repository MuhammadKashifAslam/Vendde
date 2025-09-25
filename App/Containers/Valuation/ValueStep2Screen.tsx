import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Header, SettingOptionCard} from '../../Components';
import VenddeSurface from '../../Components/VenddeSurface/VenddeSurface';
import {Flow_Type} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {Review_list} from '../../Constants/MetaData';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export const ValueStep2Screen = ({navigation}: any) => {
  const dispatch = useDispatch();

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const addVehicleFrom = useSelector(
    (state: IState) => state.vehicle.addVehicleFrom
  );

  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );

  const goToNextScreen = async (item: any) => {
    if (item?.id === 1) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.ReviewValuationStep1Specs,
        params: {
          flowType:
            addVehicleFrom?.data === ROUTE?.TRADEPURCHASE
              ? ROUTE?.TRADEPURCHASE
              : Flow_Type.valutaion,
        },
      });

      // dispatch(
      //   VehicleActions.isReviewVehicle(
      //     addVehicleFrom?.data === ROUTE?.TRADEPURCHASE ? true : false
      //   )
      // );

      // if (addVehicleFrom?.data !== ROUTE.TRADEPURCHASE) {
      //   dispatch(VehicleActions.addVehicleFromRequest(ROUTE.ValueStep2Screen));
      // }

      //TODO: no need for above code now

      return;
    }

    let data = {
      vin: vehicle_Data?.vin?.toUpperCase(),
      color: vehicle_Data?.exteriorColor,
      cylinders: vehicle_Data?.cylinders,
      displacement: vehicle_Data?.displacement,
      make: vehicle_Data?.makeName,
      milage: vehicle_Data?.milage,
      milageUnit: vehicle_Data?.milageUnit,
      model: vehicle_Data?.modelName,
      year: vehicle_Data?.year,
      garageId: vehicle_Data?.garageId,
      isMember: true,
    };

    dispatch(
      VehicleActions.getValuationRequest(
        data,
        funnelMuver?.userId,
        null,
        vehicle_Data
      )
    );
    if (item?.id === 2) {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: ROUTE.GetValuationsValue,
      });
    }
  };

  const keyExtractor = (index: any) => index.toString();
  const renderItemForSkipAndEdit = ({item, index}: any) => {
    return (
      <VenddeSurface
        style={styles?.gradeintContainer}
        firstColor={'#3D3B41'}
        lastColor={'#292929'}>
        <SettingOptionCard
          index={index}
          item={item}
          containerStyle={styles.containerStyle}
          seperatorWidth={styles.SeparatorStyle}
          titleStyle={styles.titleStyle}
          detailStyle={styles.detailStyle}
          onPress={goToNextScreen}
        />
      </VenddeSurface>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        onBackPress={navigation.goBack}
        style={styles.viewOfHeaderStyle}
      />
      <FlatList
        contentContainerStyle={styles.flatList}
        showsVerticalScrollIndicator={false}
        data={Review_list}
        keyExtractor={keyExtractor}
        renderItem={renderItemForSkipAndEdit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  SeparatorStyle: {
    width: '20%',
    height: '3%',
    ...BORDERRADIUS,
  },
  detailStyle: {
    lineHeight: responsiveHeight(2.3),
    paddingVertical: responsiveHeight(0.5),
    color: Colors.lightText,
    width: '90%',
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.regular,
  },
  titleStyle: {
    fontSize: responsiveFontSize(2.2),
    color: Colors.white,
    textTransform: 'uppercase',
  },

  viewOfHeaderStyle: {
    backgroundColor: Colors.primary,
  },
  containerStyle: {
    backgroundColor: Colors?.transparent,
    height: responsiveHeight(25),
  },
  flatList: {
    paddingTop: '10%',
  },
  gradeintContainer: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    paddingVertical: '6%',
    margin: '1%',
    ...BORDERRADIUS,
    backgroundColor: Colors.optionsView,
    borderColor: Colors.greyText,
    width: '92%',
  },
});
