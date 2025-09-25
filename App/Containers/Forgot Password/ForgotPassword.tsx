import React, {useState} from 'react';
import {Image, ScrollView, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  CreatedAccountValidation,
  Header,
  Loader,
  LinearGradient,
} from '../../Components';
import {AuthActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Images} from '../../Themes';
import {validateForEmail} from '../../Utilities';

const ForgotPasswordScreen = ({navigation}: any) => {
  const forgot = useSelector((state: IState) => state?.auth?.forgot);

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const dispatch = useDispatch();
  const onSubmit = () => {
    validateForEmail(email, setEmail, setEmailError);
    if (email && !emailError) {
      let data = {
        email: email,
      };

      dispatch(AuthActions.forgotRequest(data));
    }
  };

  const isSendButtonDisablded = () => {
    return email && emailError;
  };

  return (
    <LinearGradient
      style={styles.container}
      firstColor={'#5A398D'}
      lastColor={'#1B132D'}>
      <Header style={styles?.headerStyle} onBackPress={navigation.goBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <Image
          resizeMode={'contain'}
          source={Images.MuvLogo}
          style={styles.muvLogo}
        />

        <View style={styles.formStyle}>
          <CreatedAccountValidation
            isEmail
            autoCapitalize={'none'}
            EmailError={emailError}
            email={email}
            setEmail={setEmail}
            setEmailError={setEmailError}
            validateForEmail={(email: any) =>
              validateForEmail(email, setEmail, setEmailError)
            }
          />

          <Button
            disabled={isSendButtonDisablded()}
            title={'send'}
            onPress={onSubmit}
            style={[styles.button, email && styles.emailButtonEnable]}
            textStyle={styles.buttonTitle}
          />
        </View>
        <Loader fullScreen loading={forgot?.loading} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  muvLogo: {
    height: responsiveHeight(10),
    width: responsiveWidth(70),
    marginVertical: '5%',
    alignSelf: 'center',
  },

  formStyle: {
    flex: 4,
    alignItems: 'center',
    justifyContent: 'space-around',
    marginTop: responsiveHeight(10),
  },
  button: {
    width: responsiveWidth(85),
    color: Colors.white,
    height: responsiveHeight(7),
    marginTop: '10%',
    borderRadius: responsiveFontSize(1),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors.primaryBorderColor,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontWeight: 'bold',
  },
  emailButtonEnable: {
    backgroundColor: Colors.primaryButton,
    borderColor: Colors.darkBlue,
  },
  headerStyle: {
    backgroundColor: Colors?.transparent,
  },
});

export default ForgotPasswordScreen;
