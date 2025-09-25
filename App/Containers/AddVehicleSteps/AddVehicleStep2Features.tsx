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
  removeIdWithZero,
} from '.';
import {
  AddVehicleCheckBoxList,
  AddVehiclePicker,
  Header,
  Loader,
  NavigationButton,
  PaginationSlider,
  VehicleBodyTypes,
} from '../../Components';
import {Flow_Type, STEPS, VEHICLE_FIELDS} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {cloneDeep} from '../../Utilities';
// eslint-disable-next-line
import {useAddPreviousScreenInStack} from '../../CustomHooks';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {
  checkIfEmpty,
  isEmptyObject,
  makeValidList,
  PICKER_TITLES,
} from '../../Utilities';

const AddVehicleStep2Features = ({navigation, route}: any) => {
  const flowType = route?.params?.flowType;
  const addLastScreen = useAddPreviousScreenInStack();

  const dispatch = useDispatch();

  // const pipeLineOverViewDetails = useSelector(
  //   (state: IState) => state?.pipeline?.pipeLineOverViewDetails
  // );
  const user = useSelector((state: IState) => state?.user?.user);
  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );
  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const addVehicleStepLoading2 = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.loading2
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
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const isDataChanged = useRef(false);
  const disableNextButton = useRef(false);

  const [features, setfeatures]: any = useState([]);

  const [numOfDoors, setnumOfDoors]: any[] = useState([]);

  const [numberOfPassengers, setnumberOfPassengers]: any[] = useState([]);

  const [bodyType, setbodyType]: any[] = useState([]);

  const selectedBodyType: any = useRef('');
  const selectedNoOFPassenger: any = useRef('');
  const selectedNumberOfDoors: any = useRef('');

  const selectedFeatures = useRef({
    tech: '',
    safety: '',
    entertainment: '',
    comfort: '',
    utility: '',
  });

  const scrollRef: any = useRef<ScrollView>(null);

  const [currentOpenPicker, setcurrentOpenPicker] = useState('');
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

    if (checkIfEmpty(selectedBodyType.current, 'Select BodyType')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }

    if (
      checkIfEmpty(selectedNoOFPassenger.current, 'Select Number of passenger')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(60), animated: true});
      return;
    }

    if (checkIfEmpty(selectedNumberOfDoors.current, 'Select Doors')) {
      scrollRef.current.scrollTo({y: responsiveHeight(70), animated: true});
      return;
    }

    // let test: any = {
    //   ...vehicle_Data,
    //   ...selectedFeatures.current,
    // };

    let data: {} = {
      ...vehicle_Data,

      vin: vehicle_Data.vin?.toUpperCase(),
      estimatedPrice: vehicle_Data.estimatedPrice
        ? vehicle_Data.estimatedPrice
        : 0,

      ...selectedFeatures.current,

      // ...(selectedData.trimName ? {trimName: selectedData.trimName} : null),
      // ...(selectedData.subTrimName
      //   ? {subTrimName: selectedData.subTrimName}
      //   : null),

      doors: selectedNumberOfDoors.current,
      passengers: selectedNoOFPassenger.current,

      bodyType: selectedBodyType.current,

      isCompleted: getIsCompletedValue(flowType, vehicle_Data, 0),

      creationProgress: getCreationProgressValue(
        vehicle_Data.creationProgress,
        3,
        flowType
      ),

      garageId: vehicle_Data.garageId ? vehicle_Data.garageId : 0,
    };

    data = removeIdWithZero(data);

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
        STEPS.two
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
      ? ROUTE.ReviewValuationStep3Declaration
      : ROUTE.AddVehicleStep3TiresDeclaration;
  };

  const onBodyTypeItemPressed = useCallback(
    (value) => {
      const newArr = bodyType.map((item: any) => {
        if (item.id === value.id) {
          item.checked ? null : (item.checked = true);
        } else {
          item.checked = false;
        }
        return item;
      });

      setbodyType([...newArr]);

      addFieldToData(value.name, selectedBodyType);
    },

    [bodyType]
  );

  const makeFeatureList = (list: any[] = [], field: any) => {
    list = cloneDeep(list);

    if (list && list.length) {
      list = list.map((item: any) => {
        item.type = field;
        return item;
      });
      return list;
    }
    return [];
  };

  useEffect(() => {
    if (isEmptyObject(vehicleMetaData)) {
      dispatch(VehicleActions.getVehicleMetaDataRequest());
    }

    const passenger = makeValidList(
      vehicleMetaData?.vehiclePassengers,
      'count'
    );

    let newList = cloneDeep(vehicleMetaData.vehicleBodyTypes);

    setbodyType(newList);

    let featureList = [
      ...makeFeatureList(
        vehicleMetaData?.vehicleComforts,
        VEHICLE_FIELDS.comfort
      ),

      ...makeFeatureList(vehicleMetaData?.vehicleTechs, VEHICLE_FIELDS.tech),

      ...makeFeatureList(
        vehicleMetaData.vehicleEntertainments,
        VEHICLE_FIELDS.entertainment
      ),

      ...makeFeatureList(vehicleMetaData?.vehicleSafety, VEHICLE_FIELDS.safety),
      ...makeFeatureList(
        vehicleMetaData?.vehicleUtilitys,
        VEHICLE_FIELDS.utility
      ),
    ];

    featureList = cloneDeep(featureList);

    const doors = makeValidList(vehicleMetaData?.vehicleDoors, 'count');
    setnumberOfPassengers(passenger);

    setnumOfDoors(doors);

    addFieldToData(vehicle_Data.doors, selectedNumberOfDoors, true);
    addFieldToData(vehicle_Data.passengers, selectedNoOFPassenger, true);

    setfeatures(featureList);

    if (vehicle_Data.bodyType) {
      changeFirstTimeCheck(vehicle_Data.bodyType, newList, setbodyType);
    }

    let savedFeatures = `${vehicle_Data.tech},${vehicle_Data.safety},${vehicle_Data.comfort},${vehicle_Data.entertainment},${vehicle_Data.utility}`;
    //TODO: this logic is not good need to refator on backend, i did it after discussing with asim bahi and jehangir bahi

    savedFeatures = savedFeatures?.replace(',,', ',');

    firstTimeSelectFeatures(savedFeatures, featureList);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicleMetaData]);

  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep1Specs, flowType);
    const unsubscribe = navigation.addListener('blur', () => {
      isDataChanged.current = false;
    });

    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const firstTimeSelectFeatures = (selectedOnes: any, featureList: any) => {
    flowType === Flow_Type.editVehice
      ? (isDataChanged.current = route?.params?.isDataChanged)
      : null;

    if (selectedOnes) {
      let optionsList = selectedOnes.split(',');

      // optionsList = optionsList.map((item) => {
      //   item = item.replace(/\r\n/gi, '').replace(/^\s+|\s+$/g, '');

      //   return item;
      // });

      let data: any = {};

      featureList.map((item: any) => {
        let found = optionsList.find((featureItem: any) => {
          return featureItem === item?.name;
        });

        if (found) {
          data[item.type] = data[item.type] || '';
          data[item.type] += item.name + ',';
          item.checked = true;
        }

        return item;
      });

      data.tech = data?.tech?.substring(0, data?.tech.length - 1);

      data.utility = data?.utility?.substring(0, data?.utility?.length - 1);

      data.entertainment = data?.entertainment?.substring(
        0,
        data.entertainment.length - 1
      );
      data.safety = data?.safety?.substring(0, data?.safety.length - 1);
      data.comfort = data?.comfort?.substring(0, data?.comfort.length - 1);

      selectedFeatures.current = {...selectedFeatures.current, ...data};
    }
  };

  const changeFirstTimeCheck = (value: any, list: any, setList: any) => {
    const newArr = list?.map((item: any) => {
      if (item.name.toLowerCase() === value.toLowerCase()) {
        item.checked ? null : (item.checked = true);
        //only for bodyType
        addFieldToData(vehicle_Data.bodyType, selectedBodyType, true);
      } else {
        item.checked = false;
      }
      return item;
    });

    setList([...newArr]);
  };

  const addFieldToData = (
    value: any,
    changeValue: any,
    isFirstTime = false
  ) => {
    if (!isFirstTime) {
      isDataChanged.current = true;
    }

    changeValue.current = value;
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

  const onNoOfPassengerChange = (option: any) => {
    if (selectedNoOFPassenger.current === option.name) {
    } else {
      addFieldToData(option.name, selectedNoOFPassenger);
    }
  };

  const onNoOfDoorsChange = (option: any) => {
    if (selectedNumberOfDoors.current === option.name) {
    } else {
      addFieldToData(option.name, selectedNumberOfDoors);
    }
  };

  const onFeatureItemPressed = useCallback(
    (value) => {
      let selectedOptions = '';

      features.map((item: any) => {
        if (value.type === item.type && item.name === value.name) {
          item.checked = !item.checked;
        }

        if (item.checked && value.type === item.type) {
          selectedOptions += item.name + ',';
        }

        return item;
      });

      selectedOptions = selectedOptions.substring(
        0,
        selectedOptions.length - 1
      );

      let data: any = {};

      if (value.type === VEHICLE_FIELDS.tech) {
        data[VEHICLE_FIELDS.tech] = selectedOptions;
      } else if (value.type === VEHICLE_FIELDS.safety) {
        data[VEHICLE_FIELDS.safety] = selectedOptions;
      } else if (value.type === VEHICLE_FIELDS.entertainment) {
        data[VEHICLE_FIELDS.entertainment] = selectedOptions;
      } else if (value.type === VEHICLE_FIELDS.comfort) {
        data[VEHICLE_FIELDS.comfort] = selectedOptions;
      } else if (value.type === VEHICLE_FIELDS.utility) {
        data[VEHICLE_FIELDS.utility] = selectedOptions;
      }

      let newFeatures = {
        ...selectedFeatures.current,
        ...data,
      };

      selectedFeatures.current = newFeatures;
      isDataChanged.current = true;
    },

    [features]
  );

  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={addVehicleStepLoading2 || getVehicleMetaDataLoading}
      />

      <Header
        title={'Features'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        text={headerUser.text}
        onBackPress={onGoBack}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        ref={scrollRef}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled>
        <View style={styles.data}>
          <VehicleBodyTypes
            list={bodyType}
            onItemPressed={onBodyTypeItemPressed}
          />
          <View style={styles?.viewOfDoorsAndPassengr}>
            <AddVehiclePicker
              currentOpenPicker={currentOpenPicker}
              setcurrentOpenPicker={setcurrentOpenPicker}
              value={selectedNoOFPassenger.current}
              equal
              pickerWithRowShow
              title={PICKER_TITLES.NO_OF_PASSENGERS}
              options={numberOfPassengers}
              onOptionSelect={onNoOfPassengerChange}
            />

            <AddVehiclePicker
              currentOpenPicker={currentOpenPicker}
              setcurrentOpenPicker={setcurrentOpenPicker}
              value={selectedNumberOfDoors.current}
              equal
              pickerWithRowShow
              title={PICKER_TITLES.NO_OF_DOORS}
              options={numOfDoors}
              onOptionSelect={onNoOfDoorsChange}
            />
          </View>

          <AddVehicleCheckBoxList
            titlePosition={'Left'}
            style={styles.featuresContainer}
            list={features}
            title={'HighLight Features'}
            onItemPressed={onFeatureItemPressed}
          />
        </View>

        <PaginationSlider type={2} numberOfDots={7} disabled />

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
    backgroundColor: Colors.blackLight,
  },
  data: {
    paddingHorizontal: '5%',
  },

  featuresContainer: {
    marginTop: responsiveHeight(8),
    marginBottom: responsiveHeight(8),
  },
  viewOfDoorsAndPassengr: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 100,
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddVehicleStep2Features;
