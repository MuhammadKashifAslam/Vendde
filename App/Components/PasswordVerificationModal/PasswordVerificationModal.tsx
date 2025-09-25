import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {CreatedAccountValidation, GradientButton, Header, Image} from '..';
import {FONT_SIZE} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {validateForPassword} from '../../Utilities';

export interface Props {
  onCrossPress(): void;
  onChangePassword(password): void;
  type: 'verifyPassword' | '2FA';
  onPasswordSuccess?(response: any): void;
}

const PasswordVerificationModal: React.FC<Props> = ({
  onCrossPress,
  onChangePassword,
  type,
  onPasswordSuccess,
}) => {
  const dispatch = useDispatch();
  const [password, setpassword] = useState(null);
  const [passworderror, setpassworderror] = useState(false);
  const user = useSelector((state: IState) => state.user.user);

  const confirmUserPasswordLoading = useSelector(
    (state: IState) => state?.user?.confirmUserPassword?.loading
  );

  const onPressVerify = () => {
    if (type === 'verifyPassword') {
      const payload = {email: user.email, password: password};
      if (password) {
        dispatch(
          UserActions.confirmUserPasswordRequest(payload, onPasswordSuccess)
        );
      }
    } else {
      let payload = {
        password: password,
        alter2way: user?.is2FARequired ? true : false,
      };

      dispatch(UserActions.twoFAEnableRequest(payload));
    }
  }; //VerifyTwoWay
  const passwordChange = (password) => {
    validateForPassword(
      password,
      (text) => {
        setpassword(text);
        onChangePassword(text);
      },
      setpassworderror
    );
  };

  return (
    <LinearGradient
      colors={[Colors.interestedMemberButton, Colors.videoCard]}
      start={{x: 0.5, y: 0}}
      end={{x: 0.5, y: 1}}
      style={styles.container}>
      <Header onBackPress={onCrossPress} translucent />
      <View style={styles.mainContentView}>
        <Image
          showAlert
          placeHolderType={'User'}
          size={responsiveHeight(14)}
          circular
          resizeMode={'cover'}
          source={{uri: user?.imageUrl || ''}}
          style={styles.imgWrapper}
        />
        <Text style={styles.title}>Enter Your Password</Text>

        <CreatedAccountValidation
          style={styles.TextinputView}
          isPassword
          autoCapitalize={'none'}
          passwordError={passworderror}
          password={password}
          validateForPassword={passwordChange}
        />

        {/* <TextInput
          // ref={secondText}
          value={password}
          placeholder={PlaceHolders?.password}
          placeholderTextColor={Colors?.lightText}
          maxLength={21}
          autoCapitalize={'none'}
          style={styles.TextinputView}
          onChangeText={passwordChange}
          selectionColor="#fff"
          caretHidden={false}
          secureTextEntry={true}
        /> */}
      </View>
      <GradientButton
        disabled={!password || passworderror}
        loading={confirmUserPasswordLoading}
        onPress={onPressVerify}
        title={'Verify'}
        style={styles.authenticationButton}
      />
    </LinearGradient>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),

    flex: 1,
    // alignSelf: 'center',

    paddingBottom: 0,
    marginTop: 0,
  },
  mainContentView: {alignItems: 'center'},
  title: {
    color: Colors.white,
    paddingTop: responsiveFontSize(5),
    paddingBottom: responsiveFontSize(3),
    fontSize: FONT_SIZE.large,
    fontWeight: 'bold',
  },
  authenticationButton: {
    width: responsiveWidth(85),
    marginTop: responsiveHeight(10),
    ...BORDERRADIUSNew,
  },

  TextinputView: {
    width: responsiveWidth(85),
    ...BORDERRADIUS,
  },
  imgWrapper: {
    borderWidth: responsiveFontSize(0.1),
    borderColor: Colors.dimWhite,
    marginTop: responsiveFontSize(2),
  },
});

export default PasswordVerificationModal;
