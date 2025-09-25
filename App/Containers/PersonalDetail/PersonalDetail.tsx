import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Header, Loader} from '../../Components';
import {FONT_SIZE, TopTabBarOptions} from '../../Constants';
import {
  Location,
  Lock,
  Person,
  Signature,
} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import EditAddressScreen from './EditAddress/EditAddress';
import EditPasswordScreen from './EditPassword/EditPassword';
import PersonalDetailScreen from './PersonalDetailEdit/PersonalDetailEdit';
import EditSignatureScreen from './UploadSignature/UploadSignature';

const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};

const getTabBarIcon = ({route: {name}, focused}: any) => {
  let Icon = Signature;
  if (name === ROUTE.PERSONALDETAILEDITSCREEN) {
    Icon = Person;
  } else if (name === ROUTE.EDITPASSWORDSCREEN) {
    Icon = Lock;
  } else if (name === ROUTE.EDITADDRESSSCREEN) {
    Icon = Location;
  }
  return (
    <>
      <Icon
        width={responsiveFontSize(3)}
        height={responsiveFontSize(3)}
        color={focused ? Colors.white : Colors.lightText}
      />
    </>
  );
};

const getTabBarLabel = ({route: {name}, focused}) => {
  let Title = 'Signature';

  if (name === ROUTE.PERSONALDETAILEDITSCREEN) {
    Title = 'Info';
  } else if (name === ROUTE.EDITPASSWORDSCREEN) {
    Title = 'Password';
  } else if (name === ROUTE.EDITADDRESSSCREEN) {
    Title = 'Address';
  }
  return <Text style={styles?.TabBarTitleStyle}>{Title}</Text>;
};

const topTabBarScreenOptions = ({
  route,
}: any): MaterialTopTabNavigationOptions => ({
  tabBarShowLabel: true,
  tabBarLabel: (props) => getTabBarLabel({...props, route}),
  lazy: true,
  lazyPlaceholder: lazyPlaceholder,
  ...TopTabBarOptions.screenOptions,
  tabBarIndicatorStyle: styles.tabBarIndicatorStyle,

  tabBarStyle: styles.tabBarStyle,
});

const TopTabBarStack = createMaterialTopTabNavigator();
const TopTabBarNav = ({route, navigation}: any) => (
  <TopTabBarStack.Navigator screenOptions={topTabBarScreenOptions}>
    <TopTabBarStack.Screen name={ROUTE.PERSONALDETAILEDITSCREEN}>
      {() => <PersonalDetailScreen route={route} navigation={navigation} />}
    </TopTabBarStack.Screen>

    <TopTabBarStack.Screen
      name={ROUTE.EDITPASSWORDSCREEN}
      component={EditPasswordScreen}
    />

    <TopTabBarStack.Screen
      name={ROUTE.EDITADDRESSSCREEN}
      component={EditAddressScreen}
    />
    <TopTabBarStack.Screen
      name={ROUTE.EDITSIGNATURESCREEN}
      component={EditSignatureScreen}
    />
  </TopTabBarStack.Navigator>
);

const TopTabBar = ({navigation, route}: any) => {
  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Account Information'}
        onBackPress={navigation.goBack}
      />
      <TopTabBarNav route={route} navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  tabBarIndicatorStyle: {
    backgroundColor: Colors.tabbarIndicator,
  },

  tabBarStyle: {
    backgroundColor: Colors.settingHeader,
  },

  TabBarTitleStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
});

export default TopTabBar;
