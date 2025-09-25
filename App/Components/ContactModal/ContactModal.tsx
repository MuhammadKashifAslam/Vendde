import React, {useContext, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {GradientButton, Header, TextInput} from '../../Components';
import {FONT_SIZE, Toast_Types} from '../../Constants';
// eslint-disable-next-line
import {TwilioService} from '../../Containers/Chat/Twilio-service';
import {IState} from '../../Models';
import {UserData} from '../../Models/UserData';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {catchError, GetUniqueChannelName} from '../../Utilities';
import Loader from '../Loader/Loader';
import {ChatActions, MuverActions} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';

export interface Props {
  closeModal?(): void;
  muver?: UserData;
}
const ContactModal = ({closeModal, muver}: any) => {
  const dispatch = useDispatch();
  const ChatContextState: any = useContext(ChatContext);

  const user = useSelector((state: IState) => state?.user?.user);
  const initiateChat = useSelector(
    (state: IState) => state?.chat?.initiateChat
  );
  const firstTime = useRef(true);
  const [sendLoader, setsendLoader] = useState(false);
  const [message, setMessage]: any = useState('');
  const onMessageWrite: any = (text: any) => {
    setMessage(text);
  };

  const getToken = (onSuccess: any) => {
    const payload = {
      userId: user?.userId,
      param: null,
    };
    dispatch(ChatActions.initiateChatRequest(payload, '', onSuccess));
  };
  const addVendealer = (list: any) => {
    ChatContextState?.addVendealer(
      GetUniqueChannelName(muver?.userId, user?.userId),
      list
    );
  };
  const saveChannel = async () => {
    dispatch(MuverActions.getAllVendealersRequest('', addVendealer));

    // channel.add(muver?.email);
    // return channel;
  };

  const sms = () => {
    let channelName = GetUniqueChannelName(muver?.userId, user?.userId);
    let payload = {
      instance: channelName,
      message: message?.trim(),
      param: 'private',
    };

    ChatContextState.sendMessage(
      message?.trim(),
      muver?.userId,
      user?.userId,
      {
        authorImg: user?.imageUrl,
      },
      payload,
      muver?.email
    )
      .then(() => {
        saveChannel();
        setsendLoader(false);
        setMessage(null);
        catchError('Message sent successfully', Toast_Types.success);
      })
      .catch(() => {
        setsendLoader(false);

        catchError('something went wrong', Toast_Types.error);
      });
  };

  return (
    <View style={styles.container}>
      <Header
        style={styles.header}
        onBackPress={closeModal}
        title={'Message'}
      />
      <Loader loading={sendLoader} fullScreen />

      <ScrollView keyboardShouldPersistTaps={'handled'}>
        <TextInput
          onChangeText={onMessageWrite}
          placeholder={'Type here'}
          placeholderTextColor={Colors.dimWhite}
          style={[
            styles.input,
            !message
              ? {borderColor: Colors.greyText}
              : {borderColor: Colors.primaryButton},
          ]}
          value={message}
        />
        <GradientButton
          title={'Send Message'}
          style={styles.button}
          disabled={!message}
          onPress={sms}
        />
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    backgroundColor: Colors.transparent,
    ...BORDERRADIUS,
  },
  header: {
    paddingTop: 0,
    bottom: responsiveHeight(2),
  },

  chatWith: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    fontFamily: Fonts.light,
    alignSelf: 'center',
    marginTop: '3%',
  },

  button: {
    width: '50%',
    alignSelf: 'center',
  },

  input: {
    marginBottom: responsiveHeight(8),
    borderBottomWidth: responsiveHeight(0.1),
    width: responsiveWidth(88),
    alignSelf: 'center',
    paddingTop: responsiveHeight(1.5),
    marginTop: '5%',
  },

  title: {
    color: 'white',
    fontSize: FONT_SIZE.medium,
    alignSelf: 'center',
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
  },
});

export default ContactModal;
