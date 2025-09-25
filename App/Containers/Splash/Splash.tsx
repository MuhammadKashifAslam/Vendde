import messaging from '@react-native-firebase/messaging';
import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';
import SplashScreen from 'react-native-splash-screen';
import {useDispatch} from 'react-redux';
import {StatusBar} from '../../Components';
import {ASYNC_VAR} from '../../Constants';
import {
  AuthActions,
  UserActions,
  VehicleActions,
} from '../../Constants/ActionNames';
import {Images} from '../../Themes';
import {getFromAsyncStorage} from '../../Utilities';

const Splash = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(VehicleActions.getVehicleMetaDataRequest());
    requestUserPermission();

    setTimeout(() => {
      verifyUser();
    }, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const requestUserPermission = async () => {
    await messaging().requestPermission();
  };

  const verifyUser = async () => {
    const getToken = await getFromAsyncStorage(ASYNC_VAR.TOKEN);
    let getUser = await getFromAsyncStorage(ASYNC_VAR.USER);

    if (getToken.success) {
      if (getUser.success) {
        getUser = JSON.parse(getUser.value);
        if (getUser) {
          dispatch(UserActions.setUser(getUser, true));
        }
      }

      const token = getToken.value;

      if (getUser && token) {
        let payload = {token: token, user: getUser};
        dispatch(AuthActions.setTokenRequest(payload));
        setTimeout(() => {
          dispatch(VehicleActions.getConfigurableValuesRequest());
        }, 1);
      }
    }

    dispatch(
      AuthActions.hideSplashAndGoToHomeScreen(getToken.value ? true : false)
    );

    SplashScreen.hide();
  };

  return (
    <FastImage
      resizeMode="contain"
      source={Images.MuvLogo}
      style={styles.container}>
      <StatusBar />
    </FastImage>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, width: '50%', alignSelf: 'center'},
  image: {
    flex: 1,
  },
});

export default Splash;
