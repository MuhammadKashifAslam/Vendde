import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  AppState,
  Image as RNImage,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import RNFS from 'react-native-fs';
import ImagePicker from 'react-native-image-crop-picker';
import ImageResizer from 'react-native-image-resizer';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {CameraLens, CrossButton, Image, Slider} from '../../Components';
import AddVehicleList from '../../Components/AddVehicleList/AddVehicleList';
import {
  CameraModalType,
  DummyBase64URl,
  dummyImageUrl,
  FONT_SIZE,
  IOS,
} from '../../Constants';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {Colors, Fonts, Images} from '../../Themes';
import {catchError} from '../../Utilities';

import {
  Camera,
  CameraDeviceFormat,
  sortFormats,
  TakePhotoOptions,
  useCameraDevices,
} from 'react-native-vision-camera';

export interface Props {
  closeModal?(): void;
  currentImage?: number;
  selectedImage?: string;

  carOverLays?: any;
  responseBack?(item?: any, list?: any): void;
  modalType?: 'Documents' | 'SimpleImage' | 'Damage' | 'Chat';
  getExtraImage?(image: any): void;
  dontShowAlert?: boolean;
  isAllowCrop?: any;
  getPhoto?(photo): void;
  changeLens: Boolean;
}
const CameraModal: React.FC<Props> = ({
  closeModal,
  currentImage,
  carOverLays,
  responseBack,
  modalType,
  getExtraImage,
  dontShowAlert,
  isAllowCrop,
  getPhoto,
  selectedImage,
  changeLens,
}) => {
  const currentImageItem = carOverLays[currentImage] || {};

  // return <View></View>;
  const [isBackground, setisBackground] = useState(false);
  const safeAreaStyle = useSafeAreaStyle({
    marginTop: IOS ? useSafeAreaInsets().top : 0,
    ...styles.flatListWrapper,
  });

  const allowCapture = useRef(true);
  const camera = useRef<Camera>(null);
  const [takeAgain, settakeAgain]: any = useState(false);
  const [isFlashOn, setisFlashOn]: any = useState(false);
  const [cameraTest, setcameraTest] = useState(null);
  const [cameraPosition, setCameraPosition]: any = useState<'front' | 'back'>(
    'back'
  );

  const devices = useCameraDevices(cameraTest);
  const device = devices[cameraPosition];
  const resizeImage = (data) =>
    new Promise((resolve, reject) => {
      ImageResizer.createResizedImage(
        'file://' + data?.path,

        1000,

        1000,

        'PNG',

        100,

        90
      )

        .then(async (response) => {
          data = {
            ...data,

            uri: response?.uri,
          };

          resolve(data);
        })

        .catch(() => {
          resolve(data);
        });
    });
  const formats = useMemo<CameraDeviceFormat[]>(() => {
    if (device?.formats == null) return [];
    return device.formats.sort(sortFormats);
  }, [device?.formats]);
  // const [frameProcessor, barcodes] = useScanBarcodes([
  //   BarcodeFormat.ALL_FORMATS,
  // ]);
  // const [barcode, setBarcode] = useState('');
  // const [isScanned, setIsScanned] = useState(false);

  const [permissons, setPermissons]: any = useState(false);

  const options = useMemo<TakePhotoOptions>(
    () => ({
      quality: 0.5,
      orientation: IOS ? 'landscapeRight' : 'landscapeRight',
      fixOrientation: true,
      forceUpOrientation: true,
      base64: false,
      enableAutoRedEyeReduction: true,
      height: 1500,
      width: 1500,
      flash: isFlashOn ? 'on' : 'off',
      // flash: isFlashOn,
    }),
    [isFlashOn]
  );

  const getPermissons = async () => {
    const cameraPermission = await Camera?.getCameraPermissionStatus();
    if (cameraPermission === 'authorized') {
      setPermissons(true);
    }
  };

  // const toggleActiveState = async () => {
  //   __DEV__ && console.log(JSON.stringify(barcodes, null, 8));
  //   if (barcodes && barcodes.length > 0 && isScanned === false) {
  //     setIsScanned(true);
  //     // setBarcode('');
  //     barcodes.forEach(async (scannedBarcode: any) => {
  //       if (scannedBarcode.rawValue !== '') {
  //         __DEV__ &&
  //           console.log(JSON.stringify(scannedBarcode.rawValue, null, 8));
  //         setBarcode(scannedBarcode.rawValue);
  //         // Alert.alert(barcode);
  //       }
  //     });
  //   }
  // };
  // useEffect(() => {
  //   toggleActiveState();
  //   return () => {
  //     barcodes;
  //   };
  // }, [barcodes]);

  useEffect(() => {
    getPermissons();
  }, []);

  const getImage = async () => {
    try {
      let data =
        __DEV__ && IOS
          ? await getDummyImage()
          : await camera?.current.takePhoto(options);
      data = getImageName(data);

      return {
        success: true,
        image: data,
      };
    } catch (e) {
      return {
        success: false,
        image: null,
      };
    }
  };

  const getImageName = (data) => {
    delete data.base64;
    delete data.height;
    delete data.width;
    delete data.isRawPhoto;
    delete data.metadata;
    delete data.Exif;
    delete data.pictureOrientation;
    delete data.deviceOrientation;
    let uri = data?.path;
    uri = uri.split('/');
    let name = uri[uri.length - 1];
    data.name = name.split('.')[0];
    data.type = name.split('.')[1];
    data.uri = 'file://' + data?.path;
    delete data.path;
    return data;
  };

  const cropDocument = (data) =>
    new Promise((resolve, reject) => {
      ImagePicker.openCropper({
        path: data?.uri,
        width: responsiveWidth(1000),
        height: responsiveHeight(450),
        freeStyleCropEnabled: true,
        compressImageMaxWidth: responsiveWidth(500),
        compressImageMaxHeight: responsiveHeight(500),
      })
        .then((image) => {
          resolve(image?.path ? {...data, uri: image?.path} : image?.mime);
        })
        .catch((err) => {
          reject(err);
        });
    });
  const getDummyImage = async () => {
    const writePath = `${RNFS.DocumentDirectoryPath}/dummy.png`;
    RNFS.writeFile(writePath, dummyImageUrl, 'base64').then((res) => {});
    return {path: writePath};
  };
  const takePicture = async () => {
    if (!allowCapture.current) {
      console.log(JSON.stringify('wait image is being captured', null, 8));
      return;
    }

    if (modalType === CameraModalType.damage) {
      allowCapture.current = false;
      let res = await getImage();

      if (res.success) {
        getExtraImage(res.image);
      } else {
        getExtraImage(null);
      }
      allowCapture.current = true;
      return;
    }

    try {
      allowCapture.current = false;
      let data =
        __DEV__ && IOS
          ? await getDummyImage()
          : await camera?.current.takePhoto(options);

      //

      data = getImageName(data);
      if (isAllowCrop) {
        data = await resizeImage(data);
        data = await cropDocument(data);

        data = {
          ...data,
          uri: CameraModalType.chat ? 'file://' + data?.uri : data?.uri,
        };

        modalType === CameraModalType.chat && getPhoto(data);
      }

      let val =
        modalType === CameraModalType.documents
          ? carOverLays.length
          : carOverLays.length;

      if (currentImage < val) {
        const newArr = carOverLays.map((item, index) => {
          if (index === currentImage) {
            item.image = data;
          }

          return item;
        });

        let goToIndex = currentImage;

        for (let i = currentImage + 1; i < carOverLays.length; i++) {
          if (carOverLays[i].placeHolder && carOverLays[i].image === null) {
            goToIndex = i;
            break;
          }
        }

        if (goToIndex === currentImage) {
          let emptyImageIndex = -1;

          carOverLays.forEach((item, index) => {
            item.image === null ? (emptyImageIndex = index) : null;
          });

          if (emptyImageIndex !== -1) {
            responseBack(emptyImageIndex, newArr);
          } else {
            true || dontShowAlert ? null : catchError('Captured All Images');
            allowCapture.current = true;
            closeModal(newArr);
          }
          allowCapture.current = true;

          return;
        }

        responseBack(goToIndex, newArr);
        allowCapture.current = true;
      } else {
        let emptyImageIndex = -1;

        carOverLays.forEach((item, index) => {
          item.image === null ? (emptyImageIndex = index) : null;
        });

        const newArr = carOverLays.map((item, index) => {
          if (index === currentImage) {
            item.image = data;
          }

          return item;
        });

        if (emptyImageIndex !== -1) {
          responseBack(emptyImageIndex, newArr);
        } else {
          true || dontShowAlert ? null : catchError('Captured All Images');
          closeModal();
        }
      }
      allowCapture.current = true;
    } catch (e) {
      console.log(e);
      allowCapture.current = true;
    }
  };

  const onItemPress = (index) => {
    responseBack(index, 0);
  };

  const captureIcon = () => {
    return (
      <View>
        {changeLens ? <CameraLens onPress={(x) => setcameraTest(x)} /> : null}
        <TouchableOpacity onPress={takePicture} style={styles.capture}>
          <FastImage
            style={styles.captureIcon}
            resizeMethod={'scale'}
            resizeMode={'stretch'}
            source={Images.cameraCaptureIcon}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const retakeIcon = () => {
    const onPress = () => {
      settakeAgain(true);
    };
    return (
      <TouchableOpacity onPress={onPress} style={styles.capture}>
        <RNImage
          style={styles.retakeIcon}
          resizeMethod={'scale'}
          resizeMode={'stretch'}
          source={Images.update}
        />
      </TouchableOpacity>
    );
  };

  const onFlashPressed = () => {
    setisFlashOn((p) => !p);
  };

  const flashIcon = useCallback(() => {
    return (
      <TouchableOpacity onPress={onFlashPressed} style={styles.flash}>
        <RNImage
          style={styles.flashIcon}
          resizeMethod={'scale'}
          resizeMode={'stretch'}
          source={isFlashOn ? Images.flashOn : Images.flashOff}
        />
      </TouchableOpacity>
    );
  }, [isFlashOn]);

  useEffect(() => {
    if (
      (modalType === CameraModalType.damage ||
        modalType === CameraModalType?.chat) &&
      !selectedImage
    ) {
      settakeAgain(true);
      return;
    }

    settakeAgain(false);
  }, [currentImage]);

  const onCloseButton = () => {
    closeModal();
  };

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') {
        setisBackground(false);
      } else {
        setisBackground(true);
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const isBottomSliderVisible = (showVehicles) => {
    let response = false;

    if (showVehicles && modalType === CameraModalType.documents) {
      return false;
    }

    if (
      modalType === CameraModalType.simpleImage ||
      modalType === CameraModalType.documents
    ) {
      response = true;
    } else {
      response = false;
    }
    return response;
    // modalType === CameraModalType.chat ||
    // modalType === CameraModalType.documents
  };
  const showFlash = useCallback(() => {
    // Note
    //Don't change any condition here without testing in all modules
    //chat
    //damage images
    //23 images (with or without images)
    //extra images (with or without images)
    //Documents images (add and view both)
    //License images front back

    const image = currentImageItem?.image;

    if (selectedImage && !takeAgain) {
      return false;
    }

    if (!image && !takeAgain) {
      return true;
    }
    if (image) {
      if (takeAgain) {
        return true;
      } else {
        //TODO:
        return false;
      }
    } else {
      return true;
    }
  }, [currentImage, takeAgain]);

  const horizontalText = () => {
    return (
      <View style={styles.signHorizontalWrapper}>
        <Text style={styles.signHorizontalText}>CAPTURE HORIZONTALLY</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.black}
        barStyle={'light-content'}
        translucent
      />

      <View style={styles.inContainer}>
        {isBottomSliderVisible(true) ? (
          <View style={styles.inContainerLeft}>
            <AddVehicleList
              style={safeAreaStyle}
              onPress={onItemPress}
              numColumns={1}
              scrollEnabled={true}
              currentIndex={currentImage}
              list={carOverLays}
            />
          </View>
        ) : null}
        <View
          style={[
            styles.inContainerRight,
            isBottomSliderVisible() && styles.cameraHeight,
          ]}>
          {!isBackground && device !== undefined && permissons ? (
            <Camera
              // frameProcessor={frameProcessor}
              // isMultiCam={true}
              ref={camera}
              photo={true}
              style={styles.camera}
              device={device}
              frameProcessorFps={1}
              orientation={'landscapeRight'}
              enableZoomGesture={true}
              isActive={showFlash()}
              hdr={true}
              focusable={true}
            />
          ) : null}
          {modalType === CameraModalType.chat ||
          modalType === CameraModalType.damage
            ? horizontalText()
            : null}

          {modalType === CameraModalType.simpleImage ||
          modalType === CameraModalType.documents ? (
            <>
              <View style={styles.inCameraView}>
                {modalType === CameraModalType.chat ||
                modalType === CameraModalType.documents ? (
                  <View style={styles.documentTextWrapper}>
                    <Text style={styles.documentText}>
                      {currentImageItem?.heading}
                    </Text>
                  </View>
                ) : null}

                {currentImageItem?.image && !takeAgain ? (
                  <View style={styles.bigImageOnCameraContainer}>
                    <Image
                      style={styles.bigImageCaptured}
                      resizeMode={'cover'}
                      source={{uri: currentImageItem?.image?.uri}}
                    />
                  </View>
                ) : (
                  <View style={styles.bigImageOnCameraContainer}>
                    <RNImage
                      style={styles.bigImageOnCamera}
                      resizeMode={'contain'}
                      source={currentImageItem?.placeHolder}
                    />
                  </View>
                )}
              </View>
            </>
          ) : modalType === CameraModalType.damage ? (
            <>
              {selectedImage && !takeAgain ? (
                <View style={styles.selectedImageView}>
                  <Image
                    style={styles.selectedImage}
                    resizeMode={'cover'}
                    source={{uri: selectedImage?.image?.uri}}
                  />
                </View>
              ) : null}
            </>
          ) : null}

          <View style={styles.buttonWrapper}>
            {showFlash() ? captureIcon() : retakeIcon()}
            {showFlash() ? flashIcon() : null}
          </View>
        </View>
      </View>

      {isBottomSliderVisible() ? (
        <Slider
          modalType={modalType}
          imageNumber={currentImage + 1}
          data={currentImageItem}
        />
      ) : null}

      <CrossButton style={styles.crossButtonStyle} onPress={onCloseButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    backgroundColor: Colors.black,
  },

  inContainer: {
    flexDirection: 'row',
    flex: 1,
  },

  inContainerLeft: {
    width: responsiveWidth(25),
    height: responsiveHeight(81),
  },

  inContainerRight: {
    width: responsiveWidth(75),
    //overflow: 'hidden',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  camera: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cameraHeight: {
    height: responsiveHeight(81),
  },
  barcodeTextURL: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },

  inCameraView: {
    flexDirection: 'row',
    height: responsiveHeight(81),
  },

  flash: {
    alignSelf: 'center',
    position: 'absolute',

    transform: [{rotateZ: '90deg'}],
    right: responsiveWidth(5),
  },

  capture: {
    padding: responsiveFontSize(1),
    alignSelf: 'center',
  },
  showIconAtBottom: {
    bottom: responsiveHeight(5),
  },

  captureIcon: {
    height: responsiveFontSize(9),
    width: responsiveFontSize(9),

    tintColor: Colors.white,
  },

  retakeIcon: {
    height: responsiveFontSize(7),
    width: responsiveFontSize(7),
    tintColor: Colors.white,
  },

  flashIcon: {
    height: responsiveFontSize(2.5),
    width: responsiveFontSize(2.5),
    padding: responsiveFontSize(2),
    tintColor: Colors.white,
  },
  crossButtonStyle: {
    ...(IOS ? {marginTop: responsiveHeight(5)} : null),
    position: 'absolute',
    marginRight: 0,
    top: 0,
    right: 0,
  },

  documentTextWrapper: {
    justifyContent: 'center',
    backgroundColor: 'rgba(31, 31, 31, 0.5)',
    width: responsiveWidth(12),
    marginRight: '5%',
  },
  documentText: {
    transform: [{rotateZ: '90deg'}],
    width: responsiveHeight(82),
    alignSelf: 'center',
    textAlign: 'center',
    color: Colors.white,

    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
  },
  flatListWrapper: {
    backgroundColor: 'rgba(31, 31, 31, 0.5)',
    width: responsiveWidth(25),
  },
  bigImageOnCameraContainer: {
    overflow: 'hidden',
    width: responsiveWidth(75),
    justifyContent: 'center',
    // alignItems: 'flex-start', shahzeb
    alignItems: 'center',
  },

  bigImageCaptured: {
    width: responsiveHeight(85),
    height: responsiveWidth(75),
    transform: [{rotateZ: '90deg'}],
  },
  buttonWrapper: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    paddingHorizontal: '5%',
    position: 'absolute',
    bottom: responsiveHeight(2),
  },
  selectedImageView: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    marginTop: '29.099%',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  selectedImage: {
    alignSelf: 'center',
    width: '100%',
    height: '100%',
  },

  bigImageOnCamera: {
    alignSelf: 'center',
    width: responsiveHeight(60),
    height: responsiveWidth(65),
    opacity: 0.25,
    transform: [{rotateZ: '90deg'}],
  },

  signHorizontalWrapper: {
    width: responsiveWidth(10),
    justifyContent: 'center',
    height: '100%',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    backgroundColor: 'rgba(52, 52, 52, 0.5)',
  },
  signHorizontalText: {
    width: responsiveWidth(70),
    alignSelf: 'center',
    textAlign: 'center',
    color: Colors.white,
    fontFamily: Fonts.bold,
    transform: [{rotateZ: '90deg'}],
    fontSize: FONT_SIZE.medium,
  },
});

export default CameraModal;
