import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Loader, MainHeader} from '../../Components';

import {
  FONT_SIZE,
  ICON_SIZE,
  TopTabBarOptions,
  UserRole,
} from '../../Constants';
import {
  FillFavorite,
  GarageIcon,
  Listing,
  dolar,
} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {SoldPurchase, MyListedVehicles} from '.';
import DoubleTapModal from './ListingComponents/DoubleTapModal/DoubleTapModal';
import FavouriteGarageState from '../../Context/FavouriteGarageContext/FavouriteGarageState';
import Garage from './Garage/Garage';
import MyFavouriteVehicles from './FavouriteVehicles/MyFavouriteVehicles';
import GarageState from '../../Context/GarageContext/GarageState';
import {EventRegister} from 'react-native-event-listeners';
import {EventNames} from '../../Constants/Enumerations';
import {
  responsiveWidth,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {ELEVATION} from '../../Themes/Helpers';

const TopTabBarStack = createMaterialTopTabNavigator();

const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};

const getTabBarIcon = ({route: {name}, focused}: any) => {
  let Icon = Listing;

  if (name === ROUTE.Garage) {
    Icon = GarageIcon;
  } else if (name === ROUTE.MyFavouriteVehicles) {
    Icon = FillFavorite;
  } else if (name === ROUTE.SOLDPURCHASE) {
    Icon = dolar;
  }

  return (
    <Icon
      width={ICON_SIZE.m}
      height={ICON_SIZE.m}
      color={focused ? Colors.white : Colors.lightText}
    />
  );
};

const listener = ({navigation}: any) => ({
  tabPress: () => {
    if (navigation.isFocused()) {
      EventRegister.emit(EventNames?.showDetail, '');
    }
  },
});
const getTabBarLabel = ({route: {name}, focused}) => {
  let Title = 'My Garage';

  if (name === ROUTE.Garage) {
    Title = 'Garage';
  } else if (name === ROUTE.MyFavouriteVehicles) {
    Title = 'Saved';
  } else if (name === ROUTE.SOLDPURCHASE) {
    Title = 'Transactions';
  } else if (name === ROUTE.MyListedVehicles) {
    Title = 'Listings';
  }
  return <Text style={styles?.TabBarStyle}>{Title}</Text>;
};
const topTabBarScreenOptions = ({
  route,
}: any): MaterialTopTabNavigationOptions => ({
  tabBarLabel: (props) => getTabBarLabel({...props, route}),
  ...TopTabBarOptions.screenOptions,
  lazyPlaceholder: lazyPlaceholder,
  tabBarIndicatorStyle: {
    backgroundColor: Colors.settingHeader,
    height: '100%',
    borderBottomWidth: responsiveHeight(0.3),
    borderBottomColor: Colors.tabbarIndicator,
  },
  tabBarStyle: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.primary,
    backgroundColor: Colors.settingHeader,
  },
  lazy: true,
});

const TopTabBarNav = ({userRole}: any) => (
  <TopTabBarStack.Navigator screenOptions={topTabBarScreenOptions}>
    <TopTabBarStack.Screen name={ROUTE.Garage} listeners={listener}>
      {() => (
        <GarageState>
          <Garage />
        </GarageState>
      )}
    </TopTabBarStack.Screen>
    <TopTabBarStack.Screen
      name={ROUTE.MyFavouriteVehicles}
      listeners={listener}>
      {() => (
        <FavouriteGarageState>
          <MyFavouriteVehicles />
        </FavouriteGarageState>
      )}
    </TopTabBarStack.Screen>

    {userRole === UserRole?.member && (
      <TopTabBarStack.Screen
        name={ROUTE.SOLDPURCHASE}
        component={SoldPurchase}
        listeners={listener}
      />
    )}
    {userRole !== UserRole?.member && (
      <TopTabBarStack.Screen
        name={ROUTE.MyListedVehicles}
        component={MyListedVehicles}
        listeners={listener}
      />
    )}
  </TopTabBarStack.Navigator>
);
export const MyCar = ({navigation}: any) => {
  const roleId = useSelector((state: IState) => state?.user?.user?.roleId);
  const user = useSelector((state: IState) => state?.user?.user);

  return (
    <View style={styles.container}>
      <MainHeader navigation={navigation} title={'My Cars'} />
      <TopTabBarNav userRole={roleId} user={user} />

      <DoubleTapModal userRoleId={roleId} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: Colors.primary},
  TabBarStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
});
