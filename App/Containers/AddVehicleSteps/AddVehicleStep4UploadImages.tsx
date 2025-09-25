import React, {useCallback, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  getCreationProgressValue,
  getHeaderUser,
  getIsCompletedValue,
  onCrossPressed,
} from '.';
import {
  AddVehicleList,
  ConfirmationModal,
  Header,
  Loader,
  MiddleText,
  Modal,
  NavigationButton,
  PaginationSlider,
} from '../../Components';
import {
  CameraModalType,
  Flow_Type,
  PermissionRequest,
  Toast_Types,
} from '../../Constants';
import {CategoryActions, VehicleActions} from '../../Constants/ActionNames';
import {Car_OverLays} from '../../Constants/MetaData';
import {useAddPreviousScreenInStack} from '../../CustomHooks';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {PICKERBORDERRADIUS} from '../../Themes/Helpers';
import {
  catchError,
  checkPermission,
  cloneDeep,
  removeNullFields,
} from '../../Utilities';
import CameraModal from '../CameraModal/CameraModal';

const AddvehicleStep4UploadImages = ({navigation, route}: any) => {
  const flowType = route?.params?.flowType;
  const addLastScreen = useAddPreviousScreenInStack();
  const callApiToGetImages = useRef(false);

  const isDataChanged = useRef(false);
  const dispatch = useDispatch();

  // const pipeLineOverViewDetails = useSelector(
  //   (state: IState) => state?.pipeline?.pipeLineOverViewDetails
  // );
  const user = useSelector((state: IState) => state?.user?.user);

  const vehicle_Data = useSelector(
    (state: IState) => state?.vehicle?.vehicle_Data
  );
  const carOverLaysGlobal = useSelector(
    (state: IState) => state?.vehicle?.carOverLaysGlobal
  );
  const addVehicleStepLoading4 = useSelector(
    (state: IState) => state?.vehicle?.addVehicleStep?.loading4
  );
  const addVehicleFrom = useSelector(
    (state: IState) => state?.vehicle?.addVehicleFrom
  );
  const isReviewVehicle = useSelector(
    (state: IState) => state.vehicle.isReviewVehicle
  );

  const garageVehicleImages = useSelector(
    (state: IState) => state?.category?.garageVehicleImages
  );

  const selectedPipeLine: any = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const [visible, setVisible]: any = useState(false);

  const [modalType, setmodalType]: any = useState('SimpleImage');
  const [carOverLays, setcarOverLays]: any = useState(cloneDeep(Car_OverLays));

  const [currentImage, setcurrentImage]: any = useState(0);
  const [showCameraModal, setshowCameraModal]: any = useState(false);
  const [extraPhotos, setextraPhotos]: any = useState([{addButton: true}]);

  const [selectedExtraImage, setselectedExtraImage]: any = useState(null);

  const headerUser: any = useRef(
    getHeaderUser(flowType, user, selectedPipeLine?.dealerId)
  ).current;

  // const [uploadedImagesCount, setuploadedImagesCount] = useState(0);
  const [rerenderScreen, setrerenderScreen] = useState(false);
  const uploadedImagesCount = useRef(0);
  const [uploadingImagesLength, setuploadingImagesLength] = useState(0);

  const closeModal = (array = []) => {
    if (array && array?.length) {
      setcarOverLays(array);
      isDataChanged.current = true;
    }

    setshowCameraModal(false);
    setselectedExtraImage(null);

    setTimeout(() => {
      setmodalType(CameraModalType.simpleImage);
    }, 100);
  };

  const onSimpleImagePress = useCallback(
    (index) => {
      const openModal = () => {
        setcurrentImage(index);
        setshowCameraModal(true);
      };

      checkPermission(PermissionRequest.CAMERA, openModal);
    },

    []
  );

  const onExtraImagePressed = useCallback(
    (index) => {
      const openModal = () => {
        let extraImage = extraPhotos[index];

        if (extraImage?.image?.type) {
          setselectedExtraImage(extraPhotos[index]);
          setcurrentImage(index);
          setmodalType(CameraModalType.damage);

          setTimeout(() => {
            setshowCameraModal(true);
          }, 100);
        }
      };

      checkPermission(PermissionRequest.CAMERA, openModal);
    },

    [extraPhotos]
  );

  const getResponseFromModal = (index: any, list: any) => {
    if (list) {
      setcarOverLays(list);
      isDataChanged.current = true;
    }
    setcurrentImage(index);
  };
  const getExtraImage = (image: any) => {
    let img = {
      image: image,
      angle: -1,
    };

    let newList: any = [...extraPhotos];

    let isLastImage = false;

    if (newList?.length >= 7) {
      isLastImage = true;
    }

    let updateIt = currentImage < newList?.length;

    if (newList.length) {
      newList.splice(
        updateIt ? currentImage : newList.length - 1,
        updateIt || isLastImage ? 1 : 0,
        img
      );
    } else {
      newList.push(img);
    }

    setextraPhotos(newList);
    isDataChanged.current = true;
    closeModal();
  };

  const onExtraImageAddPress = useCallback(() => {
    const openModal = () => {
      setmodalType(CameraModalType.damage);
      setshowCameraModal(true);
      setcurrentImage(extraPhotos?.length);
    };

    checkPermission(PermissionRequest.CAMERA, openModal);
  }, [extraPhotos]);

  const closeListingModal = () => {
    setVisible(false);
  };

  const goToNextScreen = () => {
    let allImages = [...cloneDeep(carOverLays)];

    if (allImages?.length === 0) {
      catchError('Please add all images', Toast_Types.error);
      return;
    }

    const imageAdded = allImages?.find((item) => {
      return item?.image;
    });

    if (!imageAdded) {
      catchError('Please add atleast one images', Toast_Types.error);
      return;
    }

    let extraImages = cloneDeep(extraPhotos);

    if (extraImages && extraImages?.length < 7) {
      extraImages.pop();
    }

    allImages = [...allImages, ...extraImages];

    // if ([Flow_Type.editVehice, undefined, null, ''].includes(flowType)) {
    //   //member

    //   const haveImage = carOverLays?.find((item, index) => {
    //     return item?.image;
    //   });

    //   if (!haveImage) {
    //     catchError('Please add atleast one images', Toast_Types.error);
    //     return;
    //   }

    //   // for (const item of carOverLays) {
    //   //   if (!item.image) {
    //   //     catchError('Please add all images', Toast_Types.error);
    //   //     return;
    //   //   }
    //   //   index++;
    //   // }
    // } else {
    //   //venddor //venddealer

    //   for (const item of carOverLays) {
    //     if (!item.image) {
    //       catchError('Please add all images', Toast_Types.error);
    //       return;
    //     }
    //     index++;
    //   }
    // }

    let data = {
      ...vehicle_Data,
      vin: vehicle_Data.vin?.toUpperCase(),
      year: vehicle_Data.year,
      estimatedPrice: vehicle_Data.estimatedPrice,
      makeId: vehicle_Data.makeId,
      modelId: vehicle_Data.modelId,
      trimId: vehicle_Data.trimId,
      subTrimId: vehicle_Data.subTrimId,
      milage: vehicle_Data.milage,
      milageUnit: vehicle_Data.milageUnit,
      displacement: vehicle_Data.displacement,
      cylinders: vehicle_Data.cylinders,
      doors: vehicle_Data.doors,
      passengers: vehicle_Data.passengers,
      fuelType: vehicle_Data.fuelType,
      bodyType: vehicle_Data.bodyType,
      driveType: vehicle_Data.driveType,
      transmissionType: vehicle_Data.transmissionType,
      exteriorColor: vehicle_Data.exteriorColor,
      interiorColor: vehicle_Data.interiorColor,
      tech: vehicle_Data.tech,
      isCompleted: getIsCompletedValue(flowType, vehicle_Data, 0),
      creationProgress: getCreationProgressValue(
        vehicle_Data?.creationProgress,
        5,
        flowType
      ),
      garageId: vehicle_Data.garageId,
    };

    data = removeNullFields(data);

    if (isDataChanged.current) {
      dispatch(VehicleActions.addVehicleField(data));
    }

    dispatch(VehicleActions.getDamageDeclarationByGarageIdSuccess(null));

    //pop to remove add button from list

    let payLoad = {
      garageImages: allImages,
      vehicleData: data,
      screen: getNextScreenName(),
      uploadingProgress: uploadingProgress,
      ...(flowType === Flow_Type.pipeLine ? {flowType: flowType} : null),
    };

    if (isDataChanged.current) {
      dispatch(VehicleActions.uploadGarageImagesRequest(payLoad));
    } else {
      navigation.navigate(ROUTE.VehicleModal, {
        screen: getNextScreenName(),
        params: {flowType: flowType},
      });
    }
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
      ? ROUTE.ReviewValuationStep5DamageDeclaration
      : ROUTE.AddVehicleStep5DamageDeclaration;
  };

  useEffect(() => {
    if (!flowType) {
      dispatch(CategoryActions.fetchGarageCarDetailSuccess([]));
      return;
    }

    //&& carOverLaysGlobal?.length >= 23
    if (carOverLaysGlobal?.length) {
      let listLength = carOverLays?.length;
      let newArr = cloneDeep(carOverLaysGlobal);

      newArr = newArr?.sort((firstImage: any, secondImage: any) => {
        if (firstImage.angle !== -1) {
          if (firstImage.angle > secondImage?.angle) {
            return 1;
          } else {
            return -1;
          }
        } else {
          return -1;
        }
      });

      let extra: any[] = [];

      newArr = newArr?.filter((item: any) => {
        if (item.angle === -1) {
          extra.push(item);
          return false;
        }
        return true;
      });

      newArr = carOverLays?.map((item: any, index: number) => {
        if (index < listLength) {
          const found = newArr.find((uploadedImageItem: any) => {
            return uploadedImageItem?.angle === item?.angle;
          });

          if (found) {
            let image = {
              uri: found?.path || found?.uri || found?.image?.uri,
            };

            if (image?.uri) {
              item.image = image;
            }
          } else {
          }

          return item;
        }

        if (index === listLength) {
          return item;
        }
      });

      if (newArr.length) {
        setcarOverLays([...newArr]);
      }
    } else {
      if (!callApiToGetImages.current) {
        dispatch(
          CategoryActions.fetchGarageCarDetailRequest(vehicle_Data?.garageId)
        );

        callApiToGetImages.current = true;
      }
    }

    let extraImages: any = [];
    let globalImages = cloneDeep(carOverLaysGlobal);
    globalImages.map((item: any, index: any) => {
      if (item.angle === -1) {
        let image = {
          uri: globalImages[index].path,
        };

        item.image = image;
        extraImages.push(item);
      }
    });

    if (extraImages && extraImages?.length < 7) {
      extraImages.push({addButton: true});
    }

    setextraPhotos([...extraImages]);
  }, [carOverLaysGlobal]);

  const uploadingProgress = (index, totalImages) => {
    let currentCount = uploadedImagesCount.current;

    uploadedImagesCount.current =
      currentCount >= totalImages ? 0 : currentCount + 1;
    setrerenderScreen((p) => !p);
    setuploadingImagesLength(totalImages);
  };

  useEffect(() => {
    addLastScreen(ROUTE.AddVehicleStep3TiresDeclaration, flowType);
    const unsubscribe = navigation.addListener('blur', () => {
      isDataChanged.current = false;

      uploadedImagesCount.current = 0;
      setuploadingImagesLength(0);
    });

    return unsubscribe;
  }, []);

  const goBack = useCallback(() => {
    if (!isDataChanged.current) {
      onCrossPressed(
        flowType,
        navigation,
        addVehicleFrom.data,
        dispatch,
        isReviewVehicle?.data
      );
    } else {
      setVisible(true);
    }
  }, []);

  const progressText = () => {
    return uploadedImagesCount.current
      ? {
          progress: (
            (uploadedImagesCount.current / uploadingImagesLength) *
            100
          ).toFixed(0),
        }
      : null;
  };

  return (
    <View style={styles.container}>
      <Header
        title={'Photos'}
        isNestedTitle={
          vehicle_Data?.year +
          ' ' +
          vehicle_Data?.makeName +
          ' ' +
          vehicle_Data?.modelName
        }
        muver={headerUser.data}
        text={headerUser.text}
        onBackPress={goBack}
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.inScroll}>
          <AddVehicleList
            title={'Please upload photos of your vehicle here.'}
            list={carOverLays}
            onPress={onSimpleImagePress}
          />

          <MiddleText
            size={1.8}
            style={styles.extraPhotosText}
            text={'Extra Photos (Accessories)'}
            isBold
            left
          />

          <AddVehicleList
            list={extraPhotos}
            onPress={onExtraImagePressed}
            onAddPress={onExtraImageAddPress}
          />
        </View>

        <PaginationSlider type={4} numberOfDots={7} disabled />

        <NavigationButton
          style={styles.navigationButton}
          onBackPressed={navigation.goBack}
          onNextPressed={goToNextScreen}
        />
      </ScrollView>

      <Modal closeModal={closeListingModal} visible={visible}>
        <ConfirmationModal
          closeModal={closeListingModal}
          onPressYes={navigation.goBack}
          subTitle={
            'By clicking YES, you agree that your garage Images will be no longer more.'
          }
          title={'Are you sure you want to Back?'}
        />
      </Modal>

      <Modal closeModal={closeModal} visible={showCameraModal}>
        <CameraModal
          carOverLays={carOverLays}
          closeModal={closeModal}
          modalType={modalType}
          currentImage={currentImage}
          selectedImage={selectedExtraImage}
          getExtraImage={getExtraImage}
          responseBack={getResponseFromModal}
          changeLens={true}

        />
      </Modal>
      <Loader
        text={progressText()}
        // loaderStyle={styles?.loaderStyle}
        type={addVehicleStepLoading4 ? 'progress' : 'Simple'}
        fullScreen
        loading={addVehicleStepLoading4 || garageVehicleImages?.loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: Colors.primary,
  },

  inScroll: {
    paddingBottom: responsiveHeight(5),
  },
  heading: {
    marginBottom: '4%',
    marginHorizontal: '6%',
  },

  extraPhotosText: {
    paddingLeft: '5%',
    marginTop: responsiveHeight(4),
    marginBottom: responsiveHeight(2),
    textTransform: 'capitalize',
  },
  loaderStyle: {
    backgroundColor: Colors?.loaderPrimary,
    ...PICKERBORDERRADIUS,
  },
  navigationButton: {backgroundColor: Colors.settingHeader},
});

export default AddvehicleStep4UploadImages;
