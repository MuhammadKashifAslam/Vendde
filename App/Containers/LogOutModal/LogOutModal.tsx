import React, {useContext, useEffect, useRef, useState} from 'react';
import {useDispatch} from 'react-redux';
import {ConfirmationModel, Modal} from '../../Components';
import {ChatContext} from '../../Context';
import {clearDataOnLogout} from '../../Utilities';

const LogOutModal = ({toggleModal}: any) => {
  const ChatContextState: any = useContext(ChatContext);

  const firstTime = useRef(true);
  const [listingModalVisible, setListingModel] = useState(false);
  const dispatch = useDispatch();
  const closeListingModal = () => {
    setListingModel(false);
  };

  const onOkPressed = () => {
    clearDataOnLogout(dispatch, undefined, ChatContextState?.clientShutdown);
  };

  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
    } else {
      setListingModel((p) => !p);
    }
  }, [toggleModal]);

  return (
    <>
      <Modal
        statusBarTranslucent
        closeModal={closeListingModal}
        visible={listingModalVisible}>
        <ConfirmationModel
          type={'Log out'}
          closeModal={closeListingModal}
          data={'Are you sure you want to log out?'}
          OkPressed={onOkPressed}
        />
      </Modal>
    </>
  );
};

export default LogOutModal;
