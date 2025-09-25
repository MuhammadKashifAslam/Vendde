import {DrawerActions} from '@react-navigation/native';
import React, {FC} from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Badge} from '..';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {NotificationActions} from '../../Constants/ActionNames';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {
  Arrow,
  ArrowBack,
  BellIcon,
  Hamburger,
} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts, Images} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

export interface Props {
  title?: any;
  translucent?: boolean;
  navigation?: any;
  hideBell?: boolean;
  type?: any;
  from?: any;
  style?: StyleProp<ViewStyle>;
}
const Size = responsiveFontSize(3);
const MainHeader: FC<Props> = ({navigation, title, hideBell, style, type}) => {
  const safeAreaStyle = useSafeAreaStyle();
  const getNotificationCount = useSelector(
    (state: IState) => state.notifications.getNotificationCount
  );

  const dispatch = useDispatch();

  const onHamburgerPressed = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const goToNotificationScreen = () => {
    navigation.navigate(ROUTE.Notifications);
    dispatch(NotificationActions.readAllNotificationCountRequest());
  };

  return (
    <View style={[styles.container, style, safeAreaStyle]}>
      <TouchableOpacity
        onPress={type === 'Settings' ? navigation.goBack : onHamburgerPressed}
        style={styles.headerRightIconButton}>
        {type === 'Settings' ? (
          <Arrow
            color={Colors.white}
            height={ICON_SIZE.l}
            width={ICON_SIZE.l}
            style={styles.backButton}
          />
        ) : (
          <Hamburger
            color={Colors.white}
            height={ICON_SIZE.m}
            width={ICON_SIZE.m}
          />
        )}
      </TouchableOpacity>

      {title ? (
        <Text style={styles.title}>{title}</Text>
      ) : (
        // <MUVLogo width={responsiveWidth(30)} height={responsiveHeight(3.5)} />

        <Image
          resizeMethod={'scale'}
          resizeMode={'stretch'}
          style={styles.logoIcon}
          source={Images.MuvLogo}
        />
      )}

      {hideBell ? (
        <Text>{'         '}</Text>
      ) : (
        <TouchableOpacity
          onPress={goToNotificationScreen}
          style={styles.headerRightIconButton}>
          <BellIcon
            color={Colors.white}
            height={ICON_SIZE.m}
            width={ICON_SIZE.m}
          />
          <Badge
            count={getNotificationCount}
            containerStyle={styles.badgeContainer}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...ROW,
    backgroundColor: Colors.settingHeader,
    paddingHorizontal: 0,
  },
  headerRightIconButton: {
    padding: responsiveFontSize(1),
  },
  backButton: {transform: [{rotateY: '180deg'}]},
  title: {
    color: Colors.darkText,
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },
  logoIcon: {
    height: ICON_SIZE.l,
    width: responsiveFontSize(8),
  },
  badgeContainer: {
    backgroundColor: Colors.notification,
    alignItems: 'center',
    justifyContent: 'center',
    height: Size,
    width: Size,
    borderRadius: Size / 2,
    position: 'absolute',
    borderWidth: responsiveFontSize(0.1),
    top: responsiveFontSize(0.2),
    left: -responsiveFontSize(0.5),
  },
});

export default MainHeader;
