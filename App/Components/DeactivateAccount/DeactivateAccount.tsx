import React, {useContext, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Button, ConfirmationModal, Modal, PasswordVerificationModal} from '../';
import {Toast_Types, contactUsNumber, UserRole} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {catchError, clearDataOnLogout, onMessage} from '../../Utilities';
interface Props {
  type?: 'DeactivateAccount';
}

const DeactivateAccount: React.FC<Props> = ({type}) => {
  const dispatch = useDispatch();
  const ChatContextState: any = useContext(ChatContext);

  const [modalVisible, setmodalVisible] = useState(false);

  const user = useSelector((state: IState) => state?.user?.user);

  const [passwordModal, setpasswordModal] = useState(false);
  const [confirmationModal, setconfirmationModal] = useState(false);

  const [failedModalVisible, setfailedModalVisible] = useState(false);

  const password = useRef('');
  const onDeactivatePress = () => {
    if (type === 'DeactivateAccount') {
      if (user?.roleId === UserRole?.member) {
        setpasswordModal(false);
        setconfirmationModal(true);
        setfailedModalVisible(false);
      } else {
        setfailedModalVisible(true);
        setpasswordModal(false);
        setconfirmationModal(false);
      }
    } else {
      if (user?.roleId === UserRole?.member) {
        setpasswordModal(true);
        setconfirmationModal(false);
        setfailedModalVisible(false);
      } else {
        setfailedModalVisible(true);
        setpasswordModal(false);
        setconfirmationModal(false);
      }
    }

    setmodalVisible(true);
  };

  const closeModal = () => {
    setmodalVisible(false);
    setpasswordModal(false);
    setconfirmationModal(false);
    setfailedModalVisible(false);
  };
  const onChangePassword = (text: any) => {
    password.current = text;
  };

  const onPasswordSuccess = () => {
    setconfirmationModal(true);
    setpasswordModal(false);
  };

  const removeData = () => {
    type === 'DeactivateAccount'
      ? dispatch(
          UserActions.deActivateAccountRequest(
            onDeletedSuccesfully,
            onDeletedFailed
          )
        )
      : dispatch(
          UserActions.closeMyAccountRequest(
            onDeletedSuccesfully,
            onDeletedFailed
          )
        );

    closeModal();
  };

  const onDeletedSuccesfully = () => {
    catchError(
      `Your account has been ${
        type === 'DeactivateAccount' ? 'deactivate' : ' deleted'
      } successfully`,
      Toast_Types.success
    );
    clearDataOnLogout(dispatch, undefined, ChatContextState?.clientShutdown());
  };

  const onDeletedFailed = () => {
    setmodalVisible(true);
    setfailedModalVisible(true);
    setpasswordModal(false);
    setconfirmationModal(false);
  };

  const contactU = () => {
    onMessage(contactUsNumber);
  };

  return (
    <View style={styles.container}>
      <Button
        onPress={onDeactivatePress}
        style={[
          styles.button,
          type === 'DeactivateAccount'
            ? styles.deactivateAccount
            : styles.deleteAccount,
        ]}
        title={
          type === 'DeactivateAccount'
            ? 'Deactivate Account'
            : 'Delete Account & Content'
        }
        titleStyle={styles.buttonTitle}
      />

      <Modal visible={modalVisible} closeModal={closeModal}>
        {passwordModal ? (
          <PasswordVerificationModal
            type={'verifyPassword'}
            onCrossPress={closeModal}
            onPasswordSuccess={onPasswordSuccess}
            onChangePassword={onChangePassword}
          />
        ) : null}

        {confirmationModal ? (
          <ConfirmationModal
            closeModal={closeModal}
            onPressYes={removeData}
            title={`Are you sure you want to ${
              type === 'DeactivateAccount'
                ? 'deactivate your account'
                : 'delete your account & all its content?'
            } `}
            subTitle={
              'By clicking YES, you agree that all of your data will be lost, and unrecoverable.\n\nIf you are currently enrolled in an agreement with Vendde, your account deletion may be delayed until the expiration of the agreement.'
            }
          />
        ) : null}

        {failedModalVisible ? (
          <ConfirmationModal
            onPressYes={contactU}
            closeModal={closeModal}
            type={'singleButton'}
            title={`We are sorry your account cannot be  ${
              type === 'DeactivateAccount' ? 'deactivated' : 'deleted'
            } at this point as you have ongoing transactions`}
            subTitle={
              'You are currently enrolled in an agreement with Vendde, Contact us or send us email at contact@vendde.com'
            }
          />
        ) : null}
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: '5%',
  },

  button: {
    backgroundColor: Colors.favorite,
    height: responsiveHeight(7),
    ...BORDERRADIUSNew,
  },
  buttonTitle: {
    textTransform: 'capitalize',
  },
  deactivateAccount: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  deleteAccount: {
    backgroundColor: Colors.deleteAccount,
  },

  contactButton: {
    marginTop: '15%',
  },
});

export default DeactivateAccount;
