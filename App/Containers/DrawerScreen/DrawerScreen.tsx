import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import VersionCheck from 'react-native-version-check';
import {useDispatch, useSelector} from 'react-redux';
import {LogOutModal} from '..';
import {Button, Image, Loader} from '../../Components';
import {
  ASYNC_VAR,
  DrawerOptions,
  FONT_SIZE,
  supportLink,
  UserRole,
} from '../../Constants';
import {AuthActions} from '../../Constants/ActionNames';

import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {
  CustomerSupport,
  Home,
  Logout,
  MasterClass,
  Pipeline,
  Settings,
} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {UserData} from '../../Models/UserData';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Images} from '../../Themes';
import {cloneDeep, getFromAsyncStorage, openLink} from '../../Utilities';

const Drawer_List = [
  {
    title: DrawerOptions[0],
    Icon: Home,
    screen: ROUTE.MARKETPLACE,
  },
  {
    title: DrawerOptions[4],
    Icon: Settings,
    screen: ROUTE.SETTINGS,
  },
  {
    title: DrawerOptions[6],
    Icon: CustomerSupport,
    screen: '',
  },
  {
    title: DrawerOptions[7],
    Icon: Logout,
    screen: ROUTE.AUTH,
  },
];

const DrawerScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const safeAreaStyle = useSafeAreaStyle(styles.container);
  const [toggleModal, settoggleModal] = useState(false);

  const user = useSelector((state: IState) => state?.user?.user);
  const getSpecialEvents = useSelector(
    (state: IState) => state?.user?.getSpecialEvents
  );

  const currentVersion = useSelector(
    (state: IState) => state?.user?.versionNumber
  );

  // const isVenddorRestricted = useSelector(
  //   (state: IState) => state?.user?.isVenddorRestricted
  // );

  const isUserWithMultipleRole = useSelector(
    (state: IState) => state?.user?.user?.isUserWithMultipleRole
  );

  const login = useSelector((state: IState) => state?.auth.login);

  const [drawerList, setdrawerList] = useState(Drawer_List);

  const drawerRow = (title, Icon, screen, index) => {
    const onRowPress = () => {
      if (screen === ROUTE.AUTH) {
        settoggleModal((p) => !p);
      } else if (screen === ROUTE.SETTINGS) {
        navigation.navigate(ROUTE.SETTINGS, {
          screen: ROUTE.SETTINGSFIRST,
        });
      } else if (screen === ROUTE.MUVERPIPELINE) {
        navigation.navigate(ROUTE.MUVERPIPELINE, {
          screen: ROUTE.MUVERPIPELINEFIRST,
        });
      } else if (title === 'Contact Support') {
        openLink(supportLink);
      } else {
        navigation.navigate(screen);
      }
    };
    return (
      <Button
        key={index}
        title={title}
        onPress={onRowPress}
        Icon={Icon}
        iconSize={responsiveFontSize(3)}
        style={styles.drawerRow}
        titleStyle={styles.drawerText}
      />
    );
  };

  useEffect(() => {
    let list = cloneDeep(Drawer_List);

    let item = {
      title: DrawerOptions[3],
      Icon: Pipeline,
      screen: '',
    };

    let item2 = {
      title: DrawerOptions[5],
      Icon: MasterClass,
      screen: '',
    };
    let item3 = {
      title: DrawerOptions[8],
      screen: '',
    };

    if (user?.roleId === UserRole?.member && isUserWithMultipleRole) {
    } else if (user?.roleId === UserRole?.member && !isUserWithMultipleRole) {
      item2.screen = ROUTE.BecomeVenddor;
      item2.title = 'Become a Venddor';
      list.splice(1, 0, item2);
    } else {
      item2.screen = ROUTE.SCHOOL;
      list.splice(1, 0, item2);
    }

    if (
      user?.roleId === UserRole?.venddealler ||
      (user?.isSchoolCompleted && user?.roleId === UserRole?.venddor)
    ) {
      item.screen = ROUTE.MUVERPIPELINE;
      list.splice(1, 0, item);
    }

    if (
      user?.roleId === UserRole?.member &&
      getSpecialEvents?.data &&
      getSpecialEvents?.data?.length
    ) {
      item3.screen = ROUTE.SPECIALEVENTS;
      list.splice(5, 0, item3);
    }

    // if (user?.roleId === 1) {
    //   list = list.filter((filterItem, index) => {
    //     return ![item.title, item2.title].includes(filterItem.title);
    //   });
    // }

    setdrawerList(list);
  }, [user?.roleId, getSpecialEvents]);

  const onSwitch = async () => {
    const user: UserData = JSON.parse(
      await (
        await getFromAsyncStorage(ASYNC_VAR.USER)
      ).value
    );

    let data = {
      email: user.email,
      password: user?.RP, //login screen field saving in async from authSaga

      loginRole: user?.roleId === UserRole?.member ? 2 : 1,
      isCalledFromDrawer: true,
    };

    dispatch(
      AuthActions.loginRequest(
        data,
        () => {},
        () => {},
        () => {}
      )
    );
  };

  return (
    <View style={safeAreaStyle}>
      <View>
        {drawerList?.map((item, index) => {
          return drawerRow(item.title, item.Icon, item.screen, index);
        })}
      </View>

      {isUserWithMultipleRole ? (
        <>
          <Button
            title={
              user?.roleId === UserRole?.member
                ? 'switch to venddor'
                : 'switch to member'
            }
            onPress={onSwitch}
            style={styles.switch}
            titleStyle={styles.drawerText}
          />
          <Loader fullScreen loading={login?.loading} />
        </>
      ) : null}

      <View style={styles?.mainViewVersion}>
        <Image
          resizeMode={'contain'}
          style={styles.logoIcon}
          source={Images.MuvLogo}
        />
        <Text
          style={
            styles.TextVersion
          }>{`V${VersionCheck?.getCurrentVersion()}`}</Text>
      </View>

      <LogOutModal toggleModal={toggleModal} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.settingHeader,
    justifyContent: 'space-between',
    paddingBottom: '5%',
  },
  mainViewVersion: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  drawerRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'flex-end',
    paddingVertical: '3%',
    marginVertical: '2%',
    backgroundColor: 'transparent',
    paddingHorizontal: '5%',
    height: null,
  },

  drawerText: {
    marginLeft: '5%',
    fontSize: FONT_SIZE.medium,
    textTransform: 'none',
  },
  switch: {
    marginBottom: '20%',
    marginTop: '5%',
    width: '75%',
    alignSelf: 'center',
    paddingVertical: 0,
    height: responsiveHeight(5),
    backgroundColor: Colors.primaryButtonDark,
    borderRadius: responsiveHeight(5.5) / 2,
  },
  TextVersion: {
    alignSelf: 'center',
    marginBottom: '6%',
    color: Colors?.white,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },
  logoIcon: {
    height: responsiveHeight(5),
    width: responsiveWidth(35),
    alignSelf: 'center',
    marginBottom: '2%',
  },
});

export default DrawerScreen;
