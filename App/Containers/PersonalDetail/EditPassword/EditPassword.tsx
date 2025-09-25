import React, {useEffect, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  GradientButton,
  InputField,
  Loader,
  TwoFactorAuthentication,
} from '../../../Components';
import {FONT_SIZE, Text_Input_Titles, Toast_Types} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../../Themes/Helpers';
import {catchError} from '../../../Utilities';

const PersonalDetail = (props) => {
  const dispatch = useDispatch();

  const changepassword = useSelector(
    (state: IState) => state?.user?.changepassword
  );

  const [newpassword, setnewpassword] = useState('');
  const [confirmpassworderror, setconfirmpassworderror] = useState('');
  const [c_passworderror, setc_passworderror] = useState('');
  const [newmpassworderror, setnewmpassworderror] = useState('');
  const [rnewpassword, setrnewpassword] = useState('');
  const [c_password, setc_password] = useState('');
  const [unDoChanges, setunDoChanges] = useState(true);
  useEffect(() => {
    setc_password('');
    setnewpassword('');
    setrnewpassword('');
    setnewmpassworderror('');
    setconfirmpassworderror('');
    setc_passworderror('');
  }, [unDoChanges]);

  const onPress = () => {
    if (
      newpassword === '' ||
      c_password === '' ||
      rnewpassword === '' ||
      newmpassworderror !== '' ||
      confirmpassworderror !== '' ||
      c_passworderror !== '' ||
      newpassword === c_password
    ) {
      if (c_password && newpassword === c_password) {
        catchError(
          'Your new password must be different than your current password',
          Toast_Types.warning
        );
        setunDoChanges(!unDoChanges);
      }
    } else {
      let payload = {
        CurrentPassword: `${c_password}`,
        NewPassword: `${newpassword}`,
      };

      dispatch(UserActions.changeuserpasswordRequest(payload));
    }
  };
  const compairpasswords = (text, val) => {
    setconfirmpassworderror('');
    if (text !== newpassword) {
      setconfirmpassworderror('Password does not Match');
    } else {
      setconfirmpassworderror('');
    }
    if (val === 2) {
      if (text !== rnewpassword) {
        setconfirmpassworderror('Password does not Match');
      } else {
        setconfirmpassworderror('');
      }
    }
  };
  const disabled = () => {
    if (newpassword !== '' || c_password !== '' || rnewpassword !== '') {
      return false;
    } else {
      return true;
    }
    // newmpassworderror !== '' ||
    // confirmpassworderror !== '' ||
    // c_passworderror !== '';
  };
  const muctrequire = (text, id) => {
    if (id === 1) {
      if (text === '') {
        setc_passworderror('Password is required');
      } else if (text.length < 8) {
        setc_passworderror('Must be at least 8 characters long');
      } else if (text.length > 30) {
        setc_passworderror(
          " Password shouldn't be greater then 30 characters long"
        );
      } else {
        setc_passworderror('');
      }
    }
    if (id === 2) {
      if (text === '') {
        setnewmpassworderror('Password is required');
      } else if (text.length < 8) {
        setnewmpassworderror('Must be at least 8 characters long');
      } else if (text.length > 30) {
        setnewmpassworderror(
          " Password shouldn't be greater then 30 characters long"
        );
      } else {
        setnewmpassworderror('');
      }
    }

    if (id === 3) {
      if (text === '') {
        setconfirmpassworderror('Password is required');
      } else if (text.length < 8) {
        setconfirmpassworderror('Must be at least 8 characters long');
      } else if (text.length > 30) {
        setconfirmpassworderror(
          " Password shouldn't be greater then 30 characters long"
        );
      }
    }
  };

  const onCurrentPassworChange = (text) => {
    setc_password(text), muctrequire(text, 1);
  };
  const onNewPassworChange = (text) => {
    setnewpassword(text), muctrequire(text, 2), compairpasswords(text, 2);
  };

  const onConfirmPassworChange = (text) => {
    setrnewpassword(text), compairpasswords(text, 1), muctrequire(text, 3);
  };
  const onPressSave = () => {
    muctrequire(rnewpassword, 3);
    muctrequire(newpassword, 2);
    muctrequire(c_password, 1);
    onPress();
  };
  const onUndoPress = () => {
    setunDoChanges(!unDoChanges);
  };
  return (
    <View style={styles.container}>
      {changepassword?.loading ? (
        <Loader loading={true} />
      ) : (
        <AvoideKeyBoard>
          <ScrollView
            contentContainerStyle={styles.scrollView}
            style={styles.subContainer}>
            <InputField
              maxLength={21}
              title={Text_Input_Titles.currentPassword}
              titleStyle={styles.titleStyle}
              placeholder={'Current Password'}
              validationContainerStyle={styles.textInput}
              onChangeText={onCurrentPassworChange}
              type={'validation'}
              secureTextEntry
              value={c_password}
              error={c_passworderror}
            />

            <InputField
              title={Text_Input_Titles.newPassword}
              titleStyle={styles.titleStyle}
              maxLength={21}
              error={newmpassworderror}
              placeholder={'New Password'}
              validationContainerStyle={styles.textInput}
              onChangeText={onNewPassworChange}
              type={'validation'}
              value={newpassword}
              secureTextEntry
            />

            <InputField
              title={Text_Input_Titles.confirmNewPassword}
              titleStyle={styles.titleStyle}
              maxLength={21}
              value={rnewpassword}
              placeholder={'Confirm New Password'}
              validationContainerStyle={styles.textInput}
              secureTextEntry
              onChangeText={onConfirmPassworChange}
              type={'validation'}
              error={confirmpassworderror}
            />
            <TwoFactorAuthentication />
            <GradientButton
              onPress={onPressSave}
              title={'Save Changes'}
              style={styles.saveButton}
            />

            <Button
              disabled={disabled()}
              onPress={onUndoPress}
              title={'Undo Changes'}
              style={[
                styles.cancelButton,
                disabled() && styles.disabledCancelButton,
              ]}
              titleStyle={styles.saveButtonTitle}
            />
          </ScrollView>
        </AvoideKeyBoard>
      )}
    </View>
  );
};
// const MemodFuncComponent = React.memo(PersonalDetail);
export default PersonalDetail;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  subContainer: {
    flex: 1,
    paddingHorizontal: responsiveFontSize(2),
  },
  scrollView: {
    paddingTop: responsiveHeight(5),
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    marginVertical: responsiveFontSize(1.9),
    marginTop: responsiveFontSize(20),
    width: '90%',
    ...BORDERRADIUS,
  },

  saveButtonTitle: {
    fontSize: FONT_SIZE.small,
  },

  heading: {
    color: Colors.primaryButtonText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    textTransform: 'uppercase',
    marginVertical: responsiveFontSize(3.9),
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: Colors.transparent,
    ...BORDERRADIUS,
  },
  disabledCancelButton: {
    opacity: 0.5,
  },

  textInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.19)',
    overflow: 'hidden',
    height: responsiveHeight(5),
    width: '100%',
    marginBottom: responsiveFontSize(1),
    ...BORDERRADIUSNew,
  },
  titleStyle: {
    fontFamily: Fonts.bold,
    marginLeft: '3%',
  },
  textInputTitle: {
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
  },
});
