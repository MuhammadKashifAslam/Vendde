import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {StyleSheet, View, ScrollView} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Button, GradientButton, Header, Modal} from '..';
import {
  Driver_Licence_List,
  FONT_SIZE,
  IOS,
  PermissionRequest,
} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import CameraModal from '../../Containers/CameraModal/CameraModal';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {checkPermission, isImageLocal} from '../../Utilities';
import {ImageBackground} from '../../Components';

export interface Props {
  closeModal(): void;
  onCardPressed(frontCard: boolean): void;
  getLicenseImage(image: any, type: any): void;
  type: 'WithoutScanner' | 'Settings' | 'Default';
  frontImage: any;
  backImage: any;
  isAllowCrop: any;
}

const UploadLicenceModal: React.FC<Props> = ({
  closeModal,
  onCardPressed,
  getLicenseImage,
  frontImage,
  backImage,
  type,
  isAllowCrop,
}) => {
  const [currentImage, setcurrentImage] = useState(0);
  const [showMainModal, setshowMainModal] = useState(false);

  const [showCameraModal, setshowCameraModal] = useState(false);
  const [driverLicence, setdriverLicence] = useState(
    cloneDeep(Driver_Licence_List)
  );
  const dispatch = useDispatch();

  const licence = (isFront, onPress, img) => {
    return (
      <ImageBackground
        loaderType="ActivityIndicator"
        style={styles.carView}
        source={
          driverLicence[isFront ? 0 : 1].image
            ? {uri: driverLicence[isFront ? 0 : 1].image.uri}
            : img
        }>
        <Button
          onPress={onPress}
          style={[
            styles.uploadWrapper,

            driverLicence[isFront ? 0 : 1].image && styles.removeButton,
          ]}
          title={
            driverLicence[isFront ? 0 : 1].image
              ? 'Remove'
              : isFront
              ? 'Upload Front'
              : 'Upload Back'
          }
          titleStyle={styles.licenceText}
        />
      </ImageBackground>
    );
  };

  const onLicensePressed = (ind) => {
    const openModal = () => {
      if (driverLicence[ind].image) {
        const newArr = driverLicence.map((item, index) => {
          if (index === ind) {
            item.image = null;
          }

          return item;
        });

        setdriverLicence([...newArr]);
        if (ind === 0) {
          dispatch(UserActions.removeLicenseImagesRequest(1));
        } else {
          dispatch(UserActions.removeLicenseImagesRequest(2));
        }

        return;
      }
      setshowMainModal(true);
      setshowCameraModal(true);
    };

    checkPermission(PermissionRequest.CAMERA, openModal);
  };

  const onFrontLicensePressed = () => {
    onLicensePressed(0);
    setcurrentImage(0);
  };
  const onBackLicensePressed = () => {
    onLicensePressed(1);
    setcurrentImage(1);
  };

  const closeMainModal = () => {
    setshowMainModal(false);
  };

  const onCloseCameraModal = (list) => {
    if (list) {
      if (isImageLocal(list[currentImage]?.image?.uri)) {
        getLicenseImage(
          list[currentImage]?.image,
          list[currentImage]?.imageType
        );
      }
    }

    setshowCameraModal(false);
    setTimeout(closeMainModal, 1);
  };

  useEffect(() => {
    if (frontImage) {
      let data = driverLicence;
      data[0].image = frontImage;

      setdriverLicence([...data]);
    }

    if (backImage) {
      let data = driverLicence;
      data[1].image = backImage;

      setdriverLicence([...data]);
    }
  }, []);

  const getResponseFromModal = (index, list) => {
    // setcurrentImage(index);

    if (isImageLocal(driverLicence[currentImage]?.image?.uri)) {
      getLicenseImage(
        driverLicence[currentImage]?.image,
        driverLicence[currentImage]?.imageType
      );
    }

    //onFrontImageGet(list[0]?.image);

    closeMainModal();
  };

  return (
    <View style={styles.container}>
      <Header
        title={"Upload Driver's Licence"}
        style={styles.header}
        translucent
        onBackPress={closeModal}
      />
      <ScrollView>
        {licence(true, onFrontLicensePressed, Images.Driving_License)}

        {licence(false, onBackLicensePressed, Images.document2)}

        <GradientButton
          style={styles.saveButton}
          titleStyle={styles.titleStyle}
          onPress={type === 'WithoutScanner' ? closeModal : onCardPressed}
          title={type === 'WithoutScanner' ? 'Done' : 'Scan Back Barcode'}
        />

        <Modal closeModal={closeMainModal} visible={showMainModal}>
          {showCameraModal && (
            <CameraModal
              isAllowCrop={isAllowCrop}
              carOverLays={driverLicence}
              closeModal={onCloseCameraModal}
              modalType={'Documents'}
              responseBack={getResponseFromModal}
              dontShowAlert
              currentImage={currentImage}
              changeLens={true}
            />
          )}
        </Modal>
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
    // justifyContent: 'space-between',
    paddingBottom: responsiveFontSize(2.5),
  },
  header: {
    marginBottom: '8%',
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    width: '90%',
    height: responsiveHeight(8),
    alignSelf: 'center',
  },
  titleStyle: {
    marginVertical: responsiveFontSize(2),
  },
  carView: {
    height: responsiveFontSize(25),
    alignSelf: 'center',
    justifyContent: 'flex-end',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors?.optionsView,
    ...BORDERRADIUS,
    borderRadius: responsiveFontSize(1),
    overflow: 'hidden',
    width: responsiveWidth(90),
    alignItems: 'center',
    marginVertical: responsiveFontSize(2),
  },
  licence: {
    width: responsiveWidth(90),
    alignSelf: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  licenceText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
  uploadWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    width: '100%',

    borderRadius: responsiveFontSize(1),
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,

    backgroundColor: 'rgba(82, 82, 82, 0.7)',
    // paddingVertical: '4%',
  },
  removeButton: {
    backgroundColor: 'rgba(82, 82, 82, 0.7)',
  },
});

export default UploadLicenceModal;
