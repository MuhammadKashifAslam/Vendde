import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Loader, MainHeader} from '../../Components';
import {FONT_SIZE, TopTabBarOptions} from '../../Constants';
import {GlobalText} from '../../Constants/UserManagement';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {globalStylesTextTab} from '../../Themes/Helpers';
import CalendarInfo from './Calendar/CalendarInfo';
import ProfileInfo from './Info/ProfileInfo';
import Reviews from './Reviews/Reviews';

const getTabBarLabel = ({route: {name}, focused, userImage}) => {
  let Icon = 'Calendar';

  if (name === ROUTE.ProfileInfo) {
    Icon = 'My Info';
  } else if (name === ROUTE.Reviews) {
    Icon = 'Reviews';
  }
  return <Text style={globalStylesTextTab?.title}>{Icon}</Text>;
};
const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};

const TopTabBarStack = createMaterialTopTabNavigator();
const TopTabBarNav = ({userImage}) => (
  <TopTabBarStack.Navigator
    screenOptions={({route}) => ({
      tabBarLabel: (props) => getTabBarLabel({...props, route, userImage}),
      lazy: true,
      lazyPlaceholder: lazyPlaceholder,
      ...TopTabBarOptions.screenOptions,
      tabBarStyle: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: Colors.primary,
        backgroundColor: Colors.settingHeader,
      },
      tabBarIndicatorStyle: {
        borderBottomWidth: responsiveHeight(0.3),
        borderBottomColor: Colors.tabbarIndicator,
      },
    })}>
    <TopTabBarStack.Screen name={ROUTE.ProfileInfo} component={ProfileInfo} />
    <TopTabBarStack.Screen name={ROUTE.Reviews} component={Reviews} />
    <TopTabBarStack.Screen name={ROUTE.CalendarInfo} component={CalendarInfo} />
  </TopTabBarStack.Navigator>
);

const MyProfile = ({navigation}: any) => {
  const userImage = useSelector((state: IState) => state.user.user?.imageUrl);

  return (
    <View style={styles.container}>
      <MainHeader navigation={navigation} title={'My profile'} />
      <TopTabBarNav userImage={userImage} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  TabBarStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
});

export default MyProfile;
