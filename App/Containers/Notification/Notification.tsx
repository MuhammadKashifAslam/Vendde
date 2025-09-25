import React, {useEffect} from 'react';
import {FlatList, RefreshControl, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  EmptyScreenMessage,
  Header,
  NotificationLoader,
  NotificationRow,
} from '../../Components';
import {UserRole} from '../../Constants';
import {
  NotificationActions,
  PipeLineActions,
} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
// eslint-disable-next-line
import {IState} from '../../Models';
import {
  notificationRow,
  NotificationType,
} from '../../Models/ReduxModels/Notifications_types';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {keyExtractor} from '../../Utilities';

const Notifications = ({navigation}: any) => {
  const user = useSelector((state: IState) => state?.user?.user);
  const dispatch = useDispatch();
  const getNotificationList = useSelector(
    (state: IState) => state.notifications?.getNotificationList
  );

  useEffect(() => {
    getNotificationData();

    let list: any[] = [];

    getNotificationList?.data?.forEach((item: any) => {
      if (item?.notificationType) {
        let found = list?.find((innerItem: any) => {
          return innerItem.notificationType === item?.notificationType;
        });

        if (!found) {
          list.push(item);
        }
      }
    });

    list?.forEach((item: any) => {
      __DEV__ &&
        console.log(
          JSON.stringify(
            `${item?.notificationType}, ${item?.navigationId}, ${item?.pipelineId}, ${item?.notificationId} `,
            null,
            8
          )
        );
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getNotificationData = () => {
    setTimeout(() => {
      dispatch(NotificationActions.getNotificationListRequest());
    }, 1);
  };

  const onRefresh = () => {
    getNotificationData();
  };

  const onItemPressed = (item: notificationRow) => {
    if (item && item?.navigateUrl?.includes('Venddor/PipeLines')) {
      if (user?.roleId === UserRole?.member) {
        navigation.navigate(ROUTE.MYCARS);
        return;
      }

      if (item?.navigationId === '0' || item?.pipelineId === '0') {
        navigation.navigate(ROUTE.MUVERPIPELINE, {
          screen: ROUTE.MUVERPIPELINEFIRST,
        });

        return;
      }

      dispatch(
        PipeLineActions.setSelectedPipelineMember({
          id: item?.navigationId,
          funnelTypeId: 2 || 3,
          vehicleForNotification: item?.pipelineId,
          profilePicture: item?.senderPicture,
          imageUrl: item?.senderPicture,
        })
      );

      dispatch(PipeLineActions.setSelectedIndex(0));
      dispatch(PipeLineActions.setSelectedIndexInprocess(0));

      setTimeout(() => {
        navigation.navigate(ROUTE.MUVERPIPELINE, {
          screen: ROUTE.MUVERPIPELINEGARAGE,
          params: {
            type: 'member',
          },
        });
      }, 1000);
      return;
    }

    //TODO: not done

    if (item && item?.navigateUrl?.includes('Vendealer/PipeLines')) {
      if (user?.roleId === UserRole?.member) {
        navigation.navigate(ROUTE.MYCARS);
        return;
      }

      if (item?.navigationId === '0' || item?.pipelineId === '0') {
        navigation.navigate(ROUTE.MUVERPIPELINE);
        return;
      }

      dispatch(
        PipeLineActions.setSelectedPipelineMember({
          id: item?.navigationId,
          funnelTypeId: 2 || 3,
          vehicleForNotification: item?.pipelineId,
          profilePicture: item?.senderPicture,
          imageUrl: item?.senderPicture,
        })
      );

      dispatch(PipeLineActions.setSelectedIndex(0));
      dispatch(PipeLineActions.setSelectedIndexInprocess(0));

      let myMember = {
        userId: item?.navigationId,
        firstName: '',
        lastName: '',
        imageUrl: item?.senderPicture,
        type: getType(item),
      };
      dispatch(PipeLineActions.setSelectedMemberPipelineRequest(myMember));

      setTimeout(() => {
        navigation.navigate(ROUTE.MUVERPIPELINE, {
          screen: ROUTE.MUVERPIPELINEGARAGE,
          params: {
            type: getType(item),
          },
        });
      }, 1000);
      return;
    }

    if (item && item?.navigateUrl?.includes('Marketplace')) {
      if (item?.navigationId) {
        navigation.navigate(
          ROUTE.ListingVehicleDetails,

          {
            vehicle: item?.navigationId,
            useGarageId: true,
          }
        );
      } else {
        navigation.navigate(ROUTE.MARKETPLACE);
      }
      return;
    }

    if (item && item?.navigateUrl?.includes('Venddor/Chats')) {
      let name = item?.senderName?.split(' ');

      let user = {
        userId: item?.navigationId,
        imageUrl: item?.senderPicture,
        firstName: name[0],

        lastName: name?.length > 1 ? name[name?.length - 1] : '',
      };

      navigation.navigate(ROUTE.CHATROOM, {item: user});

      return;
    }

    if (item && item?.navigateUrl?.includes('ProfileGarage')) {
      if (user?.roleId === UserRole?.member) {
        navigation.navigate(ROUTE.MYCARS);
      } else {
        navigation.navigate(ROUTE.MUVERPIPELINE);
      }

      return;
    }

    return;
  };

  const getType = (item: any) => {
    return item?.notificationType === '' + NotificationType.PipeLineDealPool
      ? 'pool'
      : 'venddor';
  };

  const renderItem = ({item}: any) => {
    return <NotificationRow onPress={onItemPressed} item={item} />;
  };

  const getChecked = () => {
    return (
      getNotificationList?.loading &&
      (getNotificationList?.data === null ||
        getNotificationList?.data?.length === 0)
    );
  };

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Notifications'}
        onBackPress={navigation.goBack}
      />

      {getChecked() ? (
        <NotificationLoader />
      ) : (
        <FlatList
          contentContainerStyle={
            getNotificationList?.data && getNotificationList?.data.length
              ? LISTPADDINGBOTTOM
              : styles.contentContainer
          }
          showsVerticalScrollIndicator={false}
          data={getNotificationList?.data}
          ListEmptyComponent={
            <EmptyScreenMessage
              message={EMPTY_List_MESSAGE.NO_NOTIFICATION}
              imageStyle={styles?.imageStyle}
            />
          }
          initialNumToRender={10}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              progressBackgroundColor={Colors.tabBarColor}
              refreshing={getNotificationList?.loading}
              onRefresh={onRefresh}
            />
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  contentContainer: {
    paddingHorizontal: '5%',

    flexGrow: 1,

    alignItems: 'center',
    justifyContent: 'center',
  },
  imageStyle: {
    height: responsiveHeight(18),
    width: responsiveWidth(30),
    alignSelf: 'center',
    justifyContent: 'center',
    paddingLeft: responsiveWidth(5),
  },
});

export default Notifications;
