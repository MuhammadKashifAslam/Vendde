import {createDrawerNavigator} from '@react-navigation/drawer';
import React, {useContext, useEffect} from 'react';
import {drawerScreenOptions, IOS, UserRole} from '../../Constants';
import {BecomeVenddor, DrawerScreen} from '../../Containers';
import BottomTab from '../BottomTab/BottomNavigation';
import {ROUTE} from '../RouteNames';
import {MuverSchoolNav, PipelineNav, SettingsNav} from '../Stacks';
import {ChatContext} from '../../Context';
import {IState} from '../../Models';
import {useSelector} from 'react-redux';

const MyDrawerStack = createDrawerNavigator();

const Options: any = {
  animation: 'none',
};

const UnmountOnBlur = {
  unmountOnBlur: true,
};

const MyDrawerNav = () => {
  const ChatContextState: any = useContext(ChatContext);
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);

  useEffect(() => {
    roleId === UserRole.venddealler ? null : ChatContextState?.getChatClient();
  }, []);
  return (
    <MyDrawerStack.Navigator
      useLegacyImplementation={IOS ? true : false} //use reanimated2//TODO: change it after drawer update to test wether drawer reopen again onPress setting member only
      screenOptions={drawerScreenOptions}
      drawerContent={(props) => <DrawerScreen {...props} />}>
      <MyDrawerStack.Screen name={ROUTE.Home} component={BottomTab} />
      <MyDrawerStack.Screen
        name={ROUTE.SETTINGS}
        options={UnmountOnBlur}
        component={SettingsNav}
      />
      <MyDrawerStack.Screen
        name={ROUTE.SCHOOL}
        options={UnmountOnBlur}
        component={MuverSchoolNav}
      />
      <MyDrawerStack.Screen
        name={ROUTE.MUVERPIPELINE}
        component={PipelineNav}
        options={UnmountOnBlur}
      />

      <MyDrawerStack.Screen
        options={Options}
        name={ROUTE.BecomeVenddor}
        component={BecomeVenddor}
        options={UnmountOnBlur}
      />
    </MyDrawerStack.Navigator>
  );
};

export default MyDrawerNav;
