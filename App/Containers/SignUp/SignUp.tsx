import React, {useCallback, useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Button,
  CheckBox,
  CreatedAccountValidation,
  Header,
  LinearGradient,
  Loader,
} from '../../Components';
import {FONT_SIZE, Toast_Types} from '../../Constants';
import {AuthActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts, Images} from '../../Themes';
import {
  catchError,
  validateForEmail,
  validateForPassword,
} from '../../Utilities';

const SignUpScreen = ({navigation}: any) => {
  const [FirstName, setFirstName] = useState('');
  const [LastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setpassword] = useState('');
  const [FirstNameError, setFirstNameError] = useState('');
  const [LastNameError, setLastNameError] = useState('');
  const [EmailError, setEmailError] = useState('');
  const [PasswordError, setPasswordError] = useState('');
  const [isChecked, setisChecked] = useState(false);
  const [isUpdate, setisUpdate] = useState(false);

  const register = useSelector((state: IState) => state?.auth?.register);

  const dispatch = useDispatch();

  const onSubmit = () => {
    validateFirstName(FirstName);
    validateLastName(LastName);
    validateForEmail(email, setEmail, setEmailError);
    validateForPassword(password, setpassword, setPasswordError);

    if (FirstName && LastName && email && password) {
      let data = {
        firstName: FirstName,
        lastName: LastName,
        email: email,
        password: password,
      };

      if (isChecked) {
        dispatch(AuthActions.registerRequest(data));
      } else {
        catchError('Please accept the Terms and Conditions', Toast_Types.error);
      }
    }
  };
  const validateFirstName = (FistName: any) => {
    if (!FistName) {
      setFirstNameError('*First Name is Required');
    } else if (FistName.length > 30) {
      setFirstNameError(
        ' First Name should not be greater then 30 characters long'
      );
    } else {
      setFirstNameError('');
    }
    setFirstName(FistName);
  };

  const validateLastName = (LastName: any) => {
    if (!LastName) {
      setLastNameError('*Last Name is Required');
    } else if (LastName.length > 30) {
      setLastNameError(
        ' Last Name should not be greater then 30 characters long'
      );
    } else {
      setLastNameError('');
    }
    setLastName(LastName);
  };

  const checkBox = useCallback(() => {
    return (
      <View style={styles.checkBoxInput}>
        <View>
          <CheckBox
            checked={isChecked}
            title={
              'By creating a Vendde Account, I understand and agree to Vendde’s Privacy Notice and Terms of Use'
            }
            isBold
            labelStyle={styles.labelStyle}
            boxdesign={'new'}
            // checkboxStyle={styles.checkboxStyle}
            onPress={() => setisChecked(!isChecked)}
          />
          <CheckBox
            checked={isUpdate}
            title={
              'Send me updates from Vendde. (Including Marketing and Promotions)'
            }
            isBold
            labelStyle={styles.labelStyle}
            boxdesign={'new'}
            // checkboxStyle={styles.checkboxStyle}
            onPress={() => setisUpdate(!isUpdate)}
          />
        </View>
      </View>
    );
  }, [isUpdate, isChecked]);

  const checkValidation = () => {
    return (
      FirstName !== '' &&
      LastName !== '' &&
      email !== '' &&
      password !== '' &&
      FirstNameError === '' &&
      LastNameError === '' &&
      EmailError === '' &&
      PasswordError === '' &&
      isChecked
    );
  };

  return (
    <LinearGradient
      style={styles.container}
      firstColor={'#5A398D'}
      lastColor={'#000000'}>
      <Header style={styles.header} onBackPress={navigation.goBack} />
      <AvoideKeyBoard>
        <ScrollView keyboardShouldPersistTaps="handled">
          <Image
            resizeMode={'contain'}
            source={Images.MuvLogo}
            style={styles.muvLogo}
          />
          <Text style={styles.step1TextStyle}>CREATE ACCOUNT</Text>

          <View style={styles.formStyle}>
            <CreatedAccountValidation
              isFirstName
              FirstNameError={FirstNameError}
              FirstName={FirstName}
              validateFirstName={validateFirstName}
            />
            <CreatedAccountValidation
              isLastName
              LastNameError={LastNameError}
              LastName={LastName}
              validateLastName={validateLastName}
            />

            <CreatedAccountValidation
              isEmail
              autoCapitalize={'none'}
              EmailError={EmailError}
              email={email}
              validateForEmail={(email: any) => {
                validateForEmail(email.trim(), setEmail, setEmailError);
              }}
            />

            <CreatedAccountValidation
              isPassword
              passwordError={PasswordError}
              autoCapitalize={'none'}
              password={password}
              validateForPassword={(password: any) => {
                validateForPassword(password, setpassword, setPasswordError);
              }}
            />

            {checkBox()}

            <Button
              disabled={!checkValidation()}
              title={'Create account'}
              onPress={onSubmit}
              style={[
                styles.RegisterButton,
                checkValidation() && styles?.isCreatedStyle,
              ]}
              textStyle={styles.buttonTitle}
            />
          </View>
          <Loader fullScreen loading={register?.loading} />
        </ScrollView>
      </AvoideKeyBoard>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  labelStyle: {
    width: '85%',
    fontFamily: Fonts.light,
    textTransform: 'none',
    fontSize: FONT_SIZE.extraSmall,
    color: Colors.white,
    textAlign: 'left',
  },
  header: {
    backgroundColor: Colors.transparent,
  },
  checkboxStyle: {
    bottom: responsiveFontSize(1),
    height: responsiveFontSize(3),
    width: responsiveFontSize(3),
  },

  step1TextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(90),
    paddingVertical: '10%',
    textAlign: 'center',
    alignSelf: 'center',
  },
  isCreatedStyle: {
    borderColor: Colors.primaryButtonDark,
    backgroundColor: Colors.primaryButton,
    borderWidth: 1,
  },
  checkBoxInput: {
    width: responsiveWidth(85),
    alignSelf: 'center',
    flexDirection: 'row',
    color: Colors.white,
  },

  formStyle: {
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
    bottom: responsiveFontSize(1),
  },

  title: {
    fontSize: responsiveFontSize(1.7),
    fontFamily: Fonts.bold,
    color: Colors.white,
  },

  RegisterButton: {
    backgroundColor: Colors.primaryBorderColor,
    width: responsiveWidth(85),
    marginTop: '5%',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: Colors.primaryBorderColor,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors.greyText,
    fontFamily: Fonts.bold,
  },

  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  muvLogo: {
    height: responsiveFontSize(8),
    width: responsiveWidth(30),
    alignSelf: 'center',
  },
});

export default SignUpScreen;
