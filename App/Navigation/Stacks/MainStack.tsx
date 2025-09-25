import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React from 'react';
import {ModalScreenOptions, screenOptions} from '../../Constants';
import {
  AssociatedMemberList,
  BottomTab,
  ChatRoom,
  ChatRoomVenddelear,
  CheckList,
  ListingVehicleDetails,
  Notifications,
  NotificationSettingScreen,
  PersonalDetail,
  ScanVin,
  SpecialEvents,
  TestDriveLocationStep1,
  TestDriveSuccess,
} from '../../Containers';
import {ROUTE} from '../RouteNames';
import {FunnelsStack} from '../Stacks/FunnelsStack';
import {LifeStyleQuiz} from '../Stacks/LifeStyleQuiz';
import {ValuationsStack} from '../Stacks/ValuationStack';
import {VehicleModal} from '../Stacks/VehicleModal';
import {EquiFaxStack} from '../Stacks/EquiFaxStack';
import {AssociatedMember} from './AssociatedMemberStack';

const MainStack = createNativeStackNavigator();
const MainNav = () => (
  <MainStack.Navigator
    screenOptions={screenOptions}
    initialRouteName={ROUTE.BOTTOMTAB}>
    <MainStack.Screen name={ROUTE.BOTTOMTAB} component={BottomTab} />
    <MainStack.Screen name={ROUTE.VehicleModal} component={VehicleModal} />
    <MainStack.Screen name={ROUTE.ValuationStack} component={ValuationsStack} />
    <MainStack.Screen name={ROUTE.FunnelsStack} component={FunnelsStack} />
    <MainStack.Screen name={ROUTE.SCANVINSCREEN} component={ScanVin} />
    <MainStack.Screen
      name={ROUTE.PERSONALDETAILSCREEN}
      component={PersonalDetail}
    />
    <MainStack.Screen
      name={ROUTE.ListingVehicleDetails}
      options={ModalScreenOptions}
      component={ListingVehicleDetails}
    />

    <MainStack.Screen
      name={ROUTE.TestDriveLocationStep1}
      options={ModalScreenOptions}
      component={TestDriveLocationStep1}
    />
    <MainStack.Screen
      name={ROUTE.TestDriveSuccess}
      options={ModalScreenOptions}
      component={TestDriveSuccess}
    />

    <MainStack.Screen name={ROUTE.LifeStyleQuiz} component={LifeStyleQuiz} />
    <MainStack.Screen name={ROUTE.SPECIALEVENTS} component={SpecialEvents} />
    <MainStack.Screen name={ROUTE.CHATROOM} component={ChatRoom} />
    <MainStack.Screen
      name={ROUTE.CHATROOMVENDDEALER}
      component={ChatRoomVenddelear}
    />
    <MainStack.Screen
      name={ROUTE.NOTIFICATIONSETTINGSCREEN}
      component={NotificationSettingScreen}
    />
    <MainStack.Screen
      name={ROUTE.EQUIFAXSTACK}
      options={ModalScreenOptions}
      component={EquiFaxStack}
    />
    <MainStack.Screen
      name={ROUTE.ASSOCIATEDMEMEBER}
      // options={ModalScreenOptions}
      component={AssociatedMember}
    />
    <MainStack.Screen name={ROUTE.Notifications} component={Notifications} />
    <MainStack.Screen name={ROUTE.CheckList} component={CheckList} />
  </MainStack.Navigator>
);

export default MainNav;
