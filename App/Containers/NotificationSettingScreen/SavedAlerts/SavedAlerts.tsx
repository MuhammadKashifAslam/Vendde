import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';

import {useDispatch, useSelector} from 'react-redux';
import {
  ConfirmationModal,
  EmptyScreenMessage,
  Loader,
  Modal,
} from '../../../Components';
import {FONT_SIZE, UserRole} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {keyExtractor} from '../../../Utilities';
import SavedAlertItem from './SavedAlertItem';

interface Props {}

const SavedAlerts: React.FC<Props> = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: IState) => state?.user?.user);
  const memberSpecificAlertsByMuver = useSelector(
    (state: IState) => state?.user?.MemberSpecificAlertsByMuver
  );
  const [memberList, setmemberList]: any = useState({});
  const [selectedAlertToRemove, setselectedAlertToRemove]: any = useState(null);
  const [modelClosed, setmodelClosed]: any = useState(true);
  const deleteAlert = useSelector((state: IState) => state?.user?.deleteAlert);
  const [firstCount, setfirstCount]: any = useState(0);
  const [secondCount, setsecondCount]: any = useState(0);
  const [alertList, setalertList]: any = useState([]);
  const [selectedmember, setselectedmember]: any = useState(null);

  const onRemovePressed = (item) => {
    setselectedAlertToRemove(item);
    setmodelClosed(false);
  };
  const renderItem = ({item, index}: any) => {
    return (
      <SavedAlertItem
        alertNumber={index + 1}
        item={item}
        onRemovePressed={onRemovePressed}
      />
    );
  };

  useEffect(() => {
    if (secondCount >= 1) {
      setalertList(memberSpecificAlertsByMuver?.data);
      setsecondCount(firstCount + 1);
    } else {
      setsecondCount(firstCount + 1);
      return;
    }
  }, [memberSpecificAlertsByMuver.loading]);

  useEffect(() => {
    setmemberList(user?.alertsAssignedTo);
    setalertList(user?.userAlertsForMobile);

    setselectedmember(user.userId);
  }, [user]);

  const unSave = () => {
    setmodelClosed((p) => !p);
  };

  const onRemoveAlert = () => {
    let payload = {
      alertId: selectedAlertToRemove.alertId,
      alertAssingedToUserIds: selectedAlertToRemove.alertAssingedToUserIds,
      userId: selectedAlertToRemove.userId,
      DeleteAlertFor: user?.roleId === UserRole?.venddor ? selectedmember : 0,
    };

    dispatch(UserActions.deleteAlertRequest(payload, onSuccess));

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

  const onSuccess = (data) => {
    setalertList(data);
    //TODO: remove deleteAlert selector
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Saved alerts</Text>
      {memberSpecificAlertsByMuver.loading || deleteAlert.loading ? (
        <Loader loading={true} />
      ) : (
        <FlatList
          // style={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={alertList}
          contentContainerStyle={styles.contentContainerStyle}
          // numColumns={2}
          // columnWrapperStyle={styles.columnWrapperStyle}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListEmptyComponent={
            <EmptyScreenMessage
              detailsStyle={styles.emptyListDescriptionStyle}
              message={{
                details: EMPTY_List_MESSAGE.NO_ALERTS.heading,
              }}
            />
          }
        />
      )}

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
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: responsiveHeight(2.6),
  },
  heading: {
    fontSize: FONT_SIZE.x5Large,
    fontFamily: Fonts.bold,
    marginBottom: '5%',
    color: Colors.white,
  },
  contentContainerStyle: {
    flex: 1,
  },
  emptyListDescriptionStyle: {
    marginTop: '15%',
    alignSelf: 'flex-start',
    textAlign: 'left',
  },
});

export default SavedAlerts;
