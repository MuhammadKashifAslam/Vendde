import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {FONT_SIZE} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import { IState } from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {cloneDeep} from '../../Utilities';
import Button from '../Button/Button';
import Loader from '../Loader/Loader';

const AddButton = ({Row, garageId}:any) => {
  const getVehicleStatistics = useSelector(
    (state: IState) => state?.pipeline?.getVehicleStatistics
  );
  const ref:any = useRef(null);
  const openRBSheet = () => {
    dispatch(PipeLineActions.getVehicleStatisticsRequest(garageId));
    ref.current.open();
  };
  const dispatch = useDispatch();
  const [items, setItems] = useState([
    {
      id: 5,
      isDollar: false,
      title: 'Views',
      isDate: false,
      value: '2,221',
    },
    {
      id: 6,
      isDollar: false,
      title: 'Favorited ',
      isDate: false,
      value: '57',
    },
    {
      id: 7,
      isDollar: false,
      title: 'Times in Funnel',
      isDate: false,
      value: '3',
    },
  ]);

  useEffect(() => {
    let statistics = cloneDeep(items);
    if (getVehicleStatistics?.data) {
      statistics[0].value = getVehicleStatistics?.data?.totalView;
      statistics[1].value = getVehicleStatistics?.data?.favorited;
      statistics[2].value = getVehicleStatistics?.data?.timesinFunnel;
    }
    setItems(statistics);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getVehicleStatistics]);

  const renderStep = (item: any) => {
    return (
      <View style={styles.container3}>
        {getVehicleStatistics?.loading ? (
          <Loader
            loading={getVehicleStatistics?.loading}
            style={styles?.loader}
          />
        ) : (
          <Row item={item} />
        )}
      </View>
    );
  };
  return (
    <>
      <RBSheet
        ref={ref}
        closeOnDragDown={true}
        closeOnPressBack={true}
        closeOnPressMask={true}
        height={responsiveHeight(40)}
        openDuration={300}
        dragFromTopOnly
        closeDuration={300}
        customStyles={{
          wrapper: styles.rbsheetwrapper,
          draggableIcon: styles.rbsheetdraggableIcon,
          container: styles.rbsheetcontainer,
        }}>
        <View style={styles.line} />
        <Text style={styles.text}>STATISTICS</Text>
        {items.map(renderStep)}
      </RBSheet>
      <Button
        title={'STATISTICS'}
        onPress={openRBSheet}
        style={[styles.delist]}
      />
    </>
  );
};

const styles = StyleSheet.create({
  delist: {
    height: responsiveHeight(7),
    width: responsiveWidth(93),
    alignSelf: 'center',
    fontFamily: Fonts.bold,
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveHeight(5),
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },
  rbsheetwrapper: {
    backgroundColor: 'transparent',
  },
  container3: {},
  rbsheetdraggableIcon: {
    backgroundColor: Colors.primaryBorderColor,
  },
  rbsheetcontainer: {
    backgroundColor: Colors.primaryBorderColor,
    padding: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  line: {
    width: responsiveWidth(30),
    height: responsiveHeight(0.5),
    borderRadius: responsiveHeight(0.5),
    backgroundColor: Colors.white,
  },
  text: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(4),
    fontSize: FONT_SIZE.large,
  },
  loader: {
    bottom: responsiveHeight(15),
  },
});

export default AddButton;
