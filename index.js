import 'react-native-gesture-handler';
import './App/Config/NotificationSetup';

import './App/DefaultProps';

import Shake from '@shakebugs/react-native-shake';
import {AppRegistry, LogBox} from 'react-native';
import {appNameAndroid, name as appName} from './app.json';
import {IOS, ShakeBug} from './App/Constants';
import App from './App/Containers/App';

AppRegistry.registerComponent(IOS ? appName : appNameAndroid, () => App);

LogBox.ignoreAllLogs();
Shake.start(ShakeBug.clientId, ShakeBug.clientSecret);
