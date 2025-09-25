import React, {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';

import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Modal, Statistics} from '../../../Components';
import {FONT_SIZE, navigation, UserRole} from '../../../Constants';
import {FunnelActions, VehicleActions} from '../../../Constants/ActionNames';
import {CheckGreen, UnCheck} from '../../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../Themes';
import {getCommaSeparatedValue} from '../../../Utilities';
import DatePickerModal from '../../PersonalDetail/PersonalDetailEdit/DatePickerModal';

export interface Props {
  item?: any;
  apiPayload?: any;
  status?: any;
  changeStep?: any;
  onSelectDate?: any;
  vehicleStatus?: any;
  roleId?: any;
  pipelineItem?: any;
  loader?: any;
}
const StepComponent: React.FC<Props> = ({
  item,
  apiPayload,
  status,
  roleId,
  onSelectDate,
  vehicleStatus,
  pipelineItem,
}) => {
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [enableValuation, setEnableValuation] = useState(false);
  const [isList, setIsList] = useState();
  const [isValidDate, setIsValidDate] = useState(false);

  const closeModal = () => {
    setModalVisible(false);
  };
  useEffect(() => {
    if (item?.length) {
      let paymentDate = new Date(item[1] && item[1].value);
      paymentDate.setDate(paymentDate.getDate() + 15);
      setEnableValuation(paymentDate < new Date() && status <= 4);
    }
  }, [item]);
  useEffect(() => {
    let isValidDate =
      new Date(pipelineItem?.listedVehicle?.listingEndDate).getTime() >=
      new Date().getTime();
    setIsValidDate(isValidDate);
    setIsList(
      isValidDate
        ? pipelineItem?.listedVehicle?.vehicleStatus === 3
          ? false
          : pipelineItem?.listedVehicle?.vehicleStatus === 4 &&
            pipelineItem?.orderFunnel?.agreement?.isAgreementCompleted &&
            true
        : (pipelineItem?.listedVehicle?.vehicleStatus === 4 ||
            pipelineItem?.listedVehicle?.vehicleStatus === 3) &&
          pipelineItem?.orderFunnel?.agreement?.isAgreementCompleted
        ? true
        : false
    );
  }, [pipelineItem?.listedVehicle?.vehicleStatus]);
  const Row = ({item}: any) => {
    const onChangeStart = () => {
      setModalVisible(true);
    };
    let Check1 = item?.value ? CheckGreen : UnCheck;
    return (
      <View style={[styles.container, styles.container2]}>
        <Modal visible={modalVisible} closeModal={closeModal}>
          <DatePickerModal
            closeModal={closeModal}
            onPressSave={onSelectDate}
            title={'Listing Start Date'}
            from={'pipeLine'}
          />
        </Modal>
        <Text style={styles.textLeft}>{item?.title}</Text>
        {item?.isCheck ? (
          <View style={styles.dateView}>
            <Check1
              height={FONT_SIZE.large}
              width={FONT_SIZE.large}
              fill={'red'}
              color={'red'}
            />
          </View>
        ) : (
          <TouchableOpacity
            disabled={status > 2}
            onPress={onChangeStart}
            style={{flexDirection: 'row'}}>
            {item?.isDollar && <Text style={styles.dollar}>{'$'}</Text>}
            <Text
              style={[
                styles.textRight,
                {
                  width: item?.isDollar
                    ? responsiveWidth(25)
                    : responsiveWidth(43),
                },
              ]}>
              {item?.value > 0
                ? getCommaSeparatedValue(item?.value)
                : item?.value}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  const renderStep = (item: any) => {
    return (
      <View style={styles.container3}>
        <Row item={item} />
      </View>
    );
  };
  const goToNext = () => {
    navigation.navigate(ROUTE.CLAIMDEAL, {
      pipelineItem: pipelineItem,
      isList: isList,
      isValidDate: isValidDate,
      isDelist: true,
      apiPayload: apiPayload,
    });
  };
  const onPressViewListing = () => {
    dispatch(VehicleActions.getMarketPlaceDetailByGarageIdSuccess([]));
    navigation.navigate(ROUTE.ListingVehicleDetails, {
      data: {
        ...pipelineItem?.garageItem,
        listingPrice:
          pipelineItem?.garageItem?.garageValuation?.consignListingPrice,
        garageName: `${pipelineItem?.garageItem?.year} ${pipelineItem?.garageItem?.makeName} ${pipelineItem?.garageItem?.modelName}`,
      },
      from: ROUTE.Garage,
    });
    return;
  };

  const reValue = () => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
    dispatch(VehicleActions.addVehicleField(pipelineItem?.garageItem, true));
    navigation.navigate(ROUTE.MuvologistValuation, {from: 'reValue'});
  };

  /////////////MAIN RENDER/////////
  return (
    <View style={styles.mainContainer}>
      {item.map(renderStep)}
      <Statistics Row={Row} garageId={pipelineItem?.garageId} />
      {!isList && (
        <Button
          title={'View Listing'}
          onPress={onPressViewListing}
          style={styles.btn}
        />
      )}
      {roleId === UserRole?.venddealler && status === 4 ? (
        <>
          <Text style={styles.textStep4}>
            Once the latest listing is aged 15 days, you can re-evaluate the
            vehicle and renew the listing with a new value.
          </Text>
          <Button
            disabled={isList ? false : true}
            onPress={reValue}
            title={'Re-Value'}
            style={[
              styles.btn,
              {
                backgroundColor: !enableValuation
                  ? Colors.optionsView
                  : Colors.primaryButton,
              },
            ]}
          />

          <Button
            disabled={vehicleStatus === 2 || status > 4}
            onPress={goToNext}
            title={
              vehicleStatus === 2 || status > 4
                ? 'VEHICLE LOCKED'
                : isList
                ? 'List Vehicle'
                : 'Delist Vehicle'
            }
            style={[
              styles.delist,
              {backgroundColor: isList ? Colors.lightOrange : Colors.favorite},
            ]}
          />
        </>
      ) : null}
    </View>
  );
};
/////////////STYLES/////////
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveFontSize(15),
    borderColor: Colors.primary,
  },
  button: {
    width: responsiveWidth(40),
    height: responsiveFontSize(5),
    margin: responsiveWidth(1),
    backgroundColor: Colors.primaryButton,
  },
  container2: {
    height: responsiveFontSize(4.5),
  },
  dateView: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(38),
  },
  textRight: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(23),
    textAlign: 'right',
  },
  textLeft: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(50),
  },
  dollar: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(18),
    textAlign: 'right',
  },
  delist: {
    height: responsiveFontSize(6.5),
    backgroundColor: Colors.darkBlack,
    width: responsiveWidth(93),
    alignSelf: 'center',
    fontFamily: Fonts.bold,
  },
  statistics: {
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveFontSize(5),
  },
  mainContainer: {
    marginVertical: responsiveFontSize(5),
    alignItems: 'center',
  },
  container3: {
    flex: 1,
  },
  textStep4: {
    width: responsiveWidth(93),
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    marginBottom: responsiveFontSize(5),
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    height: responsiveFontSize(7),
    marginBottom: responsiveFontSize(2),
  },
  delivery: {
    color: Colors.white,
    width: responsiveWidth(90),
    marginVertical: responsiveFontSize(2),
    textAlign: 'right',
  },
});

export default StepComponent;
