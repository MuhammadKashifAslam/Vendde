import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  Loader,
  DigiSign,
  Image,
  GradientButton,
} from '../../../Components';
import {FONT_SIZE, Toast_Types, UserRole} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../../Themes/Helpers';
import {catchError} from '../../../Utilities';

const PersonalDetail = (props) => {
  const refRBSheet = useRef(null);
  const dispatch = useDispatch();
  const [signature, setsignature] = useState('');
  const [newSignature, setnewSignature] = useState(null);
  const [uploadData, setuploadData] = useState({});
  const [unDoChanges, setunDoChanges] = useState(true);
  const [changesMake, setchangesMake] = useState(false);
  const [disable, setDisable] = useState(false);
  const user = useSelector((state: IState) => state?.user?.user);
  const userDetailRequest = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const uploadusersignature = useSelector(
    (state: IState) => state?.user?.uploadusersignature
  );

  useEffect(() => {
    if (user) {
      if (user && user?.userSignature) {
        setsignature(user?.userSignature);
      } else {
        setsignature('');
      }
    }
  }, [user, unDoChanges]);
  const disabled = () => {
    if (newSignature === null || '') {
      return true;
    } else {
      return false;
    }
  };
  const goBack = () => {
    refRBSheet.current.close();
  };
  // const uploadingsignature = async () => {
  //   const imageResponse = await getImage();

  //   if (imageResponse.success) {
  //     let uri = imageResponse?.imageData?.uri;
  //     if (uri) {
  //       setsignature(uri);
  //       setnewSignature(uri);
  //       setuploadData({
  //         image: uri,
  //         type: 7,
  //       });
  //     }
  //   }
  // };
  const unDoChange = () => {
    setnewSignature(null);
    setunDoChanges(!unDoChanges);
    setchangesMake(!changesMake);
    disabled();
  };
  const onSaveSign = (sign) => {
    if (sign) {
      setnewSignature(sign);
      setsignature((p) => sign);
      setuploadData({
        image: sign,
        type: 7,
      });
    }
    setchangesMake(true);

    refRBSheet.current.close();
  };
  const openRBSheet = () => {
    setDisable(false);
    refRBSheet.current.open();
  };
  const onSuccess = () => {
    catchError(
      'Your changes have been successfully saved!',
      Toast_Types.success
    );
  };
  const onSavePressed = () => {
    if (uploadData) {
      dispatch(UserActions.uploadusersignatureRequest(uploadData, onSuccess));
      setchangesMake(!changesMake);
      setDisable(true);
    }

    setunDoChanges(!unDoChanges);
  };

  return (
    <View style={styles.container}>
      {userDetailRequest?.loading || uploadusersignature?.loading ? (
        <Loader loading={true} />
      ) : signature === '' ? null : (
        <Image
          loaderType={'ActivityIndicator'}
          style={styles.signature}
          resizeMode={'cover'}
          // resizeMethod={'scale'}
          source={{
            uri: signature,
          }}
        />
      )}

      <Button
        onPress={openRBSheet}
        title={'Draw/Edit your signature'}
        style={styles.drawButton}
        titleStyle={styles.drawButtonTitle}
      />

      <View style={styles.saveButtonContainer}>
        <GradientButton
          disabled={disabled() || disable}
          onPress={onSavePressed}
          title={'Save Changes'}
          style={[
            styles.saveButton,
            (disabled() || disable) && styles.disableSaveButton,
          ]}
        />
        <Button
          titleStyle={styles.cancelButtonTitle}
          disabled={!changesMake}
          onPress={unDoChange}
          title={'Undo Changes'}
          style={[
            styles.cancelButton,
            disabled() && styles.disableCancelButton,
          ]}
        />
      </View>

      <DigiSign
        ref={refRBSheet}
        onSaveSign={onSaveSign}
        onclose={goBack}
        title={
          user?.roleId === UserRole?.member
            ? 'Member'
            : user?.roleId === UserRole?.venddor
            ? 'Venddor'
            : 'Venddealer'
        }
      />
    </View>
  );
};

// const MemodFuncComponent = React.memo(PersonalDetail);
export default PersonalDetail;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    padding: '5%',
  },
  saveButtonContainer: {
    flex: 4,
    justifyContent: 'flex-end',
    paddingBottom: '2%',
  },

  drawButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    ...BORDERRADIUSNew,
  },

  drawButtonTitle: {
    textTransform: 'capitalize',
  },
  disableSaveButton: {
    marginTop: '3%',
    backgroundColor: Colors.greyText,
    opacity: 0.5,
    borderRadius: 5,
  },

  signature: {
    marginVertical: '4%',
    height: responsiveHeight(25),
    ...BORDERRADIUSNew,
    backgroundColor: Colors.white,
  },

  cancelButton: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
    marginHorizontal: responsiveFontSize(2),
  },

  cancelButtonTitle: {},
  disableCancelButton: {
    backgroundColor: Colors.primary,
    opacity: 0.5,
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    justifyContent: 'center',
    width: '90%',
    ...BORDERRADIUSNew,
  },
  heading: {
    color: Colors.primaryButtonText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    marginVertical: responsiveFontSize(2.5),
    textAlign: 'center',
  },
});
