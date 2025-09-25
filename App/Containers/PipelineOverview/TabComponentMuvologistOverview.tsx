import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import Loader from '../../Components/Loader/Loader';
import AllMemberDeals from '../../Components/MuvologistOverviewTab/AllMemberDeals';
import AllVenddorDeals from '../../Components/MuvologistOverviewTab/AllVenddorDeals';
import AllVendeeDeals from '../../Components/MuvologistOverviewTab/AllVendeeDeals';
import {PIPELINE, TopTabBarOptions} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};
const TopTabBarStack = createMaterialTopTabNavigator();
const getOptions = (label: Text) => {
  return {
    tabBarLabel: label,
    tabBarLabelStyle: styles.label,
  };
};
const screenOptions = (): MaterialTopTabNavigationOptions => ({
  tabBarShowLabel: true,
  ...TopTabBarOptions.screenOptions,
  swipeEnabled: true,
  lazy: true,
  lazyPlaceholder: lazyPlaceholder,
});
const TopTabBarNav = () => {
  return (
    <TopTabBarStack.Navigator
      backBehavior={'none'}
      screenOptions={screenOptions}>
      <TopTabBarStack.Screen
        options={getOptions(PIPELINE.ALLVENDDEDEALS)}
        name={ROUTE.ALLVENDEEDEALS}
        component={AllVendeeDeals}
      />
      <TopTabBarStack.Screen
        component={AllVenddorDeals}
        name={ROUTE.ALLVENDDORDEALS}
        options={getOptions(PIPELINE.VENDDORDEALS)}
      />
      <TopTabBarStack.Screen
        name={ROUTE.PipeLineMuverChat}
        options={getOptions(PIPELINE.MEMBERDEALS)}
        component={AllMemberDeals}
      />
    </TopTabBarStack.Navigator>
  );
};
const IconTabBar = () => {
  return <TopTabBarNav />;
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBgColor,
  },
  label: {
    fontSize: responsiveWidth(3),
    fontWeight: 'bold',
    width: responsiveWidth(33),
  },
});
export default IconTabBar;
