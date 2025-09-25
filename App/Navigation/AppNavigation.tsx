import {NavigationContainer} from '@react-navigation/native';
import * as React from 'react';
import {useSelector} from 'react-redux';
import {SwitchLoader} from '../Components';
import {DeepLinks} from '../Constants/Linking';
import {Splash} from '../Containers';
// eslint-disable-next-line
import {IState} from '../Models';
import {navigationRef} from './NavigationService';
import {AuthStack, MainStack} from './Stacks';

export default function App() {
  //refactor this code and just get [isLoggedIn,isLoading,showSwitchLoader in single line]
  const isLoggedIn = useSelector((state: IState) => state?.auth?.isLoggedIn);
  const isLoading = useSelector((state: IState) => state?.auth?.isLoading);
  const showSwitchLoader = useSelector(
    (state: IState) => state?.auth?.switchLoader
  );

  return (
    <NavigationContainer linking={DeepLinks} ref={navigationRef}>
      {showSwitchLoader ? (
        //used for member/venddor switch from drawer
        <SwitchLoader />
      ) : isLoading ? (
        <Splash />
      ) : isLoggedIn ? (
        <MainStack />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}
