import React, {useEffect} from 'react';
import {StyleSheet} from 'react-native';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {StatusBar} from '../Components';
// import {ChatContextState} from '../Context';
import AppNavigation from '../Navigation/AppNavigation';
import {Colors} from '../Themes';
import codePush from 'react-native-code-push';
let codePushOptions = {
  checkFrequency: codePush.CheckFrequency.MANUAL,
};

const RootContainer = () => {
  useEffect(() => {
    !__DEV__ &&
      codePush.sync({
        updateDialog: false,
        installMode: codePush.InstallMode.ON_NEXT_RESTART,
      });
  }, []);
  return (
    <SafeAreaProvider
      style={styles.container}
      initialMetrics={initialWindowMetrics}>
      <StatusBar />
      <AppNavigation />
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },
});

export default __DEV__
  ? RootContainer
  : codePush(codePushOptions)(RootContainer);

// import React from 'react';
// import {StyleSheet} from 'react-native';
// import {
//   initialWindowMetrics,
//   SafeAreaProvider,
// } from 'react-native-safe-area-context';
// import {StatusBar} from '../Components';
// import AppNavigation from '../Navigation/AppNavigation';
// import {Colors} from '../Themes';

// const RootContainer = () => {
//   return (
//     <SafeAreaProvider
//       style={styles.container}
//       initialMetrics={initialWindowMetrics}>
//       <StatusBar />
//       <AppNavigation />
//     </SafeAreaProvider>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.black,
//   },
// });

// export default RootContainer;
