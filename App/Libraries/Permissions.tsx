import {Alert, Linking} from 'react-native';
import {IOS} from '../Constants';
import {appNameAndroid, name as appName, displayName} from '../../app.json';
const permissionAlert = (permission: any, onFailure: any) => {
  permission = (permission + '').toLocaleLowerCase();

  return Alert.alert(
    'Permission required',
    `${displayName} does not have access to your ${permission}. To enable access, tap Settings and turn on ${permission} permission`,
    [
      {
        text: 'Cancel',
        onPress: () =>
          // console.log('Cancel Pressed');
          onFailure ? onFailure() : console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'Settings',
        onPress:
          //const locationPath = 'Photos';
          //locationPath
          openAppSetting,
      },
    ]
  );
};

const openAppSetting = (path: any) => {
  if (IOS) {
    Linking.openURL(`App-Prefs:${path}`);
  } else {
    Linking.openSettings();
  }
};

export {permissionAlert};
