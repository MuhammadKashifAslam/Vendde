import React, {useState, useRef, useEffect} from 'react';
import {Text, StyleSheet, View} from 'react-native';
import {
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
import {FONT_SIZE, Toast_Types} from '../../Constants';
import {AuthActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {ResendActivationLinkRequest} from '../../Sagas/UserSaga';
import {Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {validateForEmail, catchError} from '../../Utilities';

const AccountVerify = ({navigation, route}: any) => {
  const completeRegistration = useSelector(
    (state: IState) => state?.auth?.completeRegistration
  );

  let link =
    '08Ga1bLTpEz16S/MFGvncgjncjZ5qPUY90qDS8VVk9OAbMT9xl%20Yr3DhQvsd5okyDkFc363Z5vBduLkDn9dG6gAYkayDOGwWdHkvP0khT8ihkPOj73zK68/PzuowJHEL';
  const activationLink = useRef(route?.params?.activationLink || link).current;
  const from = route?.params?.from;
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const dispatch = useDispatch();
  const [verified, setVerified] = useState(!completeRegistration.error);
  const [loading, setLoading] = useState(true);
  const onSubmit = async () => {
    let encodedEmail = encodeURIComponent(email);

    if (verified) {
      navigation.navigate(ROUTE.SIGNINSCREEN);
      return;
    }

    validateForEmail(email, setEmail, setEmailError);

    if (email && !emailError) {
      setLoading(true);

      const response = await ResendActivationLinkRequest(encodedEmail || email);
      if (response?.isSuccess) {
        setEmail('');
        catchError('Email sent successfully', Toast_Types.success);
        navigation.goBack();
        setLoading(false);
      } else {
        setLoading(false);
      }
    }
  };

  const isSendButtonDisablded = () => {
    return email && emailError;
  };

  useEffect(() => {
    setLoading(true);
    dispatch(
      AuthActions.completeRegistrationRequest({ActivationLink: activationLink})
    );
    setTimeout(() => {
      setLoading(false);
    }, 2000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setVerified(false);
  }, [completeRegistration]);

  return (
    <LinearGradient
      style={styles.container}
      firstColor={'#5A398D'}
      lastColor={'#1B132D'}>
      <Header style={styles.header} onBackPress={navigation.goBack} />
      {loading || completeRegistration.loading ? (
        <Loader fullScreen loading={loading || completeRegistration.loading} />
      ) : (
        <View style={styles.formStyle}>
          <Text style={styles.heading}>
            {verified
              ? 'Your Account is succesfully activated'
              : from === ROUTE.SIGNUPSCREEN
              ? ''
              : 'VERIFICATION LINK EXPIRED'}
          </Text>
          {!verified && (
            <Text style={styles.text}> {'Resend Verification Link'} </Text>
          )}
          {!verified && (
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
          )}

          <Button
            disabled={isSendButtonDisablded()}
            title={verified ? 'Log in' : 'Resend Link'}
            onPress={onSubmit}
            style={[
              styles.button,
              verified && {marginTop: responsiveHeight(6)},
            ]}
            textStyle={styles.buttonTitle}
          />
          {!verified && (
            <Text
              onPress={() => navigation.navigate(ROUTE.SIGNINSCREEN)}
              style={styles.text}>
              {' '}
              {'BACK TO SIGN IN'}{' '}
            </Text>
          )}
        </View>
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: Colors.transparent,
  },
  heading: {color: Colors.white, fontSize: FONT_SIZE.medium},
  text: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    marginTop: responsiveHeight(6),
    marginVertical: responsiveHeight(4),
  },

  formStyle: {
    flex: 0.8,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  button: {
    width: responsiveWidth(85),
    color: Colors.white,
    height: responsiveHeight(7),
    ...BORDERRADIUS,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryButton,
  },
  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontWeight: 'bold',
  },
});

export default AccountVerify;
