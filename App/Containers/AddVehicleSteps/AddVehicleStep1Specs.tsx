import {useIsFocused} from '@react-navigation/native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCreationProgressValue,
  getHeaderUser,
  getIsCompletedValue,
  onCrossPressed,
  onNextPressedVehicleModal,
} from '.';
import {
  AddVehiclePicker,
  AvoideKeyBoard,
  ColorPlette,
  Header,
  Loader,
  NavigationButton,
  PaginationSlider,
  PickerWithCheckBox,
  VinNumber,
} from '../../Components';
import {
  Flow_Type,
  IOS,
  Standards,
  STEPS,
  VEHICLE_FIELDS,
} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
import {cloneDeep} from '../../Utilities';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {
  catchError,
  checkIfEmpty,
  isEmptyObject,
  makeValidList,
  onNumberChange,
  PICKER_TITLES,
} from '../../Utilities';
import {vehicleBasic} from '../../Models/VehicleMetaData_Types';

const AddVehicleStep1Specs = ({route, navigation}: any) => {
  const isFocused = useIsFocused();
  const flowType = route?.params?.flowType;
  const dispatch = useDispatch();
  const callApiToGetMetaData = useRef(true);

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );

  const getVehicleDataLoading = useSelector(
    (state: IState) => state?.vehicle?.getVehicleData?.loading
  );

  const addVehicleStepLoading1 = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.loading1
  );
  const vehicleMetaData = useSelector(
    (state: IState) => state?.vehicle?.vehicleMetaData
  );

  const getVehicleMetaDataLoading = useSelector(
    (state: IState) => state?.vehicle?.getVehicleMetaData?.loading
  );
  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );
  const isReviewVehicle = useSelector(
    (state: IState) => state?.vehicle?.isReviewVehicle
  );
  const selectedPipeLine = useSelector(
    (state: IState) => state?.pipeline?.selectedPipeLine
  );
  // const pipeLineOverViewDetails = useSelector(
  //   (state: IState) => state?.pipeline?.pipeLineOverViewDetails
  // );
  const user = useSelector((state: IState) => state?.user.user);

  const isDataChanged: any = useRef(false);
  const disableNextButton: any = useRef(false);
  const [years, setyears]: any = useState([]);
  const [displacement, setdisplacement]: any = useState([]);
  const [numOfCylinder, setnumOfCylinder]: any = useState([]);
  const [fuelType, setfuelType]: any = useState([]);
  const [driverTrain, setdriverTrain]: any = useState([]);
  const [transmission, settransmission]: any = useState([]);

  const [exteriorColors, setexteriorColors]: any = useState([]);

  const [interiorColors, setinteriorColors]: any = useState([]);

  const [selectedData, setselectedData]: any = useState({
    year: '',
    makeId: -1,
    modelId: -1,
    trimId: -1,
    subTrimId: -1,
    milage: '',
    milageUnit: 'KMS',
    displacement: '',
    cylinders: '',
    fuelType: '',
    driveType: '',
    transmissionType: '',
    exteriorColor: '',
    interiorColor: '',
    isCompleted: '',
    reationProgress: '',
    garageId: '',
    estimatedPrice: '',
    trimName: '',
    subTrimName: '',
  });

  const scrollRef: any = useRef<ScrollView>(null);

  const [selectedMake, setselectedMake]: any = useState(null);
  const [selectedModel, setselectedModel]: any = useState(null);
  const [selectedTrim, setselectedTrim]: any = useState(null);
  const [selectedSubTrim, setselectedSubTrim]: any = useState(null);

  const [currentOpenPicker, setcurrentOpenPicker]: any = useState('');
  const headerUser = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;
  const disableNextButtonForSecond = () => {
    disableNextButton.current = true;
    setTimeout(() => {
      disableNextButton.current = false;
    }, 2000);
  };

  const goToNextScreen = () => {
    if (disableNextButton.current) {
      return;
    } else {
      disableNextButtonForSecond();
    }

    if (selectedData.milage?.trim() === '0') {
      catchError("Mileage can't be zero. Please input mileage!");
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.milage, 'Please input mileage')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.milageUnit, 'Milage Unit is required')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.year, 'Select Year')) {
      scrollRef.current.scrollTo({y: responsiveHeight(20), animated: true});
      return;
    }
    if (checkIfEmpty(selectedData.makeId, 'Select Make')) {
      scrollRef.current.scrollTo({y: responsiveHeight(25), animated: true});
      return;
    }
    if (checkIfEmpty(selectedData.modelId, 'Select Model')) {
      scrollRef.current.scrollTo({y: responsiveHeight(30), animated: true});
      return;
    }

    if (selectedData.trimId !== 0) {
      if (checkIfEmpty(selectedData.trimId, 'Select Trim')) {
        scrollRef.current.scrollTo({y: responsiveHeight(35), animated: true});
        return;
      }
    } else {
      if (checkIfEmpty(selectedData.trimName, 'Kindly Enter Trim')) {
        scrollRef.current.scrollTo({y: responsiveHeight(35), animated: true});
        return;
      }
    }

    if (selectedData.subTrimId !== 0) {
      if (checkIfEmpty(selectedData.subTrimId, 'Select SubTrim')) {
        scrollRef.current.scrollTo({y: responsiveHeight(40), animated: true});
        return;
      }
    } else {
      if (checkIfEmpty(selectedData.subTrimName, 'Kindly Enter SubTrim')) {
        scrollRef.current.scrollTo({y: responsiveHeight(40), animated: true});
        return;
      }
    }

    if (checkIfEmpty(selectedData.displacement, 'Select Displacement')) {
      scrollRef.current.scrollTo({y: responsiveHeight(45), animated: true});
      return;
    }
    if (checkIfEmpty(selectedData.cylinders, 'Select Cylinder')) {
      scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.fuelType, 'Select FuelType')) {
      scrollRef.current.scrollTo({y: responsiveHeight(55), animated: true});
      return;
    }

    if (
      checkIfEmpty(selectedData.transmissionType, 'Select Transmission Type')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(60), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.driveType, 'Select Drive Type')) {
      scrollRef.current.scrollTo({y: responsiveHeight(60), animated: true});
      return;
    }

    if (checkIfEmpty(selectedData.exteriorColor, 'Select Exterior color')) {
      scrollRef.current.scrollTo({y: responsiveHeight(80), animated: true});
      return;
    }
    if (checkIfEmpty(selectedData.interiorColor, 'Select Interior Color')) {
      scrollRef.current.scrollTo({y: responsiveHeight(170), animated: true});
      return;
    }

    let data = {
      ...vehicle_Data,
      vin: vehicle_Data?.vin?.toUpperCase(),
      estimatedPrice: vehicle_Data?.estimatedPrice
        ? vehicle_Data?.estimatedPrice
        : 0,

      year: selectedData.year,
      makeId: selectedData.makeId,
      modelId: selectedData.modelId,
      trimId: selectedData.trimId,

      makeName: selectedMake?.name,
      modelName: selectedModel?.name,
      trimName:
        selectedData.trimId === 0 ? selectedData.trimName : selectedTrim?.name,
      subTrimName:
        selectedData.subTrimId === 0
          ? selectedData?.subTrimName
          : selectedSubTrim?.name,

      subTrimId: selectedData.subTrimId,
      milage: selectedData.milage?.replace(/,/g, ''),
      milageUnit: selectedData.milageUnit,
      displacement: selectedData.displacement,
      cylinders: selectedData.cylinders,

      fuelType: selectedData.fuelType,

      driveType: selectedData.driveType,
      transmissionType: selectedData.transmissionType,
      exteriorColor: selectedData.exteriorColor,
      interiorColor: selectedData.interiorColor,
      isCompleted: getIsCompletedValue(flowType, vehicle_Data, 0),
      creationProgress: getCreationProgressValue(
        vehicle_Data?.creationProgress,
        2,
        flowType
      ),

      garageId: vehicle_Data?.garageId ? vehicle_Data?.garageId : 0,
    };

    onNextPressedVehicleModal(
      flowType,
      isDataChanged.current,
      data,
      postStepData,
      goNext,
      dispatch,
      user
    );
  };

  const goNext = () => {
    navigation.navigate(ROUTE?.VehicleModal, {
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
        STEPS.one,
        onSuccess
      )
    );
  };
  const onSuccess = (garageId: any) => {
    if (selectedData?.trimId === 0 || selectedData?.subTrimId === 0) {
      if (typeof garageId === 'number') {
        dispatch(
          VehicleActions.getGarageItemRequest(garageId, saveVehicleData)
        );
      }
    }
    dispatch(VehicleActions.reloadGarage());
  };

  const saveVehicleData = (vehicle: any) => {
    let data = {
      trimName: vehicle?.trimName,
      subTrimName: vehicle?.subTrimName,
      trimId: vehicle?.trimId,
      subTrimId: vehicle?.subTrimId,
    };

    dispatch(VehicleActions.addVehicleField(data));
  };

  const getNextScreenName = () => {
    return flowType === Flow_Type.valutaion
      ? ROUTE.ReviewValuationStep2Features
      : ROUTE.AddVehicleStep2Features;
  };

  const onExteriorColorPressed = useCallback(
    (color) => {
      const newArr = exteriorColors.map((item: any) => {
        if (item.id === color.id) {
          item.checked ? null : (item.checked = true);
        } else {
          item.checked = false;
        }
        return item;
      });

      setexteriorColors([...newArr]);

      addFieldToData(VEHICLE_FIELDS.exteriorColor, color.name);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedData]
  );

  const onInteriorColorPressed = useCallback(
    (color) => {
      const newArr = interiorColors.map((item: any) => {
        if (item.id === color.id) {
          item.checked ? null : (item.checked = true);
        } else {
          item.checked = false;
        }
        return item;
      });

      setinteriorColors([...newArr]);

      addFieldToData(VEHICLE_FIELDS.interiorColor, color.name);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedData]
  );

  const getMetaData = (checkFirstTime: any) => {
    if (checkFirstTime) {
      //handling case when new item added through web but will not show on mobile because we need to get metaData again
      if (callApiToGetMetaData.current) {
        callApiToGetMetaData.current = false;
      } else {
        return;
      }
    }

    dispatch(VehicleActions.getVehicleMetaDataRequest());
  };

  const addIfExistInList = (value = '', list: Array<vehicleBasic> = []) => {
    const found: any = list?.find((item: any) => {
      if (
        item?.name?.replace(/^\s+|\s+$/g, '') ===
        value?.replace(/^\s+|\s+$/g, '')
      ) {
        return true;
      }
    });
    return found?.name || '';
  };

  useEffect(() => {
    if (isEmptyObject(vehicleMetaData)) {
      if (!getVehicleMetaDataLoading) {
        getMetaData(false);
      }
    }

    settransmission(vehicleMetaData?.vehicleTransmissions);
    setdriverTrain(vehicleMetaData?.vehicleDriveTypes);

    setnumOfCylinder(vehicleMetaData.vehicleCylinders);
    setfuelType(vehicleMetaData.vehicleFuelTypes);

    const localDisplacement = makeValidList(
      vehicleMetaData?.vehilceDisplacement,
      'value'
    );

    const localYear = makeValidList(vehicleMetaData?.vehicleYears, 'noField');

    setyears(localYear);

    setdisplacement(localDisplacement);

    let vData: any = {
      year: vehicle_Data?.year,
      makeId: vehicle_Data?.makeId,
      modelId: vehicle_Data?.modelId,
      trimId: vehicle_Data?.trimId,
      subTrimId: vehicle_Data?.subTrimId,
      milage: vehicle_Data?.milage
        ? onNumberChange(vehicle_Data?.milage + '')
        : '',
      milageUnit: vehicle_Data?.milageUnit
        ? vehicle_Data?.milageUnit
        : flowType
        ? null
        : 'KMS',
      displacement: vehicle_Data?.displacement,
      cylinders: addIfExistInList(
        vehicle_Data?.cylinders,
        vehicleMetaData.vehicleCylinders
      ),

      fuelType: addIfExistInList(
        vehicle_Data?.fuelType,
        vehicleMetaData.vehicleFuelTypes
      ),

      driveType: addIfExistInList(
        vehicle_Data?.driveType,
        vehicleMetaData?.vehicleDriveTypes
      ),
      transmissionType: addIfExistInList(
        vehicle_Data?.transmissionType,
        vehicleMetaData?.vehicleTransmissions
      ),
    };

    if (flowType) {
      vData.exteriorColor = vehicle_Data?.exteriorColor;
      vData.interiorColor = vehicle_Data?.interiorColor;
    }

    if (vehicle_Data?.transmissionType) {
      changeFirstTimeCheck(
        vehicle_Data?.transmissionType,
        transmission?.length
          ? transmission
          : vehicleMetaData?.vehicleTransmissions,
        settransmission
      );
    }

    if (vehicle_Data?.driveType) {
      changeFirstTimeCheck(
        vehicle_Data?.driveType,
        driverTrain?.length ? driverTrain : vehicleMetaData?.vehicleDriveTypes,
        setdriverTrain
      );
    }

    // setexteriorColors(cloneDeep(cloneDeep(ColorPalette)));
    // setinteriorColors(cloneDeep(ColorPalette));

    if (flowType) {
      if (vehicle_Data?.exteriorColor) {
        changeFirstTimeCheck(
          vehicle_Data?.exteriorColor,
          cloneDeep(vehicleMetaData.vehicleColors),
          setexteriorColors
        );
      } else {
        setexteriorColors(cloneDeep(cloneDeep(vehicleMetaData.vehicleColors)));
      }

      if (vehicle_Data?.interiorColor) {
        changeFirstTimeCheck(
          vehicle_Data?.interiorColor,
          cloneDeep(vehicleMetaData.vehicleColors),
          setinteriorColors
        );
      } else {
        setinteriorColors(cloneDeep(vehicleMetaData.vehicleColors));
      }
    } else {
      setexteriorColors(cloneDeep(cloneDeep(vehicleMetaData.vehicleColors)));
      setinteriorColors(cloneDeep(vehicleMetaData.vehicleColors));
    }

    if (vehicle_Data?.makeId) {
      let makes = vehicleMetaData?.vehicleMakes || [];

      let data = makes.find((item) => {
        return item.id === vehicle_Data?.makeId;
      });

      if (data) {
        vData.makeName = data.name;
        setselectedMake(data);

        if (vehicle_Data?.modelId) {
          let model = data.models.find((item) => {
            return item.id === vehicle_Data?.modelId;
          });

          if (model) {
            vData.modelName = model.name;
            setselectedModel(model);

            if (vehicle_Data?.trimId) {
              let trim = model.trims?.find((item) => {
                return item.id === vehicle_Data?.trimId;
              });

              if (trim) {
                setselectedTrim(trim);

                if (vehicle_Data?.subTrimId) {
                  let subTrim = trim.vehicleSubTrims?.find((item) => {
                    return item.id === vehicle_Data?.subTrimId;
                  });

                  if (subTrim) {
                    setselectedSubTrim(subTrim);
                  } else {
                    getMetaData(true);
                  }
                }
              } else {
                getMetaData(true);
              }
            }
          } else {
            getMetaData(true);
          }
        }
      } else {
        getMetaData(true);
      }
    }

    setselectedData(vData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleMetaData]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      isDataChanged.current = false;
    });

    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeFirstTimeCheck = (value: any, list: any, setList: any) => {
    if (!list) {
      return;
    }
    const newArr = list.map((item: any) => {
      if (item.name.toLowerCase() === value.toLowerCase()) {
        item.checked ? null : (item.checked = true);
      } else {
        item.checked = false;
      }
      return item;
    });

    setList([...newArr]);
  };

  const handleMilageChange = (text: any) => {
    onNumberChange(
      text,
      (text): any => {
        addFieldToData(VEHICLE_FIELDS.milage, text);
      },
      Standards.milage
    );
    // text = text.replace(/,/g, '');

    // const numericRegex = /^([0-9]{1,100})+$/;
    // if (numericRegex.test(text)) {
    //   if (parseInt(text) <= 99999999 || text.replace(/^\s+|\s+$/g, '') === '') {
    //     addFieldToData(VEHICLE_FIELDS.milage, text);
    //   }
    // } else if (text.replace(/^\s+|\s+$/g, '') === '') {
    //   addFieldToData(VEHICLE_FIELDS.milage, 0);
    // }
  };

  const checkEditableForTrim = () => {
    return selectedModel ? (vehicle_Data?.trimId === 0 ? true : false) : true;
  };

  const checkEditableForSubTrim = () => {
    if (selectedTrim) {
      if (vehicle_Data?.subTrimId === 0) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  };

  const onChangeData = (data: any) => {
    closePicker();
    isDataChanged.current = true;
    setselectedData({...selectedData, ...data});
  };

  const addFieldToData = (key: any, value: any) => {
    let data: any = {};
    data[key] = value;
    onChangeData(data);
  };
  const closePicker = () => {
    setcurrentOpenPicker('');
  };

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

  const onYearChange = (option: any) => {
    if (selectedData.year === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.year, option.name);
    }
  };

  const onMakeChange = (option: any) => {
    if (selectedData.makeId === option.id) {
    } else {
      setselectedMake(option);
      let data: any = {};
      data[VEHICLE_FIELDS.makeId] = option.id;
      data[VEHICLE_FIELDS.modelId] = '';
      data[VEHICLE_FIELDS.trimId] = '';
      data[VEHICLE_FIELDS.subTrimId] = '';
      data[VEHICLE_FIELDS.makeName] = option?.name;
      onChangeData(data);
      setselectedModel(null);
      setselectedTrim(null);
      setselectedSubTrim(null);
    }
  };

  const onModelChange = (option: any) => {
    if (selectedData.modelId === option.id) {
    } else {
      setselectedModel(option);

      let data: any = {};

      data[VEHICLE_FIELDS.modelId] = option.id;
      data[VEHICLE_FIELDS.trimId] = '';
      data[VEHICLE_FIELDS.subTrimId] = '';
      data[VEHICLE_FIELDS.modalName] = option?.name;

      onChangeData(data);

      setselectedTrim(null);
      setselectedSubTrim(null);
    }
  };

  const onTrimTextChange = (value: any) => {
    let data: any = {};
    data[VEHICLE_FIELDS.trimId] = 0;
    data[VEHICLE_FIELDS.trimName] = value;

    onChangeData(data);
  };

  const onTrimChange = (option: any) => {
    if (selectedData.trimId === option.id) {
    } else {
      setselectedTrim(option);

      let data: any = {};
      data[VEHICLE_FIELDS.trimId] = option.id;
      data[VEHICLE_FIELDS.subTrimId] = '';
      data[VEHICLE_FIELDS.trimName] = option?.name;
      onChangeData(data);

      setselectedSubTrim(null);
    }
  };

  const onSubTrimTextChange = (value: any) => {
    let data: any = {};
    data[VEHICLE_FIELDS.subTrimId] = 0;
    data[VEHICLE_FIELDS.subTrimName] = value;

    onChangeData(data);
  };

  const onSubTrimChange = (option: any) => {
    setselectedSubTrim(option);

    if (selectedData.subTrimId === option.id) {
    } else {
      let data: any = {};
      data[VEHICLE_FIELDS.subTrimId] = option?.id;
      data[VEHICLE_FIELDS.subTrimName] = option?.name;
      onChangeData(data);
    }
  };

  const onMilageTypePress = (option: any) => {
    addFieldToData(VEHICLE_FIELDS.milageUnit, option);
  };

  const onDisplacementChange = (option: any) => {
    if (selectedData.displacement === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.displacement, option.name);
    }
  };

  const onCylinderChange = (option: any) => {
    if (selectedData.cylinders === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.cylinders, option.name);
    }
  };

  const onTransmissionChange = (option: any) => {
    if (selectedData.transmissionType === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.transmissionType, option.name);
    }
  };

  const onDriveTrainChange = (option: any) => {
    if (selectedData.driveType === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.driveType, option.name);
    }
  };

  const onFuelTypeChange = (option: any) => {
    if (selectedData.fuelType === option.name) {
    } else {
      addFieldToData(VEHICLE_FIELDS.fuelType, option.name);
    }
  };

  const onRefreshVin = (vin: string) => {
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
    if (vin?.replace(/^\s+|\s+$/g, '') === '') {
      catchError('Enter vin');
      return;
    }
    let data = {
      vin: vin,
    };
    dispatch(VehicleActions.addVehicleField(data, true));
    dispatch(VehicleActions.getGarageItemByVinRequest(vin, navigation));
  };

  const isTextInputDisabled = () => {
    if (vehicle_Data?.garageId && !flowType) {
      return true;
    }
    return false;
  };

  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={
          isFocused
            ? addVehicleStepLoading1 ||
              getVehicleMetaDataLoading ||
              getVehicleDataLoading
            : false
        }
      />

      <Header
        title={'Specs'}
        isNestedTitle={
          selectedData?.year +
          ' ' +
          selectedData?.makeName +
          ' ' +
          selectedData?.modelName
        }
        onBackPress={onGoBack}
        muver={headerUser.data}
        text={headerUser.text}
      />

      <AvoideKeyBoard>
        <ScrollView
          showsVerticalScrollIndicator={false}
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          nestedScrollEnabled>
          <View style={styles.data}>
            <View style={styles.pickerWrapper}>
              <VinNumber
                onVinRefresh={onRefreshVin}
                flowType={flowType}
                vehicle_Data={vehicle_Data}
              />
              <PickerWithCheckBox
                onChangeText={handleMilageChange}
                value={selectedData.milage}
                title={'Mileage'}
                options={['KMS', 'MI']}
                selectedUnit={selectedData.milageUnit}
                onItemPressed={onMilageTypePress}
              />

              <AddVehiclePicker
                editable={flowType === Flow_Type.pipeLine ? false : true}
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                rightBig
                value={selectedData.year}
                title={PICKER_TITLES.Year}
                options={years}
                onOptionSelect={onYearChange}
              />

              <AddVehiclePicker
                editable={flowType === Flow_Type.pipeLine ? false : true}
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                rightBig
                value={selectedMake ? selectedMake.name : ''}
                title={PICKER_TITLES.MAKE}
                options={vehicleMetaData?.vehicleMakes}
                onOptionSelect={onMakeChange}
              />

              <AddVehiclePicker
                editable={flowType === Flow_Type.pipeLine ? false : true}
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                rightBig
                value={selectedModel ? selectedModel?.name : ''}
                title={PICKER_TITLES.MODEL}
                options={selectedMake ? selectedMake.models : []}
                onOptionSelect={onModelChange}
              />

              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                rightBig
                value={selectedTrim ? selectedTrim.name : ''}
                title={PICKER_TITLES.TRIM}
                options={selectedModel ? selectedModel?.trims : []}
                showTextInput={checkEditableForTrim()}
                disable={!vehicle_Data?.garageId}
                onChangeText={onTrimTextChange}
                disableTextInput={isTextInputDisabled()}
                onOptionSelect={onTrimChange}
              />

              <AddVehiclePicker
                // showAlert={true}
                onChangeText={onSubTrimTextChange}
                currentOpenPicker={currentOpenPicker}
                showTextInput={checkEditableForSubTrim()}
                setcurrentOpenPicker={setcurrentOpenPicker}
                disableTextInput={isTextInputDisabled()}
                rightBig
                value={selectedSubTrim ? selectedSubTrim?.name : ''}
                title={PICKER_TITLES.SUBTRIM}
                options={selectedTrim ? selectedTrim.vehicleSubTrims : []}
                onOptionSelect={onSubTrimChange}
              />

              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                value={selectedData.displacement}
                title={PICKER_TITLES.DISPLACEMENT}
                options={displacement}
                onOptionSelect={onDisplacementChange}
              />

              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                value={selectedData.cylinders}
                title={PICKER_TITLES.NO_OF_CYLINDER}
                options={numOfCylinder}
                onOptionSelect={onCylinderChange}
              />

              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                value={selectedData.fuelType}
                title={PICKER_TITLES.FUEL_TYPE}
                options={fuelType}
                onOptionSelect={onFuelTypeChange}
              />
              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                value={selectedData.transmissionType}
                title={PICKER_TITLES.VAL_TRANSMISSION}
                options={transmission}
                onOptionSelect={onTransmissionChange}
              />

              <AddVehiclePicker
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                value={selectedData.driveType}
                title={PICKER_TITLES.DRIVETYPES}
                options={driverTrain}
                onOptionSelect={onDriveTrainChange}
              />
            </View>

            <ColorPlette
              title={'Select exterior colour'}
              style={styles.colorPalette}
              colors={exteriorColors}
              onPress={onExteriorColorPressed}
            />

            <ColorPlette
              style={styles.colorPalette}
              title={'Select interior colour'}
              colors={interiorColors}
              onPress={onInteriorColorPressed}
            />
          </View>

          <PaginationSlider type={1} numberOfDots={7} />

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
  newPickerStyle: {
    marginTop: responsiveHeight(3),
  },

  pickerWrapper: {
    ...(IOS ? {zIndex: 1} : null),
  },

  data: {
    paddingVertical: responsiveHeight(3.5),
    paddingHorizontal: '4%',
  },

  colorPalette: {
    marginTop: responsiveHeight(8),
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep1Specs;
