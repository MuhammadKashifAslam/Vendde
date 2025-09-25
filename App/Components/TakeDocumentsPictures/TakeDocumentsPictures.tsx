import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {CheckBox, Modal} from '..';
import {FONT_SIZE, IOS, PermissionRequest} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import CameraModal from '../../Containers/CameraModal/CameraModal';
import {ILicense} from '../../Models/ILicense';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {catchError, checkPermission} from '../../Utilities';
import DocumentCardWithStatus from './DocumentCardWithStatus';
export interface Props {
  documentsList: Array<ILicense>;
  allImageUpload?(): void;
  documentChange?(): void;
  disabled?: boolean;
  setdocumentsList: any;
  isFullyPaid?: boolean;
}

const TakeDocumentsPictures: React.FC<Props> = ({
  documentsList,
  setdocumentsList,
  allImageUpload,
  documentChange,
  disabled,
  isFullyPaid,
}) => {
  const [currentImage, setcurrentImage] = useState(0);
  const [showCameraModal, setshowCameraModal] = useState(false);
  const [isChecked, setisChecked] = useState(false);
  const [documentsListLocal, setdocumentsListLocal] = useState(documentsList);
  const dispatch = useDispatch();

  useEffect(() => {
    let newList = [...documentsList];

    if (isFullyPaid) {
      newList.pop();
    }

    setdocumentsListLocal(newList);
  }, [isFullyPaid, documentsList]);

  const renderItem = (item, index) => {
    const onCardPress = (i) => {
      const openModal = () => {
        if (i) {
          setcurrentImage(i);
        } else {
          setcurrentImage(index);
        }
        documentChange ? documentChange() : null;
        setshowCameraModal(true);
      };

      checkPermission(PermissionRequest.CAMERA, openModal);
    };

    return item.hide ? null : (
      <DocumentCardWithStatus
        onPress={onCardPress}
        item={item}
        index={index}
        backUpload={false}
        hidePlaceHolder={true}
        disabled={disabled}
      />
    );
  };

  const closeModal = () => {
    if (isChecked) {
      allImageUpload();
    }
    setisChecked(false);
    setshowCameraModal(false);
  };

  const getResponseFromModal = (index, list) => {
    if (list) {
      setdocumentsListLocal(list);
      if (isFullyPaid) {
        let newList = [...documentsList];
        let newData = newList.pop();
        list.push(newData);
      }
      setdocumentsList(list);
      dispatch(VehicleActions.addVehicleImage(list));
    }
    documentChange ? documentChange() : null;

    setcurrentImage(index);

    setshowCameraModal(false);
  };

  const onCheckBoxPressed = () => {
    for (const item of documentsList) {
      if (!item.image && item.isMandatory && !item?.notApplicable) {
        catchError('Please add all essential documents');

        return;
      }
    }

    setisChecked((p) => !p);
    allImageUpload();
  };

  return (
    <View style={styles.container}>
      {documentsList.map(renderItem)}
      <CheckBox
        backGroundwhite
        style={styles.checkBox}
        labelStyle={styles?.labelStyle}
        checkboxStyle={styles?.checkboxStyle}
        checked={isChecked}
        boxdesign={'new'}
        onPress={onCheckBoxPressed}
        title={'I confirm this information to be accurate'}
      />

      <Modal closeModal={closeModal} visible={showCameraModal}>
        <CameraModal
          carOverLays={documentsListLocal}
          closeModal={closeModal}
          modalType={'Documents'}
          currentImage={currentImage}
          responseBack={getResponseFromModal}
          changeLens={true}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: '5%',
    paddingBottom: '5%',
  },
  checkBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginTop: '20%',
    justifyContent: 'space-between',
    fontFamily: Fonts.bold,
  },
  labelStyle: {
    textTransform: 'none',
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
  },
  checkboxStyle: {
    backgroundColor: Colors?.white,
...BORDERRADIUS  },
});

export default TakeDocumentsPictures;
