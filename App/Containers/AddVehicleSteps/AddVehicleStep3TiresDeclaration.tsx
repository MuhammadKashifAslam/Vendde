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
  AddVehicleCheckBoxList,
  AddVehiclePicker,
  Header,
  Loader,
  NavigationButton,
  PaginationSlider,
} from '../../Components';
import {Flow_Type, STEPS, VEHICLE_FIELDS} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {cloneDeep} from '../../Utilities';
// eslint-disable-next-line
import {useAddPreviousScreenInStack} from '../../CustomHooks';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {checkIfEmpty, isEmptyObject, PICKER_TITLES} from '../../Utilities';

const AddVehicleStep3TiresDeclaration = ({navigation, route}: any) => {
  const flowType = route?.params?.flowType;

  const isDataChanged = useRef(false);

  const dispatch = useDispatch();

  // const pipeLineOverViewDetails = useSelector(
  //   (state: IState) => state?.pipeline
  // );
  const user = useSelector((state: IState) => state?.user?.user);
  const addLastScreen = useAddPreviousScreenInStack();
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const addVehicleStepLoading3 = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.loading3
  );
  const vehicleMetaData = useSelector(
    (state: IState) => state?.vehicle?.vehicleMetaData
  );
  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );

  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const scrollRef: any = useRef<ScrollView>(null);

  const [currentOpenPicker, setcurrentOpenPicker] = useState('');

  const [pickerOptions, setpickerOptions] = useState([]);
  const [tireTypes, settireTypes] = useState([]);
  const [declaration, setdeclaration] = useState([]);

  const selectedData = useRef({
    applicationTireDetail: '',
    declarations: '',
    tireCondition: 'Excellent',
    estimatedPrice: vehicle_Data?.estimatedPrice,
  });
  const headerUser = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;

  const onTyreTypeItemPressed = useCallback(
    (value) => {
      let tireDetails = '';
      tireTypes.map((item: any) => {
        if (item?.id === value?.id) {
          item.checked = !item.checked;
        }
        if (item?.checked) {
          tireDetails += `${item?.name},`;
        }
        return item;
      });
      tireDetails = tireDetails.substring(0, tireDetails.length - 1);
      let data: any = {};
      data[VEHICLE_FIELDS.applicationTireDetail] = tireDetails;
      onChangeData(data, false);
    },

    [tireTypes]
  );

  const onDeclarationItemPressed = useCallback(
    (value) => {
      let selectedDeclaration = '';

      declaration.map((item: any) => {
        if (item?.id === value?.id) {
          item.checked = !item.checked;
        }

        // if (item.checked) {
        //   selectedDeclaration += `\r\n ${item.name}\r\n,`;
        // }

        if (item?.checked) {
          selectedDeclaration += `${item.name},`;
        }

        return item;
      });

      selectedDeclaration = selectedDeclaration.substring(
        0,
        selectedDeclaration.length - 1
      );

      let data: any = {};
      data[VEHICLE_FIELDS.declarations] = selectedDeclaration;

      onChangeData(data, false);
    },

    [declaration]
  );

  const goToNextScreen = () => {
    if (
      checkIfEmpty(selectedData.current.tireCondition, 'Select Tire Condition')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(26), animated: true});
      return;
    }

    /////////////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////////////////////////////////////////////////////////////////////////////////

    // if (checkIfEmpty(selectedData.tech, 'Select options')) {
    //   return;
    // }

    let data = {
      ...vehicle_Data,
      ...selectedData.current,
      vin: vehicle_Data?.vin?.toUpperCase(),

      year: vehicle_Data?.year,
      makeId: vehicle_Data?.makeId,
      modelId: vehicle_Data?.modelId,
      trimId: vehicle_Data?.trimId,
      subTrimId: vehicle_Data?.subTrimId,
      milage: vehicle_Data?.milage,
      milageUnit: vehicle_Data?.milageUnit,
      displacement: vehicle_Data?.displacement,
      cylinders: vehicle_Data?.cylinders,
      doors: vehicle_Data?.doors,
      passengers: vehicle_Data?.passengers,
      fuelType: vehicle_Data?.fuelType,
      bodyType: vehicle_Data?.bodyType,
      driveType: vehicle_Data?.driveType,
      transmissionType: vehicle_Data?.transmissionType,
      exteriorColor: vehicle_Data?.exteriorColor,
      interiorColor: vehicle_Data?.interiorColor,

      isCompleted: getIsCompletedValue(flowType, vehicle_Data, 0),
      creationProgress: getCreationProgressValue(
        vehicle_Data?.creationProgress,
        4,
        flowType
      ),

      garageId: vehicle_Data?.garageId,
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

        STEPS.three
        // onSuccess
      )
    );
  };

  // const onSuccess = () => {
  //   if (flowType === Flow_Type.pipeLine) {
  //     dispatch(
  //       PipeLineActions.pipeLineOverViewDetailsRequest(
  //         pipeLineOverViewDetails.payload
  //       )
  //     );
  //   }
  // };

  const getNextScreenName = () => {
    return flowType === Flow_Type.valutaion
      ? ROUTE.ReviewValuationStep4UploadImages
      : ROUTE.AddVehicleStep4UploadImages;
  };

  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep2Features, flowType);

    let data = {
      applicationTireDetail: vehicle_Data?.applicationTireDetail,
      declarations: vehicle_Data?.declarations,
      tireCondition: vehicle_Data?.tireCondition || 'Excellent',
    };

    onChangeData(data, true);
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      isDataChanged.current = false;
    });

    return unsubscribe;
  }, []);

  const firstTimeSelectTireDetails = (selectedTireDetails: any) => {
    let list = cloneDeep(vehicleMetaData?.vehicleTireDetails);

    if (selectedTireDetails) {
      let tireDetailsList = selectedTireDetails.split(',');

      const newTireDetails = list?.map((item: any) => {
        let found = tireDetailsList?.find((tireItem: any) => {
          return (
            tireItem.toLowerCase().replace(/^\s+|\s+$/g, '') ===
            item.name.toLowerCase().replace(/^\s+|\s+$/g, '')
          );
        });

        if (found) {
          item.checked = true;
        }

        return item;
      });
      settireTypes(newTireDetails);
    }
  };

  const firstTimeSelectDeclaration = (selectedDeclaration: any) => {
    let list = cloneDeep(vehicleMetaData?.vehicleDeclarations);

    if (selectedDeclaration) {
      let declarationsList = selectedDeclaration.split(',');

      declarationsList = declarationsList?.map((item: any) => {
        item = item?.replace(/\r\n/gi, '').replace(/^\s+|\s+$/g, '');

        return item;
      });

      const newArr = list?.map((item: any) => {
        let found = declarationsList?.find((declarationItem: any) => {
          return (
            declarationItem.toLowerCase().replace(/^\s+|\s+$/g, '') ===
            item.name.toLowerCase().replace(/^\s+|\s+$/g, '')
          );
        });

        if (found) {
          item.checked = true;
        }

        return item;
      });

      setdeclaration([...newArr]);
    }
  };

  useEffect(() => {
    if (isEmptyObject(vehicleMetaData)) {
      dispatch(VehicleActions.getVehicleMetaDataRequest());
    }

    setdeclaration(cloneDeep(vehicleMetaData?.vehicleDeclarations));

    setpickerOptions(cloneDeep(vehicleMetaData?.vehicleTireConditions));

    settireTypes(cloneDeep(vehicleMetaData?.vehicleTireDetails));

    if (vehicle_Data?.applicationTireDetail) {
      firstTimeSelectTireDetails(vehicle_Data?.applicationTireDetail);
    }

    if (vehicle_Data?.declarations) {
      firstTimeSelectDeclaration(vehicle_Data?.declarations);
    }
  }, [vehicleMetaData]);

  const onChangeData = (data: any, isFirstTime: any) => {
    setcurrentOpenPicker('');

    if (!isFirstTime) {
      isDataChanged.current = true;
    }

    selectedData.current = {...selectedData.current, ...data};
  };

  const onPickerOptionsSelect = (option: any) => {
    if (selectedData.current.tireCondition === option.name) {
      setcurrentOpenPicker('');
    } else {
      setcurrentOpenPicker('');

      let data: any = {};
      data[VEHICLE_FIELDS.tireCondition] = option.name;

      onChangeData(data, false);
    }
  };

  // const onGoBack = useCallback(() => {
  //   navigation.navigate(ROUTE.MYCARS);
  // }, []);

  const onGoBack = useCallback(() => {
    onCrossPressed(
      flowType,
      navigation,
      addVehicleFrom.data,
      dispatch,
      isReviewVehicle?.data
    );
  }, []);

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={addVehicleStepLoading3} />
      <Header
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        title={'Tires & Declarations'}
        text={headerUser.text}
        onBackPress={onGoBack}
      />

      <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef}>
        <View style={styles.data}>
          <AddVehiclePicker
            style={styles.picker}
            currentOpenPicker={currentOpenPicker}
            setcurrentOpenPicker={setcurrentOpenPicker}
            value={selectedData.current.tireCondition}
            title={PICKER_TITLES.TIRE_CONDITION}
            options={pickerOptions}
            onOptionSelect={onPickerOptionsSelect}
          />

          <AddVehicleCheckBoxList
            style={styles.tiresContainer}
            list={tireTypes}
            onItemPressed={onTyreTypeItemPressed}
          />

          <AddVehicleCheckBoxList
            style={styles.declarationContainer}
            list={declaration}
            titlePosition={'Left'}
            title={'Declarations'}
            onItemPressed={onDeclarationItemPressed}
          />
        </View>

        <PaginationSlider type={3} numberOfDots={7} disabled />

        <NavigationButton
          style={styles.navigationButton}
          onBackPressed={navigation.goBack}
          onNextPressed={goToNextScreen}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  data: {
    paddingBottom: responsiveHeight(5),
    paddingHorizontal: '5%',
  },
  picker: {
    marginVertical: '10%',
    zIndex: 100,
  },
  tiresContainer: {
    marginTop: '2%',
  },
  declarationContainer: {
    marginTop: '7%',
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep3TiresDeclaration;
