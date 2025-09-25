import moment from 'moment';
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  GradientButton,
  Image,
  Loader,
  MiddleText,
  TextInput,
  Timer,
  VideoPlayer,
} from '../../Components';
import Heading from '../../Components/Heading/Heading';
import {FONT_SIZE, Mask, Toast_Types} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts, Images} from '../../Themes';
import {DISABLED} from '../../Themes/Helpers';
import {catchError, checkIfEmpty, validateEmail} from '../../Utilities';
import {BecomeVenddorStep3Data} from './MeteDataBecomeAVenddor';

// const time = moment().subtract(15, 'seconds');

const time = moment().add(15, 'seconds');

export interface Props {}

const BecomeAVenddor: React.FC<Props> = ({}) => {
  const dispatch = useDispatch();

  const [firstName, setfirstName] = useState('');
  const [lastName, setlastName] = useState('');
  const [email, setemail] = useState('');
  const [phoneNumber, setphoneNumber] = useState('');

  const [alreadyRegistered, setalreadyRegistered] = useState(false);

  const [isTimeRunning, setisTimeRunning] = useState(true);

  const getWebinarEventDetail = useSelector(
    (state: IState) => state?.user?.getWebinarEventDetail
  );

  const user = useSelector((state: IState) => state?.user?.user);

  const registerForWebinar = useSelector(
    (state: IState) => state?.user?.registerForWebinar
  );

  const videoPlayerRef = useRef();
  const onSubmit = () => {
    if (checkIfEmpty(firstName, 'Please enter your first name')) {
      return;
    }
    if (checkIfEmpty(lastName, 'Please enter your last name')) {
      return;
    }

    if (checkIfEmpty(email, 'Please enter your email')) {
      return;
    }

    if (!validateEmail(email)) {
      catchError('Email is not correct');
      return;
    }
    if (checkIfEmpty(phoneNumber, 'Please enter your phoneNumber')) {
      return;
    } else if (phoneNumber?.length < 17) {
      catchError('Please enter valid phone number');
      return;
    }

    let payLoad = {
      email: email?.replace(/^\s+|\s+$/g, ''),
      firstName: firstName?.replace(/^\s+|\s+$/g, ''),
      lastName: lastName?.replace(/^\s+|\s+$/g, ''),
      phone: phoneNumber?.replace(/^\s+|\s+$/g, ''),
      eventId: getWebinarEventDetail?.data?.id,
    };

    dispatch(UserActions.registerForWebinarRequest(payLoad, onJoinSuccess));
  };

  const isButtonDisabled = () => {
    return (
      firstName?.replace(/^\s+|\s+$/g, '') === '' ||
      lastName?.replace(/^\s+|\s+$/g, '') === '' ||
      email?.replace(/^\s+|\s+$/g, '') === '' ||
      phoneNumber?.replace(/^\s+|\s+$/g, '') === '' ||
      !validateEmail(email) ||
      phoneNumber?.length < 17
    );
  };

  useEffect(() => {
    let data = {
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
      phoneNumber: user?.phoneNumber || user?.cellNumber,
    };
    setfirstName(data?.firstName);
    setlastName(data?.lastName);
    setemail(data?.email);
    setphoneNumber(data?.phoneNumber);
  }, []);

  useEffect(() => {
    dispatch(UserActions.getWebinarEventDetailRequest());
    return clearData;
  }, []);

  const onJoinSuccess = (result) => {
    // if (!isTimeRunning) {
    //   openVideo();
    //   return;
    // }

    setalreadyRegistered(true);
    if (result) {
      catchError(
        'Successfully registered, You can join webinar now',
        Toast_Types?.success
      );
    } else {
      openVideo();
    }
  };

  const openVideo = () => {
    videoPlayerRef?.current?.openModal();
  };

  const clearData = () => {
    dispatch(UserActions.getWebinarEventDetailSuccess(null));
  };

  if (!getWebinarEventDetail?.data) {
    return null;
  }

  const onEndReached = () => {
    setisTimeRunning(false);
    //    openVideo();
  };

  return (
    <View style={styles.container}>
      <Heading title={BecomeVenddorStep3Data.title} />
      {/* 
      <MiddleText
        style={styles.subTitle}
        isBold
        textTransform="none"
        text={
          isTimeRunning
            ? BecomeVenddorStep3Data.subTitle
            : 'Webinar is ongoing please join'
        }
        size={2.5}
      />

      {getWebinarEventDetail?.data?.startTimeLocal && isTimeRunning ? (
        //added remaining time manually in backend response

        <Timer
          onEndReach={onEndReached}
          type={'vertical'}
          // time={getWebinarEventDetail?.data?.startTimeLocal}
          time={time}
        />
      ) : null} */}

      <Image
        source={Images?.BecomeAVenddorWebinar}
        resizeMode={'contain'}
        style={styles.image}
      />

      <View style={styles.formWrapper}>
        <MiddleText
          isBold
          left
          textTransform="none"
          text={
            alreadyRegistered
              ? BecomeVenddorStep3Data.afterJoinHeading
              : BecomeVenddorStep3Data.heading
          }
          size={5}
        />

        <MiddleText
          left
          size={2}
          style={styles.description}
          text={BecomeVenddorStep3Data.description}
        />

        <TextInput
          title="First Name"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.placeHolder}
          style={styles.textInput}
          onChangeText={setfirstName}
          autoCapitalize={'none'}
          placeholder={'Ex. John or Jane'}
          value={firstName}
        />
        <TextInput
          title="Last Name"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.placeHolder}
          style={styles.textInput}
          onChangeText={setlastName}
          autoCapitalize={'none'}
          placeholder={'Ex. Doe'}
          value={lastName}
        />
        <TextInput
          title="Email"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.placeHolder}
          style={styles.textInput}
          disabled={true}
          containerStyle={DISABLED}
          onChangeText={setemail}
          autoCapitalize={'none'}
          placeholder={'Ex. johnjanedoe@vendde.com'}
          value={email}
        />
        <TextInput
          title="Phone Number"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.placeHolder}
          style={styles.textInput}
          onChangeText={setphoneNumber}
          autoCapitalize={'none'}
          mask={Mask.cellNumber}
          keyboardType={'number-pad'}
          placeholder={'Ex. +1 (613) 555 9999'}
          value={phoneNumber}
        />

        <GradientButton
          title={alreadyRegistered ? 'Join' : 'Register'}
          style={styles.button}
          disabled={isButtonDisabled()}
          titleStyle={styles.buttonTitle}
          onPress={onSubmit}
        />
      </View>

      <Loader
        fullScreen={true}
        loading={getWebinarEventDetail?.loading || registerForWebinar?.loading}
      />

      <VideoPlayer
        type={'modal'}
        fullscreenMode={true}
        ref={videoPlayerRef}
        videoId={getWebinarEventDetail?.data?.url}
      />
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(10),
    backgroundColor: 'rgba(37,35,41, 1)',
    borderRadius: responsiveFontSize(2),
    overflow: 'hidden',
  },
  subTitle: {
    marginTop: '2%',
  },
  image: {
    height: responsiveHeight(37),
    width: '100%',
    marginTop: responsiveHeight(3),
  },
  formWrapper: {
    paddingHorizontal: '5%',
    marginTop: '18%',
  },

  description: {
    marginTop: 0,
    textTransform: 'none',
    fontFamily: Fonts?.light,
    marginBottom: '21%',
  },

  textInputTitle: {
    paddingTop: '0.1%',
    paddingBottom: '0.5%',
    paddingLeft: '3%',
    fontSize: FONT_SIZE.small,
    textTransform: 'capitalize',
  },
  textInput: {
    //adding direct color because client is changing design we cant use it from theme at the moment
    backgroundColor: 'rgba(20,19,22,255)',
    borderWidth: 1,
    borderColor: 'rgba(37,37,37,255)',
    borderRadius: responsiveFontSize(1.5),
    overflow: 'hidden',
    height: responsiveHeight(5),
    marginBottom: '1.1%',
    width: '100%',
  },

  button: {
    marginTop: '20%',
    marginBottom: '7%',
    marginHorizontal: '3%',
    width: '80%',
  },
  buttonTitle: {
    fontSize: FONT_SIZE?.large,
  },
});

export default BecomeAVenddor;
