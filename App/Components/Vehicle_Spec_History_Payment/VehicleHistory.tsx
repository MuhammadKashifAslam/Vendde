import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {VehicleActions} from '../../Constants/ActionNames';
import ReviewsLoader from '../Loader/ReviewLoader';
import HistoryMaintain from '../MaintainHistory/MaintainHistory';

export interface Props {
  item: any;
}

const VehicleHistory: React.FC<Props> = ({item}) => {
  const dispatch = useDispatch();
  const vehicleHistory = useSelector(
    (state: IState) => state.vehicle.vehicleHistory
  );
  const addGaragePayment = useSelector(
    (state: IState) => state.vehicle.addGaragePayment
  );
  const getGarageDisclousure = useSelector(
    (state: IState) => state.vehicle.getGarageDisclousure
  );
  const [history, sethistory] = useState({});
  useEffect(() => {
    dispatch(VehicleActions.vehicleHistoryRequest(item?.garageId));
  }, [item]);

  useEffect(() => {
    if (vehicleHistory?.data) {
      sethistory([
        ...vehicleHistory?.data?.onVinHistory,
        ...vehicleHistory?.data?.offVinHistory,
      ]);
    }
  }, [vehicleHistory?.data]);
  const getChecked = () => {
    return (
      vehicleHistory.loading ||
      getGarageDisclousure.loading ||
      addGaragePayment.loading
    );
  };
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item, index}) => {
    return <HistoryMaintain item={item} />;
  };

  return (
    <View>
      {getChecked() ? (
        <ReviewsLoader
          Length={3}
          type={'History'}
          containerStyle={styles.containerStyle}
        />
      ) : history ? (
        <FlatList
          nestedScrollEnabled
          showsVerticalScrollIndicator={true}
          data={history || []}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
      ) : null}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: Colors?.primary,
  },
  containerStyle: {
    marginTop: responsiveHeight(0.5),
    margin: responsiveWidth(2),
    // backgroundColor: Colors?.optionsView,
    flex: 1,
    width: '100%',
  },
});

export default VehicleHistory;
