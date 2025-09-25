import {useFocusEffect} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Switch, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {CodeVerification, Loader, Modal, PasswordVerificationModal} from '..';
import {navigation, Toast_Types} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {catchError} from '../../Utilities';
import NotificationHeading from '../NotificationHeading/NotificationHeading';
export interface Props {}

const TwoFactorAuthentication = () => {
  const dispatch = useDispatch();
  const Password = useRef(null);
  const user = useSelector((state: IState) => state.user.user);

  const twoFAStep = useSelector((state: IState) => state.user.twoFAStep?.step);
  const verifyTwoFactor = useSelector(
    (state: IState) => state.user.verifyTwoFactor
  );
  const [twoFA, settwoFA] = useState(null);
  const twoFAEnable = useSelector((state: IState) => state.user.twoFAEnable);
  const [passwordAuthentication, setpasswordAuthentication] = useState(false);
  const [modalVisible, setmodalVisible] = useState(false);

  const onCrossPress = () => {
    setmodalVisible(!modalVisible);
    setpasswordAuthentication(!passwordAuthentication);
    dispatch(UserActions.twoFAStepRequest(3));
  };
  useFocusEffect(() => {
    settwoFA(user?.is2FARequired);
  }, [user]);

  useEffect(() => {
    if (twoFAStep === 3) {
      hideModal();
    }
  }, [twoFAStep]);

  const hideModal = () => {
    setmodalVisible(false);
    setpasswordAuthentication(false);
  };

  const onPressEnableTwoFA = () => {
    if (!user?.cellNumber) {
      catchError('Please enter phone number to enable', Toast_Types.info);
      navigation.navigate(ROUTE.PERSONALDETAILSCREEN, {
        screen: ROUTE.PERSONALDETAILEDITSCREEN,
        // params: { To: 'Complete Profile' },
      });
      return;
    } else if (user?.cellNumber.length < 9) {
      catchError('Please enter valid phone number ', Toast_Types.info);
      navigation.navigate(ROUTE.PERSONALDETAILSCREEN, {
        screen: ROUTE.PERSONALDETAILEDITSCREEN,
        // params: { To: 'Complete Profile' },
      });
      return;
    }
    dispatch(UserActions.twoFAStepRequest(0));
    setpasswordAuthentication(!passwordAuthentication);
    setmodalVisible(!modalVisible);
    settwoFA(!twoFA);
  };

  const onChangePassword = (password) => {
    Password.current = password;
  };

  const showRequiredModal = () => {
    return twoFAStep === 0 ? (
      <PasswordVerificationModal
        onCrossPress={onCrossPress}
        onChangePassword={onChangePassword}
      />
    ) : twoFAStep === 1 ? (
      <CodeVerification
        onCrossPress={onCrossPress}
        password={Password.current}
      />
    ) : null;
  };
  return (
    <View style={styles.container}>
      <Loader
        fullScreen
        loading={
          // sendTwoWay?.loading ||
          twoFAEnable?.loading || verifyTwoFactor?.loading
        }
      />
      <NotificationHeading
        title="Two-factor authentication"
        type="Sub_Header"
        textTransform={'none'}
        rightComponent={
          <Switch
            trackColor={{
              false: Colors.switch_track_false,
              true: Colors.primaryButton,
            }}
            thumbColor={Colors.switch_thumnail}
            ios_backgroundColor={Colors.ios_switchBackground}
            onValueChange={onPressEnableTwoFA}
            value={twoFA}
          />
        }
      />
      {/* <Button
        onPress={onPressEnableTwoFA}
        title={`${
          user?.is2FARequired ? 'Disable' : 'Enable'
        } two-Factor Authentication`}
        style={[
          styles.AuthenticationButton,
          !user?.phoneNumber ? styles.errorButton : null,
        ]}
      /> */}
      <Modal closeModal={onPressEnableTwoFA} visible={modalVisible}>
        {showRequiredModal()}
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flipContainer: {marginTop: 100},
  textStyle: {color: 'white'},
  AuthenticationButton: {
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveHeight(15),
  },
  errorButton: {opacity: 0.6},
});

export default TwoFactorAuthentication;
