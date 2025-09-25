import React, {useEffect, useState} from 'react';
import {
  ScrollView,
  StyleSheet,
  TextInput as ReactNativeTextInput,
  View,
} from 'react-native';
import {
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  AvoideKeyBoard,
  Button,
  CrossButton,
  Header,
  ImageBackground,
  Loader,
  Modal,
  TextInput,
} from '../../Components';
import {
  Flow_Type,
  FONT_SIZE,
  PermissionRequest,
  Standards,
  UserRole,
} from '../../Constants';
import CameraModal from '../../Containers/CameraModal/CameraModal';
import {CameraUpload} from '../../Images/SVGIcons/SvgIcons';
import {IvehicleData} from '../../Models/IvehicleData';
import {DamageItem} from '../../Models/ReduxModels/Vehicle_types';
import {UserData} from '../../Models/UserData';
import {simpleImageUpload} from '../../Sagas/UserSaga';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  ELEVATION,
  PICKERBORDERRADIUS,
} from '../../Themes/Helpers';
import {
  checkPermission,
  cloneDeep,
  getImageNameFromUri,
  isImageLocal,
  onNumberChange,
} from '../../Utilities';

export interface Props {
  closeModal(itemFixed?: boolean): void;
  onGoBack(): void;
  onDonePressed(item: any): void;
  damageItem: DamageItem;
  vehicle_Data: IvehicleData;
  disable?: boolean;
  flowType?: string;
  fixable: boolean;
  onFixPressed(item: any): void;
  userRoleId: UserData['roleId'];
}

const DamageDetails: React.FC<Props> = ({
  closeModal,
  onDonePressed,
  damageItem,
  vehicle_Data,
  onGoBack,
  disable,
  flowType,
  fixable,
  onFixPressed,
  userRoleId,
}) => {
  const [modalVisible, setmodalVisible] = useState(false);

  const [estimatedAmount, setestimatedAmount] = useState('');
  const [height, setHeight] = useState();
  const [damagedPicture, setdamagedPicture] = useState([
    {
      placeHolder: null,
      sliderText: 'Capture Damage Area',
      heading: 'Capture Damage Area',
      text: 'Capture Damage Area',
      image: null,
      imageType: 1,
    },
  ]);

  const [notes, setnotes] = useState('');
  const [isLoading, setisLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const onNext = async () => {
    let isLocalImage = isImageLocal(damagedPicture[0]?.image?.uri);

    let data = {
      damageDeclarationTypeId: damageItem?.id,
      garageId: vehicle_Data?.garageId,
      imageUrl: '',
      ...damageItem,
      description: notes,
      estimatedAmount: estimatedAmount?.replace(/^\s+|\s+$/g, '')
        ? estimatedAmount
        : damageItem?.defaultCost,
    };
    let alreadyAdded = damageItem?.createdDate ? true : false;

    if (
      estimatedAmount?.replace(/^\s+|\s+$/g, '') &&
      userRoleId === UserRole?.venddealler
    ) {
      data.estimatedAmount =
        estimatedAmount === null ||
        estimatedAmount?.replace(/^\s+|\s+$/g, '') === ''
          ? 0
          : parseInt(estimatedAmount?.replace(/,/g, ''));
    }

    setisLoading(true);

    if (isLocalImage) {
      let img = getImageNameFromUri(damagedPicture[0]?.image?.uri);

      const body: any = new FormData();
      const newFile = {
        uri: damagedPicture[0]?.image?.uri,
        name: `${img.name}.${img.type}`,
        type: `image/${img.type}`,
      };
      body.append('files', newFile);

      const response = await simpleImageUpload(body);

      if (response && response?.result) {
        data.imageUrl = response?.result;
        alreadyAdded ? null : delete data?.id;
      }
    } else {
      data.imageUrl = damagedPicture[0]?.image?.uri;
    }

    setisLoading(false);
    closeModal(true);
    onDonePressed(data);
  };

  const setnotesChange = (text) => {
    setnotes(text);
    if (text) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const getImageFromPhone = () => {
    const openModal = () => {
      setmodalVisible(true);
    };

    checkPermission(PermissionRequest.CAMERA, openModal);
  };

  const onRemoveImage = () => {
    let list = cloneDeep(damagedPicture);
    list[0].image = null;

    setdamagedPicture(list);
  };

  const isButtonDisabled = () => {
    //    return !notes.length || !damagedPicture[0]?.image?.uri;
    return !damagedPicture[0]?.image?.uri;
  };

  const closeCameraModal = (list = []) => {
    setmodalVisible(false);
    if (list && list?.length) {
      setdamagedPicture(list);
    }
  };

  useEffect(() => {
    onEstimatedAmountChanged(
      damageItem?.estimatedAmount
        ? damageItem?.estimatedAmount + ''
        : damageItem?.damageDeclarationTypes?.defaultCost
        ? damageItem?.damageDeclarationTypes?.defaultCost + ''
        : damageItem?.defaultCost
        ? damageItem?.defaultCost + ''
        : '0'
    );

    if (damageItem?.imageUrl) {
      let list = cloneDeep(damagedPicture);
      list[0].image = {
        uri: damageItem?.imageUrl,
      };
      setdamagedPicture(list);
    }

    if (damageItem?.description) {
      setnotes(damageItem?.description);
    }
  }, []);

  const onFix = () => {
    onFixPressed(damageItem);
  };

  const onEstimatedAmountChanged = (text) => {
    onNumberChange(text, setestimatedAmount, Standards.price);
  };

  const editable = () => {
    return (
      (flowType === Flow_Type.pipeLine ||
        flowType === Flow_Type.inprocess ||
        flowType === Flow_Type.checkList) &&
      userRoleId === UserRole?.venddealler
    );
  };

  return (
    <View style={styles.container}>
      <Header
        type="Setting_Header"
        title={damageItem?.name}
        style={styles.header}
        onBackPress={onGoBack}
      />
      <AvoideKeyBoard>
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View>
            {/* <DamageListRow item={damageItem} /> */}

            {damagedPicture[0]?.image?.uri ? (
              <ImageBackground
                resizeMode={'cover'}
                style={styles.image}
                source={{uri: damagedPicture[0]?.image?.uri}}>
                {!disable && (
                  <CrossButton
                    style={styles?.crossButtonStyle}
                    size={1.2}
                    onPress={onRemoveImage}
                  />
                )}
              </ImageBackground>
            ) : (
              <Button
                title="Add Photo"
                Icon={CameraUpload}
                onPress={getImageFromPhone}
                style={[styles.button, styles.cameraButton]}
              />
            )}

            <TextInput
              editable={editable() && !disable}
              containerStyle={[
                styles.textInputContainer,
                fixable ? null : !editable() && styles.disableTextInput,
              ]}
              title={editable() || fixable ? 'Repair Cost' : 'Estimated amount'}
              type={'PriceInput'}
              keyboardType={'number-pad'}
              placeholder={'ex. $35,00'}
              maxLength={6}
              onChangeText={onEstimatedAmountChanged}
              value={estimatedAmount}
              placeholderTextColor={Colors.lightText}
              style={styles.textInputView}
              titleStyle={styles?.titleStyle}
            />

            <ReactNativeTextInput
              multiline={true}
              editable={!disable}
              style={[styles.vehicleStory, isVisible && styles?.enableStory]}
              keyboardType={'default'}
              placeholder={'Add notes here ...'}
              maxLength={150}
              onChangeText={setnotesChange}
              value={notes}
              placeholderTextColor={Colors.lightText}
            />

            {fixable ? (
              <Button
                title={`${damageItem.isFixed ? 'Undo ' : 'Fix '}$${
                  damageItem.estimatedAmount ||
                  damageItem.damageDeclarationTypes.defaultCost
                }`}
                onPress={onFix}
                style={styles.fixButton}
              />
            ) : null}
          </View>
          {isLoading ? (
            <Loader style={styles.loader} loading={true} />
          ) : (
            !disable && (
              <Button
                title={'Done'}
                disabled={isButtonDisabled()}
                onPress={onNext}
                style={[
                  styles.button,
                  !isButtonDisabled() && styles.doneButton,
                ]}
              />
            )
          )}
        </ScrollView>
      </AvoideKeyBoard>

      <Modal closeModal={closeCameraModal} visible={modalVisible}>
        <CameraModal
          carOverLays={damagedPicture}
          closeModal={closeCameraModal}
          modalType={'Documents'}
          dontShowAlert
          currentImage={0}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    width: responsiveWidth(100),
    justifyContent: 'space-between',
    paddingBottom: responsiveHeight(2),
  },
  header: {
    backgroundColor: '#242227',
  },
  picker: {
    width: '90%',
    alignSelf: 'center',
    marginBottom: responsiveHeight(2),
    ...ELEVATION,
    backgroundColor: Colors.primaryBorderColor,
    ...BORDERRADIUS,
  },

  image: {
    height: responsiveHeight(25),
    marginTop: responsiveHeight(3),
    width: '90%',
    alignSelf: 'center',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    ...BORDERRADIUSNew,
  },

  multiLineTextInput: {
    alignSelf: 'center',
    borderWidth: 0,
  },
  multiLineTextContainer: {
    minHeight: responsiveHeight(7),
    marginTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(4),
  },
  multiLineinVisbleContainer: {
    paddingTop: responsiveHeight(3),
    paddingBottom: responsiveHeight(1),
  },
  textInputStyle: {
    color: Colors.white,
    borderBottomWidth: responsiveScreenFontSize(0.1),
    borderBottomColor: Colors?.gray,
    paddingTop: 0,
    paddingBottom: '2%',
  },
  vehicleStory: {
    width: '88%',
    alignSelf: 'center',
    minHeight: responsiveHeight(4),
    paddingLeft: responsiveWidth(3),
    borderBottomWidth: responsiveScreenFontSize(0.1),
    borderBottomColor: Colors?.grey,
    marginBottom: responsiveHeight(15),
    paddingVertical: responsiveHeight(1),
    marginTop: responsiveHeight(6),

    color: Colors?.white,
  },
  cameraButton: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    height: responsiveHeight(25),
    ...BORDERRADIUSNew,
  },

  doneButton: {
    backgroundColor: Colors.primaryButton,
  },
  loader: {
    flex: 0,
  },
  button: {
    width: '90%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    flexDirection: 'row-reverse',
    marginTop: responsiveHeight(4),
  },
  fixButton: {
    marginTop: '5%',
    width: '90%',
    alignSelf: 'center',
  },
  textInputContainer: {
    width: '90%',
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
    ...BORDERRADIUS,
  },
  crossButtonStyle: {
    alignSelf: 'flex-end',
  },
  disableTextInput: {
    opacity: 0.3,
  },

  textInputView: {
    borderWidth: responsiveHeight(0.1),
    borderColor: Colors?.greyText,
    ...PICKERBORDERRADIUS,
    backgroundColor: 'rgba(255,255,255,0.4)',
    height: responsiveHeight(6),
  },
  titleStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    color: Colors?.white,
    paddingLeft: responsiveWidth(3),
  },
  enableStory: {
    borderBottomColor: Colors?.NewPrimaryColor,
  },
});

export default DamageDetails;
