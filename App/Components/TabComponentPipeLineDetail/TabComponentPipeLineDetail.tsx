import {
  createMaterialTopTabNavigator,
  MaterialTopTabNavigationOptions,
} from '@react-navigation/material-top-tabs';
import React, {useRef} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Image} from '..';
import {FunnelTypes, TopTabBarOptions} from '../../Constants';
import {
  default as PipeLineMuverChat,
  default as PipeLineMuvologistChat,
} from '../../Containers/Chat/pipeLineChat';
import FavouritesScreen from '../../Containers/PipelineDetail/FavouritesTab';
import GarageScreen from '../../Containers/PipelineDetail/GarageTab';
import FilterScreen from '../../Containers/PipelineDetail/InProcessTab';
import {
  FillFavorite,
  FilterMuv,
  GarageIcon,
  Logo,
  MuvologistChat,
} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import Loader from '../Loader/Loader';
import TwoSideChat from '../MuvologistTwoSideChat/MuvologistTwoSideChat';
export interface Props {
  route?: any;
  focused?: any;
  selectedPipelineMember?: any;
  muverImage?: any;
  role?: any;
}
const getTabBarIcon: React.FC<Props> = ({
  route: {name},
  focused,
  selectedPipelineMember,
  muverImage,
  role,
}) => {
  let Icon = MuvologistChat;
  let size = responsiveFontSize(2.5);
  if (name === ROUTE.FilterScreen) {
    Icon = FilterMuv;
    size = responsiveFontSize(3);
  } else if (name === ROUTE.GarageScreen) {
    Icon = GarageIcon;
    size = responsiveFontSize(2.5);
  } else if (name === ROUTE.PipeLineMuvologistChat) {
    Icon = Logo;
    size = responsiveFontSize(4);
  } else if (name === ROUTE.FAVOURITEVEHICLES) {
    Icon = FillFavorite;
    size = responsiveFontSize(3.5);
  }
  return (
    <View style={styles.iconView}>
      {name === ROUTE.PipeLineMuvologistChat ? (
        role === 3 ? (
          <TwoSideChat
            uriMember={selectedPipelineMember?.profilePicture}
            uriMuver={muverImage}
          />
        ) : (
          <Icon
            width={size}
            height={size}
            fill={Colors.white}
            color={focused ? Colors.white : Colors.lightText}
          />
        )
      ) : name === ROUTE.PipeLineMuverChat ? (
        <Image
          size={responsiveFontSize(3.3)}
          circular
          style={styles.chatStyleImage}
          placeHolderType={'User'}
          loaderType={'ActivityIndicator'}
          source={{
            uri:
              role === 3
                ? muverImage
                : selectedPipelineMember?.profilePicture ||
                  selectedPipelineMember?.imageUrl ||
                  null,
          }}
        />
      ) : (
        <Icon
          width={size}
          height={size}
          fill={Colors.white}
          color={focused ? Colors.white : Colors.lightText}
        />
      )}
    </View>
  );
};
const lazyPlaceholder = () => {
  return <Loader style={styles.container} loading={true} />;
};
const TopTabBarStack = createMaterialTopTabNavigator();
const TopTabBarNav = () => {
  const selectedPipelineMember = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );
  const role = useSelector((state: IState) => state.user.user?.roleId);
  const selectedPipeLine = useSelector(
    (state: IState) => state.pipeline.selectedPipeLine
  );
  let muverImage = selectedPipeLine?.assignedUser?.imageUrl || '';
  const topTabBarOptions = ({route}: any): MaterialTopTabNavigationOptions => ({
    tabBarIcon: (props) =>
      getTabBarIcon({
        ...props,
        route,
        selectedPipelineMember,
        muverImage,
        role,
      }),
    tabBarShowLabel: false,
    ...TopTabBarOptions.screenOptions,
    swipeEnabled: true,
    lazy: true,
    lazyPlaceholder: lazyPlaceholder,
  });
  return (
    <TopTabBarStack.Navigator
      screenOptions={topTabBarOptions}
      backBehavior={'none'}
      initialRouteName={
        selectedPipelineMember?.funnelTypeId === FunnelTypes.Consign ||
        selectedPipelineMember?.funnelTypeId === FunnelTypes.Sell
          ? ROUTE.GarageScreen
          : ROUTE.FilterScreen
      }>
      <TopTabBarStack.Screen
        name={ROUTE.FilterScreen}
        component={FilterScreen}
      />
      <TopTabBarStack.Screen
        name={ROUTE.GarageScreen}
        component={GarageScreen}
      />
      <TopTabBarStack.Screen
        name={ROUTE.PipeLineMuverChat}
        component={PipeLineMuverChat}
        initialParams={{
          from: role === 3 ? ROUTE.PipeLineMuverChat : ROUTE.PipeLineMemberChat,
        }}
      />
      <TopTabBarStack.Screen
        name={ROUTE.PipeLineMuvologistChat}
        component={PipeLineMuvologistChat}
        initialParams={{
          from: role === 3 ? ROUTE.PipeLineMuvologistChat : ROUTE.VENDDEAGENCY,
        }}
      />
      <TopTabBarStack.Screen
        name={ROUTE.FAVOURITEVEHICLES}
        component={FavouritesScreen}
      />
    </TopTabBarStack.Navigator>
  );
};
const IconTabBarForMuvologist = () => {
  return <TopTabBarNav />;
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBgColor,
  },
  chatStyleImage: {
    backgroundColor: Colors.lightGrey,
  },
  iconView: {
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(3),
  },
});

export default IconTabBarForMuvologist;
