import React, {useEffect, useState} from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  EmptyScreenMessage,
  GradientButton,
  Header,
  Image,
  Loader,
  Modal,
  NotificationMemberLoader,
  NotificationSwitch,
  SearchBar,
} from '../../Components';
import {FONT_SIZE, PlaceHolders, UserRole} from '../../Constants';

import {UserActions} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
// eslint-disable-next-line
import {notification_Setting_Data} from '../../Constants/MetaData';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, DISABLED} from '../../Themes/Helpers';
import ConfirmationModal from './ConfirmationModal';
import SavedAlerts from './SavedAlerts/SavedAlerts';

const NotificationSetting = ({navigation}: any) => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state?.user?.user);
  const userDetailRequest = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const addupdateusernotifications = useSelector(
    (state: IState) => state?.user?.addupdateusernotifications
  );

  const getMembersOfConnectedMuver = useSelector(
    (state: IState) => state?.user?.getMembersOfConnectedMuver
  );
  const deleteAlert = useSelector((state: IState) => state?.user?.deleteAlert);

  const getMembersToWhomeAlertsAssigned = useSelector(
    (state: IState) => state?.user?.getMembersToWhomeAlertsAssigned
  );

  const [alertList, setalertList]: any = useState({});
  const [memberList, setmemberList]: any = useState({});
  const [modelClosed, setmodelClosed]: any = useState(true);
  const [searchedMember, setsearchedMember]: any = useState(null);

  useEffect(() => {
    dispatch(UserActions.userdetailRequest());
  }, []);

  const [firstCount, setfirstCount]: any = useState(0);

  const unSave = () => {
    setmodelClosed((p) => !p);
  };

  useEffect(() => {
    if (firstCount >= 1 && searchedMember) {
      setmemberList(getMembersOfConnectedMuver.data);
      setfirstCount(firstCount + 1);
    } else if (firstCount >= 1 && !searchedMember) {
      setmemberList(user?.alertsAssignedTo);
      setmemberList(getMembersOfConnectedMuver.data);

      if (getMembersOfConnectedMuver.data === null) {
        setmemberList(user?.alertsAssignedTo);
        setmemberList(getMembersOfConnectedMuver.data);
      }
    } else {
      setfirstCount(firstCount + 1);
      return;
    }
    setfirstCount(firstCount + 1);
  }, [getMembersOfConnectedMuver.loading]);

  useEffect(() => {
    setmemberList(user?.alertsAssignedTo);
    setalertList(user?.userAlertsForMobile);
    setselectedmember(user.userId);

    if (user.userNotificationSettings) {
      const newarray = user.userNotificationSettings.map((item: any) => {
        setemailnotifications(item.isEmailNotification);
        setmuvinventory(item.isMuvInventory);
        setpromotions(item.isPromotions);
        seteventsandsurveys(item.isEventAndSurveys);
        setisAlerts(item.isAlerts);
        setisAlertNotification(item.isAlertNotification);
        submitdatalist[0].isEmailNotification = item.isEmailNotification;
        submitdatalist[0].isAlerts = item.isAlerts;
        submitdatalist[0].isMuvInventory = item.isMuvInventory;
        submitdatalist[0].isPromotions = item.isPromotions;
        submitdatalist[0].isAlertNotification = item.isAlertNotification;
        submitdatalist[0].isEventAndSurveys = item.isEventAndSurveys;
        submitdatalist[0].userId = item.userId;
        return item;
      });
    }
  }, [user]);
  const [selectedmember, setselectedmember]: any = useState(null);
  const [emailnotifications, setemailnotifications]: any = useState(false);
  const [isAlerts, setisAlerts]: any = useState(false);
  const [muvinventory, setmuvinventory]: any = useState(false);
  const [promotions, setpromotions]: any = useState(false);
  const [eventsandsurveys, seteventsandsurveys]: any = useState(false);
  const [isAlertNotification, setisAlertNotification]: any = useState(false);
  const [changesMake, setchangesMake]: any = useState(false);
  const [selectedAlertToRemove, setselectedAlertToRemove]: any = useState(null);

  const toggleisAlertsSwitch = () => {
    setchangesMake(true);

    setisAlerts((previousState) => !previousState),
      editsubmitdatalist(!isAlerts, 'isAlerts');
  };
  const [submitdatalist, setsubmitlist]: any = useState([
    {
      isEmailNotification: emailnotifications,
      isMuvInventory: muvinventory,
      isPromotions: promotions,
      isEventAndSurveys: eventsandsurveys,
      isAlerts: isAlerts,
      isAlertNotification: isAlertNotification,
      userId: 0,
    },
  ]);

  const savechanges = () => {
    dispatch(UserActions.addupdatenotificationsRequest(submitdatalist[0]));
  };
  const selectedMemberAlerts = (userId: any) => {
    dispatch(UserActions.getMemberSpecificAlertsByMuverRequest(userId));
  };
  const keyExtractor = (item: any, index: any) => index.toString();

  const userIcon = ({item}: any) => {
    return user?.userId === item?.userId ? null : (
      <TouchableOpacity
        style={styles.userImageWrapper}
        onPress={() => {
          setselectedmember(item?.userId), selectedMemberAlerts(item?.userId);
        }}>
        <View
          style={[
            styles.userImageView,
            selectedmember === item.userId ? styles.selectedUser : null,
          ]}>
          <Image
            style={styles.userImage}
            source={{
              uri: item.imageUrl ? item.imageUrl : 'asl',
            }}
          />
        </View>
        <View style={styles.memberNAmeWrapper}>
          <Text
            numberOfLines={1}
            numColumns={0}
            style={[
              styles.userName,
              selectedmember === item.userId ? styles.selecteduserName : null,
            ]}>
            {item.firstName.length > 10
              ? item.firstName.substring(0, 10 - 3) + '...'
              : item.firstName}
          </Text>
          <Text
            numberOfLines={1}
            numColumns={0}
            style={[
              styles.userName,
              selectedmember === item.userId ? styles.selecteduserName : null,
            ]}>
            {item.lastName.length > 10
              ? item.lastName.substring(0, 10 - 3) + '...'
              : item.lastName}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  useEffect(() => {
    setalertList(deleteAlert?.data);
  }, [deleteAlert]);

  useEffect(() => {
    setmemberList(getMembersToWhomeAlertsAssigned?.data);
  }, [getMembersToWhomeAlertsAssigned.loading]);
  const onRemoveAlert = () => {
    let payload = {
      alertId: selectedAlertToRemove.alertId,
      alertAssingedToUserIds: selectedAlertToRemove.alertAssingedToUserIds,
      userId: selectedAlertToRemove.userId,
      DeleteAlertFor: user?.roleId === UserRole?.venddor ? selectedmember : 0,
    };

    dispatch(UserActions.deleteAlertRequest(payload));

    setTimeout(() => {
      user?.roleId === UserRole?.venddor
        ? dispatch(
            UserActions.getMembersToWhomeAlertsAssignedRequest(user?.userId)
          )
        : null;
    }, 100);

    setselectedmember(user?.userId);
    setmodelClosed((p) => !p);
  };

  const editsubmitdatalist = (text: any, field: any) => {
    if ({text} !== null) {
      let obj = [...submitdatalist];

      if (field === 'isEmailNotification') {
        if (obj) obj[0].isEmailNotification = text;

        if (text === false) {
          // obj[0].isMuvInventory = false;
          // obj[0].isPromotions = false;
          // obj[0].isEventAndSurveys = false;
          obj[0].isMuvInventory = muvinventory;
          obj[0].isPromotions = promotions;
          obj[0].isEventAndSurveys = eventsandsurveys;
        } else {
          obj[0].isMuvInventory = muvinventory;
          obj[0].isPromotions = promotions;
          obj[0].isEventAndSurveys = eventsandsurveys;
        }
      } else if (field === 'isAlerts') {
        if (obj) obj[0].isAlerts = text;
        if (text === false) {
          obj[0].isAlertNotification = false;
        } else {
          obj[0].isAlertNotification = isAlertNotification;
        }
      } else if (field === 'muvinventory') {
        if (obj) obj[0].isMuvInventory = text;
      } else if (field === 'promotions') {
        if (obj) obj[0].isPromotions = text;
      } else if (field === 'eventsandsurveys') {
        if (obj) obj[0].isEventAndSurveys = text;
      } else if (field === 'isAlertNotification') {
        if (obj) obj[0].isAlertNotification = text;
      }
      setsubmitlist([...obj]);
    }
  };

  const onNotificationsToogleSwitch = () => {
    setchangesMake(true);
    setemailnotifications((previousState) => !previousState),
      editsubmitdatalist(!emailnotifications, 'isEmailNotification');
  };

  const onVenddeInventoryToogleSwitch = () => {
    setchangesMake(true);

    setmuvinventory(!muvinventory);
    editsubmitdatalist(!muvinventory, 'muvinventory');
  };

  const onPromotionsToogleSwitch = () => {
    setchangesMake(true);

    setpromotions(!promotions);
    editsubmitdatalist(!promotions, 'promotions');
  };

  const onEventsAndSurveysToogleSwitch = () => {
    setchangesMake(true);
    seteventsandsurveys(!eventsandsurveys);
    editsubmitdatalist(!eventsandsurveys, 'eventsandsurveys');
  };

  const onOnlyNotifyMeToogleSwitch = () => {
    setchangesMake(true);

    setisAlertNotification(!isAlertNotification);
    editsubmitdatalist(!isAlertNotification, 'isAlertNotification');
  };

  const onSearchTextChanged = (text) => {
    setsearchedMember(text);
    if (text) {
      dispatch(UserActions.getMembersOfConnectedMuverRequest(text));
    } else {
      setmemberList(user?.alertsAssignedTo);
    }
  };
  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Notifications'}
        onBackPress={navigation.goBack}
      />

      {userDetailRequest.loading || addupdateusernotifications.loading ? (
        <Loader loading={true} />
      ) : (
        <ScrollView style={styles.SubContainer}>
          <NotificationSwitch
            titleStyle={styles.heading}
            onSwitchValueChange={onNotificationsToogleSwitch}
            switchValue={emailnotifications}
            item={notification_Setting_Data?.heading}
          />
          <NotificationSwitch
            item={notification_Setting_Data?.venddeInventory}
            onSwitchValueChange={onVenddeInventoryToogleSwitch}
            switchValue={muvinventory}
            disabled={!emailnotifications}
          />
          <NotificationSwitch
            item={notification_Setting_Data?.promotion}
            switchValue={promotions}
            onSwitchValueChange={onPromotionsToogleSwitch}
            disabled={!emailnotifications}
          />
          <NotificationSwitch
            item={notification_Setting_Data?.eventAndSurvey}
            switchValue={eventsandsurveys}
            onSwitchValueChange={onEventsAndSurveysToogleSwitch}
            disabled={!emailnotifications}
          />
          <NotificationSwitch
            item={notification_Setting_Data?.getAlerts}
            onSwitchValueChange={toggleisAlertsSwitch}
            switchValue={isAlerts}
          />
          <NotificationSwitch
            onSwitchValueChange={onOnlyNotifyMeToogleSwitch}
            switchValue={isAlertNotification}
            item={notification_Setting_Data?.notifyOnlyOnVendde}
            disabled={!isAlerts}
          />

          {user && user.roleId === UserRole?.venddor ? (
            <View style={styles.searchMemberWrapper}>
              <SearchBar
                style={styles.searchBar}
                textInputContainer={styles.textInputContainer}
                textInputStyle={styles.textInput}
                value={searchedMember}
                withIcon
                onChangeText={onSearchTextChanged}
                placeholderTextColor={Colors?.placeholderColor}
                placeholder={PlaceHolders?.searchMember}
              />
              <View style={styles.searchMemberListWrapper}>
                <View style={styles.linearGradientStyle}>
                  <LinearGradient
                    colors={[
                      'rgba(17, 16, 20, 1)',
                      'rgba(17, 16, 20, 0.9)',
                      'rgba(17, 16, 20, 0.8)',
                      'rgba(17, 16, 20, 0.9)',
                      'rgba(17, 16, 20, 1)',
                    ]}>
                    <TouchableOpacity
                      style={[styles.userImageWrapper, styles.extraHight]}
                      onPress={() => {
                        setselectedmember(user.userId),
                          // setalertList(user?.userAlertsForMobile);
                          selectedMemberAlerts(user?.userId);
                      }}>
                      <View
                        style={[
                          styles.userImageView,
                          selectedmember === user.userId
                            ? styles.selectedUser
                            : null,
                        ]}>
                        <Image
                          style={styles.userImage}
                          resizeMethod={'scale'}
                          source={{
                            uri: user.imageUrl ? user.imageUrl : 'asl',
                          }}
                        />
                      </View>
                      <View style={styles.memberNAmeWrapper}>
                        <Text
                          numberOfLines={1}
                          numColumns={0}
                          style={[
                            styles.userName,
                            selectedmember === user.userId
                              ? styles.selecteduserName
                              : null,
                          ]}>
                          Myself
                        </Text>
                      </View>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>

                {getMembersOfConnectedMuver.loading ||
                getMembersToWhomeAlertsAssigned.loading ? (
                  <NotificationMemberLoader />
                ) : (
                  <FlatList
                    contentContainerStyle={styles.LISTIPADDINGRight}
                    showsHorizontalScrollIndicator={true}
                    data={memberList}
                    horizontal
                    keyExtractor={keyExtractor}
                    renderItem={userIcon}
                    ListEmptyComponent={
                      <EmptyScreenMessage
                        message={{
                          details: EMPTY_List_MESSAGE.NO_MEMBERS.heading,
                        }}
                        detailsStyle={styles.emptyScreenMessageDetials}
                      />
                    }
                  />
                )}
              </View>
            </View>
          ) : null}

          <SavedAlerts />

          <GradientButton
            disabled={!changesMake}
            onPress={savechanges}
            title={'Save Changes'}
            style={[styles.button, !changesMake ? DISABLED : null]}
            titleStyle={styles.buttonTitle}
          />

          <Modal visible={!modelClosed} closeModal={unSave}>
            <ConfirmationModal
              closeModal={unSave}
              onPressYes={onRemoveAlert}
              title={'Are you sure you want to delete this alert?'}
              subTitle={
                'By clicking YES, you will no longer receive notifications when a new vehicle is added to the marketplace that matches this saved filter.'
              }
            />
          </Modal>
        </ScrollView>
      )}
    </View>
  );
};

export default NotificationSetting;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  extraHight: {height: responsiveHeight(15)},
  linearGradientStyle: {
    height: responsiveFontSize(14),
    width: responsiveFontSize(11),
    position: 'absolute',
    zIndex: 1,
  },
  userImage: {
    height: '100%',
    width: '100%',
  },
  selectedUser: {
    borderWidth: responsiveHeight(0.2),
    borderColor: Colors.primaryButton,
  },
  userName: {
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
    color: Colors.white,
  },
  textInputContainer: {
    flex: 1,
  },
  textInput: {
    color: Colors.darkText,
  },
  selecteduserName: {color: Colors.primaryButton},
  userImageWrapper: {alignItems: 'center'},
  userImageView: {
    height: responsiveHeight(8),
    width: responsiveHeight(8),
    borderRadius: responsiveHeight(10) / 2,
    overflow: 'hidden',
    marginHorizontal: responsiveFontSize(2),
    marginBottom: responsiveFontSize(1),
    borderColor: Colors.greyText,
    borderWidth: responsiveFontSize(0.3),
  },
  searchMemberWrapper: {
    marginBottom: responsiveFontSize(3),
  },
  searchMemberListWrapper: {
    flexDirection: 'row',

    height: responsiveHeight(15),
    marginBottom: responsiveFontSize(1),
  },
  LISTIPADDINGRight: {
    paddingStart: responsiveFontSize(11),
  },
  SubContainer: {
    flex: 1,
    paddingHorizontal: '5%',
  },
  heading: {
    fontSize: FONT_SIZE.x5Large,
  },

  button: {
    backgroundColor: Colors.primaryButton,
    marginVertical: '20%',

    width: '90%',
    ...BORDERRADIUSNew,
  },
  disabledButton: {
    backgroundColor: Colors.optionsView,
    borderRadius: 5,
  },
  buttonTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
  },

  memberNAmeWrapper: {alignItems: 'center', justifyContent: 'center'},

  emptyScreenMessageDetials: {
    alignSelf: 'flex-start',
    textAlign: 'left',
    paddingLeft: '5%',
  },
  searchBar: {
    width: '100%',
    //  backgroundColor: Colors.primaryLight,
    borderColor: Colors.optionsView,
    height: responsiveHeight(6.5),
    bottom: responsiveHeight(1),
    ...BORDERRADIUSNew,
  },
  inputContainer: {width: '100%'},
});
