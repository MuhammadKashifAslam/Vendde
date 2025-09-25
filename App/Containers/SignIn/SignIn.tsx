import React, {useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  CodeVerification,
  CreatedAccountValidation,
  GradientButton,
  LinearGradient,
  Loader,
  MiddleText,
  Modal,
  Separator,
} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {AuthActions} from '../../Constants/ActionNames';
import {APIURL, BASEURL} from '../../Constants/BaseUrl';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {validateForEmail, validateForPassword} from '../../Utilities';
import {BecomeVenddorSwitch} from './BecomeVenddorSwitch/BecomeVenddorSwitch';

const SignInScreen = ({navigation}: any) => {
  const safeAreaStyle = useSafeAreaStyle();

  const [email, setEmail] = useState('');
  const [forgotpassword, setforgotpassword] = useState(false);
  const [password, setpassword] = useState('');
  const [iswrite, setiswrite] = useState(false);
  const [emailerror, setemailerror] = useState('');
  const [passworderror, setpassworderror] = useState('');
  const [modalVisible, setmodalVisible] = useState(false);
  const [showBecomeVenddorSwitch, setshowBecomeVenddorSwitch] = useState(false);

  const dispatch = useDispatch();
  const login = useSelector((state: IState) => state?.auth?.login);
  const onSubmit = async (reLogin: any) => {
    setiswrite(true);
    if (email && password) {
      validateForEmail(email, setEmail, setemailerror);
      validateForPassword(password, setpassword, setpassworderror);
      let data = {
        email: email,
        password: password,
      };

      if (reLogin?.loginRole) {
        data = {
          ...data,
          ...reLogin,
        };
      }

      data.count = login?.count;

      dispatch(
        AuthActions.loginRequest(
          data,
          showForgotpassword,
          setshowBecomeVenddorSwitch,
          show2FAModal
        )
      );
    }
  };

  const showForgotpassword = () => {
    setforgotpassword(true);
  };

  const register = () => {
    setemailerror('');
    setpassworderror('');
    setEmail('');
    setpassword('');
    navigation.navigate(ROUTE.SIGNUPSCREEN);
  };
  const forgotPassword = () => {
    setemailerror('');
    setpassworderror('');
    setEmail('');
    setpassword('');
    navigation.navigate(ROUTE.FORGOTPASSWORDSCREEN);
  };

  const checkValidationForButton = () => {
    return (
      email !== '' &&
      password !== '' &&
      emailerror === '' &&
      passworderror === ''
    );
  };

  const closeModal = () => {
    setshowBecomeVenddorSwitch(false);
  };
  const show2FAModal = () => {
    setmodalVisible(!modalVisible);
    dispatch(AuthActions.loginFailure(false));
  };

  const setDummyData = () => {
    if (BASEURL === APIURL.beta) {
      setEmail('shahzeb.dragon@gmail.com');
    } else {
      setEmail('mr.shahzeb7@gmail.com');
    }
    setpassword('admin@123');
  };

  return (
    <LinearGradient
      style={[styles.container, safeAreaStyle]}
      firstColor={'#5A398D'}
      lastColor={'#000000'}>
      <AvoideKeyBoard>
        <ScrollView keyboardShouldPersistTaps={'handled'}>
          <View style={styles.inScroll}>
            <Image
              resizeMode={'contain'}
              source={Images.MuvLogo}
              style={styles.muvLogo}
            />
            <Text
              {...(__DEV__ ? {onPress: setDummyData} : null)}
              style={styles?.signInTextStyle}>
              SIGN IN
            </Text>

            <CreatedAccountValidation
              isEmail
              autoCapitalize={'none'}
              EmailError={emailerror}
              email={email}
              validateForEmail={(email: any) => {
                validateForEmail(email.trim(), setEmail, setemailerror);
              }}
            />

            <CreatedAccountValidation
              style={styles?.passwordTextInputStyle}
              isPassword
              autoCapitalize={'none'}
              passwordError={passworderror}
              password={password}
              validateForPassword={(password: any) => {
                validateForPassword(password, setpassword, setpassworderror);
              }}
            />

            <Button
              titleStyle={styles?.forgotTitleStyle}
              title={'Forgot Password?'}
              onPress={forgotPassword}
              style={styles.forgotButton}
            />

            <GradientButton
              disabled={!checkValidationForButton()}
              title={'Log in'}
              onPress={onSubmit}
              style={[
                styles.button,
                checkValidationForButton() && styles?.loginButtonStyle,
              ]}
              titleStyle={[
                styles.buttonTitle,
                checkValidationForButton() && styles.enableButton,
              ]}
            />
            <Separator style={styles.seperator} />
            <MiddleText
              text={'NOT YET REGISTERED?'}
              style={{fontSize: FONT_SIZE.small}}
            />
            <GradientButton
              title={'Register'}
              onPress={register}
              style={[styles.button, styles.buttonRegister]}
              titleStyle={styles.enableButton}
            />
          </View>
          <Loader fullScreen loading={login?.loading} />
        </ScrollView>
      </AvoideKeyBoard>

      <BecomeVenddorSwitch
        closeModal={closeModal}
        visible={showBecomeVenddorSwitch}
        onRoleSelected={onSubmit}
      />

      <Modal visiblecloseModal={show2FAModal} visible={modalVisible}>
        <CodeVerification
          onCrossPress={show2FAModal}
          password={password}
          from={'Auth'}
          onBecomeVenddor={setshowBecomeVenddorSwitch}
        />
        {/* {setshowBecomeVenddorSwitch} */}
      </Modal>
    </LinearGradient>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inScroll: {
    width: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginTop: responsiveHeight(6),
    height: responsiveHeight(80),
  },
  muvLogo: {
    height: responsiveHeight(8),
    width: responsiveWidth(30),
  },
  loginButtonStyle: {
    borderColor: Colors.darkBlue,
    backgroundColor: Colors.primaryButton,
  },
  enableButton: {
    color: Colors.white,
  },

  forgotTitleStyle: {
    fontSize: responsiveFontSize(1.6),
    textTransform: 'capitalize',
    alignSelf: 'flex-start',
  },
  viewStyle: {marginTop: responsiveHeight(2)},
  button: {
    backgroundColor: Colors.primaryBorderColor,
    width: responsiveWidth(85),
    borderWidth: 1,
    borderColor: Colors.primaryBorderColor,
    ...BORDERRADIUSNew,
  },
  buttonRegister: {
    backgroundColor: Colors.primaryButton,
    borderWidth: 0,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.5),
  },
  seperator: {
    marginTop: '10%',
    width: responsiveWidth(85),
    height: responsiveHeight(0.2),
  },
  forgotButton: {
    backgroundColor: Colors?.transparent,
    marginTop: 0,
    marginBottom: responsiveHeight(5),
    height: responsiveHeight(5.5),
    width: responsiveWidth(40),
    alignSelf: 'flex-end',
    marginRight: responsiveWidth(2),
  },
  signInTextStyle: {
    color: Colors?.white,
    marginTop: responsiveHeight(3.5),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },

  passwordTextInputStyle: {
    marginBottom: responsiveHeight(0),
  },
});
export default SignInScreen;
