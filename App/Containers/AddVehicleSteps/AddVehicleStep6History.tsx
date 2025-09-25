import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput as ReactNativeTextInput,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCreationProgressValue,
  getHeaderUser,
  getIsCompletedValue,
  onCrossPressed,
  onNextPressedVehicleModal,
} from '.';
import {
  AvoideKeyBoard,
  CarFaxComponent,
  Header,
  HistoryDetail,
  Loader,
  MiddleText,
  MultiLineTextInput,
  NavigationButton,
  PaginationSlider,
  TextInput,
  ToolTipComponent,
} from '../../Components';
import {
  Flow_Type,
  FONT_SIZE,
  navigation as NavigationRef,
  Standards,
  STEPS,
  Toast_Types,
} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {useAddPreviousScreenInStack} from '../../CustomHooks';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, PICKERBORDERRADIUS} from '../../Themes/Helpers';
import {
  carFaxReportTooltip,
  catchError,
  checkIfEmpty,
  onNumberChange,
} from '../../Utilities';

const AddVehicleStep6History = ({navigation, route}: any) => {
  const dispatch = useDispatch();
  const addLastScreen = useAddPreviousScreenInStack();

  const scrollRef: any = useRef<ScrollView>(null);
  const flowType: any = route?.params?.flowType;

  const [vehicleStory, setvehicleStory]: any = useState('');
  const [mileage, setMileage]: any = useState('');

  const user = useSelector((state: IState) => state?.user?.user);
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const addVehicleStepLoading6 = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.loading6
  );
  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );
  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const [rustProtected, setrustProtected]: any = useState(true);
  const [extendedWarranty, setextendedWarranty]: any = useState(true);
  const [isAccessoriesAvailable, setisAccessoriesAvailable]: any =
    useState(true);

  const [isVehicleDriven, setisVehicleDriven]: any = useState(false);

  const [damageAmount, setdamageAmount]: any = useState('');
  const [vehcileStory, setVehicleStory] = useState('');

  const [milagePerDay, setmilagePerDay]: any = useState('');
  const isDataChanged: any = useRef(false);
  const [isVisible, setIsVisible] = useState(false);
  const selectedData: any = useRef({
    vehicleStory: '',
    isAttachCarFaxReport: false,
    milage: vehicle_Data?.milage,
    extendedWarrantyListText: '',
    accessoriesDetails: vehicle_Data?.accessoriesDetails,
    estimatedPrice:
      vehicle_Data?.estimatedPrice === null ? 0 : vehicle_Data?.estimatedPrice,
  });
  const headerUser = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;
  const mileageUpdate = (text: any) => {
    // setMileage(text);
    onNumberChange(text, setMileage, Standards.milage);
    let data = {
      milage: mileage,
    };

    onChangeData(data);
  };

  const handleStoryChange = (text: any) => {
    setvehicleStory(text);
    let data = {
      vehicleStory: text,
    };
    onChangeData(data);
  };

  const goToNextScreen = () => {
    if (('' + mileage).replace(/^\s+|\s+$/g, '') === '0') {
      catchError("Mileage can't be zero. Please input mileage!");
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (checkIfEmpty(mileage, 'Please Milage should be greater then 0')) {
      scrollRef.current.scrollTo({y: responsiveHeight(90), animated: true});
      return;
    }

    // if (
    //   checkIfEmpty(
    //     selectedData.current.vehicleStory,
    //     'Please add a vehicle story'
    //   )
    // ) {
    //   scrollRef.current.scrollTo({y: responsiveHeight(90), animated: true});
    //   return;
    // }

    if (isVehicleDriven) {
      if (checkIfEmpty(milagePerDay, 'Please add how many Km Per Day')) {
        scrollRef.current.scrollTo({y: responsiveHeight(90), animated: true});
        return;
      }
      let milagePerday = milagePerDay?.replace(/,/g, '');
      let milageConvertToInt = parseInt(milagePerday);
      if (milageConvertToInt > 250) {
        catchError(
          'Daily KM usage must be lower then 250km per day for us to accurately value this vehicle',
          Toast_Types.error
        );
        return;
      }
    }

    let data = {
      ...vehicle_Data,
      ...selectedData.current,
      kmsperday: milagePerDay?.replace(/,/g, ''),
      isRushProtected: rustProtected,
      milage: mileage?.replace(/,/g, ''),
      isExtendedWarrenty: extendedWarranty,
      isAfterMarketAccessories: isAccessoriesAvailable,
      estimatedDamageAmount: damageAmount?.replace(/,/g, ''),
      isItBeingDriven: isVehicleDriven,
      isCompleted: getIsCompletedValue(flowType, vehicle_Data, 0),
      creationProgress: getCreationProgressValue(
        vehicle_Data?.creationProgress,
        7,
        flowType
      ),
    };

    onNextPressedVehicleModal(
      flowType,
      isDataChanged.current,
      data,
      postStepData,
      goNext,
      dispatch,
      user,
      true //don't remove null values
    );
  };

  const goNext = () => {
    navigation.navigate(ROUTE.VehicleModal, {
      screen: getNextScreenName(),
      params: {flowType: flowType},
    });
  };

  const postStepData = (data: any) => {
    dispatch(
      VehicleActions.addVehicleStepRequest(
        data,
        getNextScreenName(),
        flowType,
        STEPS.six
      )
    );

    // dispatch(
    //   VehicleActions.addGarageItemRequest(
    //     {...vehicle_Data, ...data},
    //     ROUTE.AddVehicleStep7Documents,
    //     flowType,
    //   ),
    // );
  };

  const getNextScreenName = () => {
    return flowType === Flow_Type.valutaion
      ? ROUTE.ReviewValuationStep7Documents
      : ROUTE.AddVehicleStep7Documents;
  };

  const onChangeData = (data: any, isFirstTime = false) => {
    if (!isFirstTime) {
      isDataChanged.current = true;
    }

    selectedData.current = {...selectedData.current, ...data};
  };

  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep5DamageDeclaration, flowType);

    if ([null, true, undefined].includes(vehicle_Data?.isRushProtected)) {
      setrustProtected(true);
    } else {
      setrustProtected(false);
    }
    if ([null, true, undefined].includes(vehicle_Data?.isExtendedWarrenty)) {
      setextendedWarranty(true);
    } else {
      setextendedWarranty(false);
    }
    if (
      [null, true, undefined].includes(vehicle_Data?.isAfterMarketAccessories)
    ) {
      setisAccessoriesAvailable(true);
    } else {
      setisAccessoriesAvailable(false);
    }
    let data = {
      isRushProtected: vehicle_Data?.isRushProtected,
      isExtendedWarrenty: vehicle_Data?.isExtendedWarrenty,
      isAfterMarketAccessories: vehicle_Data?.isAfterMarketAccessories,
      vehicleStory: vehicle_Data?.vehicleStory
        ? vehicle_Data?.vehicleStory
        : '',
      estimatedPrice: vehicle_Data?.estimatedPrice,
      milage: vehicle_Data?.milage,
      isAttachCarFaxReport: vehicle_Data?.isAttachCarFaxReport,
    };
    setVehicleStory(vehicle_Data?.vehicleStory);
    onChangeData(data, true);
    onNumberChange(vehicle_Data?.milage + '', setMileage, Standards.milage);
    setisVehicleDriven(vehicle_Data?.isItBeingDriven ? true : false);
    onNumberChange(
      vehicle_Data?.kmsperday + '',
      setmilagePerDay,
      Standards.milage
    );

    onNumberChange(
      vehicle_Data?.estimatedDamageAmount + '',
      setdamageAmount,
      Standards.price
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      isDataChanged.current = false;
    });

    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onGoBack = useCallback(() => {
    onCrossPressed(
      flowType,
      navigation,
      addVehicleFrom.data,
      dispatch,
      isReviewVehicle?.data
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onVehicleStoryTextChange = (text: any) => {
    setVehicleStory(text);
    let data = {
      vehicleStory: text,
    };
    onChangeData(data);
    if (text) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const handleAccessoriesChange = (text: any) => {
    let data = {
      accessoriesDetails: text,
    };
    onChangeData(data);
  };

  const onDamageAmountChange = (text: any) => {
    onNumberChange(text, setdamageAmount, Standards.price);
    isDataChanged.current = true;
  };

  const onMilagePerDayChange = (text: any) => {
    onNumberChange(text, setmilagePerDay, Standards.perDayMilage);
    isDataChanged.current = true;
  };

  const onRestProtectedChanged = (value: any) => {
    setrustProtected(value);
    isDataChanged.current = true;
  };
  const onExtendedWarrantyChanged = (value: any) => {
    setextendedWarranty(value);
    isDataChanged.current = true;
  };
  const onAfterMarketAccessoriesChanged = (value: any) => {
    setisAccessoriesAvailable(value);
    isDataChanged.current = true;
  };

  const attachCarfaxReportToValuation = (value: boolean) => {
    let data = {
      isAttachCarFaxReport: value,
    };
    onChangeData(data);
  };

  return (
    <View style={styles.container}>
      <Header
        onBackPress={onGoBack}
        title={'Vehicle History'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        text={headerUser.text}
      />

      <Loader fullScreen loading={addVehicleStepLoading6} />

      <AvoideKeyBoard>
        <ScrollView ref={scrollRef}>
          <View style={styles.viewOfHistoryData}>
            <MiddleText
              style={styles?.mainText}
              isBold
              left
              text="Does the vehicle come with…"
              size={responsiveFontSize(0.27)}
            />

            <View style={styles?.dataContainer}>
              <HistoryDetail
                title={'Rust protection?'}
                infoText={
                  'Did you know that vehicles with rust protection add on average $600 to their valuation.'
                }
                isChecked={rustProtected}
                setisChecked={onRestProtectedChanged}
              />

              <HistoryDetail
                isChecked={extendedWarranty}
                setisChecked={onExtendedWarrantyChanged}
                infoText={
                  'Did you know that vehicles with extended warranty add on average $850 to their valuation.'
                }
                title={'Extended warranty?'}
              />

              <HistoryDetail
                style={styles.accessoriesCheckBox}
                isChecked={isAccessoriesAvailable}
                setisChecked={onAfterMarketAccessoriesChanged}
                title={'Aftermarket accessories?'}
              />
              {isAccessoriesAvailable && (
                <MultiLineTextInput
                  containerStyle={styles.accessoriesContainer}
                  textInputStyle={styles.multiLineTextInput}
                  value={selectedData.current.accessoriesDetails}
                  showLength={false}
                  placeHolderText={
                    'Please list any aftermarket accessories here.'
                  }
                  placeholderTextColor={Colors?.placeholderColor}
                  onChangeText={handleAccessoriesChange}
                />
              )}
            </View>
            <View style={styles?.damageHistoryStyle}>
              <MiddleText
                style={styles?.MiddleTextStyle}
                left
                isBold
                text="Damage History"
                size={responsiveFontSize(0.26)}
              />
              <View style={styles?.infoIconStyle}>
                <ToolTipComponent
                  infoStyle={styles?.infoIconStyle}
                  list={carFaxReportTooltip}
                  // description={}
                />
              </View>
            </View>

            <View style={styles?.dataContainer}>
              <CarFaxComponent
                attachCarfaxReportToValuation={attachCarfaxReportToValuation}
                type={'report'}
                vehicle={vehicle_Data}
                vin={vehicle_Data.vin}
              />
              <TextInput
                isCarFaxCapital={true}
                value={damageAmount}
                type={'PriceInput'}
                onChangeText={onDamageAmountChange}
                containerStyle={styles.textInputContainer}
                title={'Estimated CarFax damage amount'}
                titleStyle={styles?.titleStyleCarfax}
                keyboardType={'number-pad'}
                placeholder={'ex. $4,500'}
                placeholderTextColor={Colors.placeholderColor}
                style={styles.textInputView}
              />
            </View>
            <MiddleText
              style={styles?.MiddleTextStyle}
              left
              isBold
              text="Latest Mileage"
              size={responsiveFontSize(0.26)}
            />
            <View style={styles?.dataContainer}>
              <TextInput
                containerStyle={styles.textInputContainer}
                titleStyle={styles?.titleStyleCarfax}
                title={'Mileage (update if applicable)'}
                placeholder={'ex.18,443 kms'}
                keyboardType={'number-pad'}
                value={mileage + ''}
                onChangeText={mileageUpdate}
                placeholderTextColor={Colors.placeholderColor}
                style={styles.textInputView}
              />

              <HistoryDetail
                titleStyle={styles?.titleStyleCarfax}
                title={'Is the vehicle being driven?'}
                isChecked={isVehicleDriven}
                setisChecked={setisVehicleDriven}
              />

              <TextInput
                editable={isVehicleDriven}
                containerStyle={[
                  styles.textInputContainer,
                  !isVehicleDriven && styles.disabledTextInput,
                ]}
                title={'If so, how many kms per day?'}
                titleStyle={styles?.milagePerDayStyle}
                keyboardType={'number-pad'}
                placeholder={'ex. 10'}
                placeholderTextColor={Colors.placeholderColor}
                value={milagePerDay}
                onChangeText={onMilagePerDayChange}
                style={styles.textInputView}
              />
            </View>
            <MiddleText
              style={styles?.MiddleTextStyle}
              left
              isBold
              text="Vehicle Story (optional)"
              size={responsiveFontSize(0.26)}
            />

            <View style={[styles?.dataContainer, styles?.historyView]}>
              <View style={styles?.placeholderStyle}>
                <Text style={styles?.headingStyle}>
                  Attract buyers with a thoughtful & detailed description.
                </Text>
              </View>

              <ReactNativeTextInput
                multiline={true}
                style={[
                  styles.vehicleStoryStyle,
                  isVisible && styles?.enableStory,
                ]}
                keyboardType={'default'}
                placeholder={'Type here'}
                onChangeText={onVehicleStoryTextChange}
                value={vehcileStory}
                placeholderTextColor={Colors.placeholderColor}
              />
            </View>
            <PaginationSlider type={6} numberOfDots={7} disabled />
          </View>

          <NavigationButton
            style={styles.navigationButton}
            onBackPressed={navigation.goBack}
            onNextPressed={goToNextScreen}
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },

  heading: {
    marginBottom: '7%',
  },

  dataContainer: {
    marginTop: responsiveHeight(1),
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: responsiveFontSize(2),
    width: responsiveWidth(94),
    padding: responsiveWidth(5),
    alignSelf: 'center',
  },
  historyView: {
    marginTop: responsiveHeight(0),
    padding: responsiveWidth(2),
  },

  placeholderStyle: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    width: responsiveWidth(90),
    alignSelf: 'center',
    padding: responsiveWidth(3),
    ...BORDERRADIUSNew,
  },

  viewOfHistoryData: {
    paddingHorizontal: '5%',
    marginTop: responsiveHeight(4),
  },
  vehicleStory: {
    alignItems: 'flex-start',
    paddingBottom: responsiveHeight(10),
    paddingTop: responsiveHeight(2),
  },
  multiLineTextInput: {
    borderColor: Colors.primaryBorderColor,
    borderWidth: responsiveFontSize(0),
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: responsiveFontSize(2),
  },
  textInputContainer: {
    flex: 1,
    paddingBottom: responsiveHeight(4),
  },
  disabledTextInput: {
    opacity: 0.4,
  },
  enableStory: {
    borderBottomColor: Colors?.NewPrimaryColor,
  },
  text: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    paddingVertical: '5%',
  },
  textInputView: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderColor: Colors.optionsView,
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    color: Colors.white,
    paddingHorizontal: responsiveWidth(4),
    alignSelf: 'center',
    height: responsiveHeight(5.5),
    width: '100%',
  },
  accessoriesContainer: {
    minHeight: responsiveHeight(11),
    marginBottom: responsiveHeight(2.5),
    marginTop: responsiveHeight(1.5),
  },
  accessoriesCheckBox: {
    marginBottom: '5%',
  },
  titleStyleCarfax: {
    textTransform: 'none',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
  },
  MiddleTextStyle: {
    marginTop: responsiveHeight(6),
    flex: 1,
    textTransform: 'capitalize',
  },
  damageHistoryStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headingStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    textTransform: 'none',
    color: Colors?.white,
  },
  milagePerDayStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
  },
  infoIconStyle: {
    paddingTop: responsiveHeight(3.2),
  },
  mainText: {
    textTransform: 'none',
  },
  vehicleStoryStyle: {
    width: '98%',
    alignSelf: 'center',
    minHeight: responsiveHeight(4),
    paddingLeft: responsiveWidth(1.5),
    borderBottomWidth: responsiveScreenFontSize(0.1),
    borderBottomColor: Colors?.grey,
    marginBottom: responsiveHeight(2),
    paddingVertical: responsiveHeight(1),
    marginTop: responsiveHeight(3),

    color: Colors?.white,
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep6History;
