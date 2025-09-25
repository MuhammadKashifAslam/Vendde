import React, {useEffect, useRef, useState} from 'react';
import {
  Image as RNImage,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {DocumentUploadcard, FlipComponent} from '..';
import {Button, Header, MiddleText, Modal, Scandit} from '../../Components';
import {Flow_Type, FONT_SIZE, FunnelTypes, ICON_SIZE} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {Upload} from '../../Images/SVGIcons/SvgIcons';
//eslint-disable-next-line
import {IState} from '../../Models';
import {getDriverLicense} from '../../Sagas/VehicleSaga';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {removeNullFields} from '../../Utilities';
import DocumentCardWithStatus from '../TakeDocumentsPictures/DocumentCardWithStatus';
import CompleteAdditionalInfo from './CompleteAdditionalInfo';
import ConfirmLicenseDetails from './ConfirmLicenseDetails';
import UploadLicenceModal from './UploadLicenceModal';

export interface Props {
  type?: 'WithoutScanner' | 'Settings' | 'Default';
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  isLicense?: any;
  title?: string;
  style?: StyleProp<ViewStyle>;
  responseBack?(response: any): void;
  item: any;
  hideHeading?: boolean;
  smallDocument?: boolean;
  withStatus?: boolean;
  onPressDocument?(image: any): void;
  cardStyle?: StyleProp<ViewStyle>;
  fullItem?: any;
  flowType?: any | string;
  hideOptionalText?: boolean;
}

const UploadLicence: React.FC<Props> = ({
  type,
  containerStyle,
  disabled,
  isLicense,
  title,
  style,
  responseBack,
  hideHeading,
  item,
  smallDocument,
  withStatus,
  onPressDocument,
  cardStyle,
  fullItem,
  flowType,
  hideOptionalText,
}) => {
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state?.pipeline?.pipeLineDetailInProcess
  );

  const user = useSelector((state: IState) => state?.user?.user);

  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  const getLicenseFromEndpoint =
    item &&
    !(
      user?.userId === (item?.addedById || item?.member?.userId || item?.userId)
    );

  const dispatch = useDispatch();
  const [confirmDetailsModal, setconfirmDetailsModal]: any = useState(false);
  const [additionalInfo, setadditionalInfo]: any = useState(false);
  const [modalVisible, setmodalVisible]: any = useState(false);
  const [showCardModal, setshowCardModal]: any = useState(true);
  const [showScanditModal, setshowScanditModal]: any = useState(false);
  const [isLoading, setisLoading]: any = useState(false);
  const [side, setside]: any = useState(0);
  const [showFrontSide, setshowFrontSide]: any = useState(true);

  const [licenseFront, setlicenseFront]: any = useState({
    title: 'Driver’s License',
    sliderText: 'Capture Driver’s Licence',
    heading: 'Capture front of license',
    image: null,
    backUpload: true,
    placeHolder: Images.Driving_License,
    isMandatory: [
      Flow_Type.pipeLine,
      Flow_Type.inprocess,
      Flow_Type.funnel,
    ].includes(flowType)
      ? true
      : false,
  });

  const [licenseBack, setlicenseBack]: any = useState({
    placeHolder: Images.document2,
    title: 'Driver’s License',
    sliderText: 'Capture Driver’s Licence',
    heading: 'Capture Back of license',
    image: null,
    isMandatory: [
      Flow_Type.pipeLine,
      Flow_Type.inprocess,
      Flow_Type.funnel,
    ].includes(flowType)
      ? true
      : false,
  });

  const licenseData: any = useRef(null);
  const licenseData2: any = useRef(null);

  const closeModal = () => {
    setmodalVisible(false);
    setshowCardModal(false);
    setshowScanditModal(false);
    setconfirmDetailsModal(false);
    setadditionalInfo(false);
  };

  const openModal = () => {
    setmodalVisible(true);
    setshowCardModal(true);
  };

  const closeScanditModal = () => {
    setshowCardModal(true);
    setshowScanditModal(false);
  };

  const openScanditModal = () => {
    setshowScanditModal(true);
    setshowCardModal(false);
  };

  const onLicenceCapture = (value: any) => {
    licenseData.current = {...value};
    licenseData2.current = {...value};
    setshowScanditModal(false);
    setconfirmDetailsModal(true);
  };

  const onNoPress = () => {
    closeModal();
  };

  const onYesPress = async () => {
    let payload = {
      firstName: licenseData?.current?.First_Name,
      lastName: licenseData?.current?.Last_Name,
      middleName: licenseData?.current?.Middle_Name,

      phoneNumber: user?.phoneNumber,
      cellNumber: user?.cellNumber,
      // suffix: licenseData?.current?.suffix,

      dateOfBirth: licenseData?.current?.Date_of_Birth,

      drivingLicence: licenseData?.current?.DocumentNumber,

      gender: licenseData?.current?.gender,
      genderId: licenseData?.current?.gender === 'male' ? 1 : 2,
      // languageId: licenseData?.current?.languageId,
      // occupation: licenseData?.current?.occupation,

      // userSignature: licenseData?.current?.userSignature,
      sin: licenseData?.current?.sin,
    };

    payload = removeNullFields(payload);

    let userData = {...user, ...payload};

    setisLoading(true);

    setadditionalInfo(true);
    setconfirmDetailsModal(false);
    setisLoading(false);
    dispatch(UserActions.adduserdetailRequest(userData));
  };

  const getLicenseImage = (image: any, type: any) => {
    let data = type === 1 ? licenseFront : licenseBack;
    data = {
      ...data,
      image: image,
    };

    if (type === 1) {
      setlicenseFront(data);
    } else {
      setlicenseBack(data);
    }

    let uploadData = {
      image: image?.uri,
      type: type,
    };

    dispatch(UserActions.uploadImageRequest(uploadData));
  };

  useEffect(() => {
    if (isLicense) {
      let l = licenseFront;
      let image = {
        uri: isLicense,
      };
      l.image = image;
      setlicenseFront(l);
    } else {
      if (getLicenseFromEndpoint) {
        getLicense();
        return;
      }
      if (user?.licenseImageFront) {
        let l = licenseFront;
        let image = {
          uri: user?.licenseImageFront,
        };
        l.image = image;
        setlicenseFront(l);
      } else {
        let l = licenseFront;
        l.image = null;
        setlicenseFront(l);
      }
      if (user?.licenseImageBack) {
        let l = licenseBack;
        let image = {
          uri: user?.licenseImageBack,
        };
        l.image = image;
        setlicenseBack(l);
      } else {
        let l = licenseBack;

        l.image = null;
        setlicenseBack(l);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLicense, user]);

  const getLicense = async () => {
    let isTradaIn =
      // fullitem?.orderFunnel?.tradeInGarageId != null &&
      fullItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Purchase ||
      fullItem?.orderFunnel?.orderFunnelTypeId === FunnelTypes.Trade;

    // let data = {

    //   garageId: isTradaIn ? item?.orderFunnel?.tradeInGarageId : (item?.garageId || selectedPipeLine?.garageId),

    //   addedById: isTradaIn ? member.userId:item?.garageItem?.addedById||item?.addedById || item?.member?.userId || item?.userId,

    // };

    let data = {
      // garageId: item?.garageId || selectedPipeLine?.garageId,
      garageId: isTradaIn
        ? item?.orderFunnel?.tradeInGarageId
        : item?.garageId || selectedPipeLine?.garageId,
      addedById: isTradaIn
        ? pipeLineDetailInProcess?.data?.member?.userId || user?.userId
        : item?.addedById || item?.member?.userId || item?.userId,
    };
    if (!data?.garageId) {
      delete data?.garageId;
    }
    setisLoading(true);
    const response = await getDriverLicense(data);

    setlicenseFront({
      ...licenseFront,
      image: {
        uri: response?.result?.licenseImageFront,
      },
    });

    setlicenseBack({
      ...licenseBack,
      image: {
        uri: response?.result?.licenseImageBack,
      },
    });

    if (
      response?.result?.licenseImageBack &&
      response?.result?.licenseImageFront
    ) {
      responseBack &&
        responseBack({
          validated: true,
          message: 'Validated',
        });
    }

    if (!response?.result?.licenseImageBack) {
      responseBack &&
        responseBack({
          validated: false,
          message: 'Back License is missing',
        });
    }

    if (!response?.result?.licenseImageFront) {
      responseBack &&
        responseBack({
          validated: false,
          message: 'Front License is missing',
        });
    }

    setisLoading(false);
    // if (response.success) {
    // let data = response.response.data;
    // setisLoading(false);
    // } else {
    //   Toast.show(response.errorMessage);
    //   setisLoading(false);
    // }
  };

  const onToggleLicense = () => {
    setTimeout(() => {
      setshowFrontSide((p) => !p);
    }, 200);

    setside(side === 0 ? 1 : 0);
  };

  const editButton = () => {
    return (
      <Button
        title={'Edit'}
        onPress={openModal}
        style={styles.editButton}
        titleStyle={styles.editButtonTitle}
      />
    );
  };

  const Front = (
    <DocumentUploadcard
      style={[styles.card, style]}
      headerRightComponent={editButton}
      smallDocument={smallDocument}
      hideTitle={hideHeading}
      backgroundColor={Colors.primaryLight}
      item={showFrontSide ? licenseFront : licenseBack}
      onPress={openModal}
      disabled={disabled}
    />
  );
  const Back = (
    <DocumentUploadcard
      headerRightComponent={editButton}
      style={[styles.card, style]}
      smallDocument={smallDocument}
      hideTitle={hideHeading}
      backgroundColor={Colors.primaryLight}
      item={showFrontSide ? licenseFront : licenseBack}
      onPress={openModal}
      disabled={disabled}
    />
  );

  const noLicensecheck = () => {
    return (
      type === 'Settings' && !user?.licenseImageFront && !user?.licenseImageBack
    );
  };

  const uploadButton = () => {
    return (
      <>
        <MiddleText isBold left text="Driver’s License" />
        <TouchableOpacity style={styles.upLoadButton} onPress={openModal}>
          <Upload
            height={ICON_SIZE.m - responsiveHeight(0.5)}
            width={ICON_SIZE.m - responsiveHeight(0.5)}
            fill={Colors.white}
          />
        </TouchableOpacity>
      </>
    );
  };

  return (
    <View style={[containerStyle]}>
      {
        //deliberately changed this ! we will remove this  condition
        type === 'Settings' ? (
          <>
            <View>
              {hideHeading ? null : (
                <MiddleText
                  style={styles.driverLicenceText}
                  textTransform={'uppercase'}
                  size={2}
                  text={"Driver's License "}
                  isBold
                  left
                />
              )}
              <View
                style={{
                  borderRadius: 6,
                }}>
                <DocumentCardWithStatus
                  style={styles.settingCard}
                  hideOptionalText={hideOptionalText}
                  hideTitle
                  onPress={openModal}
                  item={licenseFront}
                />
              </View>
            </View>
          </>
        ) : (
          <>
            {withStatus ? (
              <DocumentCardWithStatus
                style={[styles.card, style]}
                onPress={openModal}
                index={0}
                backUpload={false}
                hideInfoIcon={responseBack}
                disabled={disabled}
                item={showFrontSide ? licenseFront : licenseBack}
              />
            ) : (
              <>
                {noLicensecheck() ? (
                  uploadButton()
                ) : (
                  <FlipComponent
                    side={side}
                    // rotate={RotateAxis.X}
                    style={styles.flipContainer}
                    front={Front}
                    back={Back}
                    image={showFrontSide ? licenseFront : licenseBack}
                    onPressDocument={onPressDocument}
                  />
                )}
              </>
            )}

            {disabled && !noLicensecheck() && (
              <TouchableOpacity
                onPress={onToggleLicense}
                style={[
                  withStatus
                    ? styles.toggleLicenseWithStatus
                    : styles.toggleLicense,
                  type === 'Settings' && styles.settingToggleButton,
                ]}>
                <RNImage
                  style={[
                    styles.toggleButton,
                    smallDocument && styles.smallToggleButton,
                  ]}
                  resizeMethod={'scale'}
                  resizeMode={'stretch'}
                  source={Images.update}
                />
              </TouchableOpacity>
            )}
          </>
        )
      }

      <Modal visible={modalVisible} closeModal={closeModal}>
        {showCardModal && (
          <UploadLicenceModal
            isAllowCrop={true}
            onCardPressed={openScanditModal}
            frontImage={licenseFront.image}
            backImage={licenseBack.image}
            getLicenseImage={getLicenseImage}
            type={type}
            closeModal={closeModal}
          />
        )}

        {showScanditModal && (
          <View style={styles.scanditWrapper}>
            <Header
              translucent
              onBackPress={closeScanditModal}
              style={styles?.headerStyle}
              title={'Account Information'}
            />
            <Scandit capturedValue={onLicenceCapture} type={'IDScanner'} />
          </View>
        )}

        {confirmDetailsModal && (
          <ConfirmLicenseDetails
            onNoPress={onNoPress}
            onYesPress={onYesPress}
            data={licenseData.current}
            closeModal={closeModal}
            loading={isLoading}
          />
        )}

        {additionalInfo && (
          <CompleteAdditionalInfo
            data={licenseData.current}
            closeModal={closeModal}
          />
        )}
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  scanditWrapper: {
    width: responsiveWidth(100),
    flex: 1,
  },
  flipContainer: {
    flex: 1,
    height: responsiveHeight(30),
  },
  driverLicenceText: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.ms,
  },
  driverLicenceButtonWrapper: {
    justifyContent: 'center',
    marginVertical: '5%',
  },
  driverLicenceHeader: {color: Colors?.dimWhite, marginVertical: '2.5%'},
  card: {
    alignSelf: 'center',
    marginBottom: '0%',
    width: '100%',
  },
  settingCard: {
    marginTop: responsiveHeight(2),
  },
  statusCard: {
    marginHorizontal: '5%',
  },
  uploadLicenceButton: {
    backgroundColor: Colors?.primaryButton,
    borderRadius: 5,
  },
  uploadLicenceButtonTitle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
  },
  toggleLicense: {
    position: 'absolute',
    top: '10%',
    right: '5%',
    alignSelf: 'flex-end',
    zIndex: 1,
  },
  toggleLicenseWithStatus: {
    position: 'absolute',
    top: '34%',
    right: '7.5%',
    alignSelf: 'flex-end',
    zIndex: 1,
  },
  toggleButton: {
    height: responsiveFontSize(4.5),
    width: responsiveFontSize(4.5),
    tintColor: Colors.white,
  },
  smallToggleButton: {
    height: ICON_SIZE.m,
    width: ICON_SIZE.m,
  },
  settingToggleButton: {
    marginTop: responsiveHeight(5),
  },
  editButton: {
    backgroundColor: Colors.transparent,

    justifyContent: 'flex-end',
    height: responsiveHeight(4),
    width: '30%',
    paddingHorizontal: '2%',
  },
  editButtonTitle: {
    color: Colors.golden,
  },
  upLoadButton: {
    justifyContent: 'center',
    backgroundColor: Colors?.transparent,
    marginTop: StyleSheet.hairlineWidth,
    paddingVertical: '3%',
    alignItems: 'center',
    borderColor: Colors.primaryButtonDark,
    borderWidth: responsiveHeight(0.25),
    width: responsiveWidth(40),
    ...BORDERRADIUS,
  },
  headerStyle: {
    backgroundColor: Colors?.settingHeader,
  },
});

export default UploadLicence;
