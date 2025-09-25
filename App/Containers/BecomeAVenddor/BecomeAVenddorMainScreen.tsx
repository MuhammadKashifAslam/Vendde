import React, {useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {Button, Header, Loader} from '../../Components';
import AvoideKeyBoard from '../../Components/AvoideKeyBoard/AvoideKeyBoard';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors} from '../../Themes';

import {FONT_SIZE, ICON_SIZE, Toast_Types} from '../../Constants';

import {UserActions} from '../../Constants/ActionNames';

import {
  catchError,
  checkIfEmpty,
  cloneDeep,
  validateEmail,
} from '../../Utilities';

import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {DISABLED, ELEVATION} from '../../Themes/Helpers';
import {
  BecomeAVenddorStep1,
  BecomeAVenddorStep2,
  BecomeAVenddorStep3 as BecomeAVenddorWebinar,
  BecomeAVenddorStep6,
  BecomeAVenddorStep7,
} from './';

export interface Props {
  navigation: any;
}

const BecomeAVenddor: React.FC<Props> = ({navigation}) => {
  const dispatch = useDispatch();

  const safeAreaStyle = useSafeAreaStyle();

  const scrollRef = useRef<ScrollView>(null);

  const becomeAVenddor = useSelector(
    (state: IState) => state?.user?.becomeAVenddor
  );

  const combineData = useRef({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    city: '',
    province: '',

    // //
    // employmentType: '',
    // employer: '',
    // workAddress: '',

    //
    drivingLicence: '',
    drivingLicenceBack: '',
    agreedTermsOfServices: false,

    //
    appointmentDate: '',
    appointmentShift: '',
    // packageId: -1,
  });

  const [payload, setpayload] = useState(null);

  // useFocusEffect(() => {
  //   setTimeout(() => {
  //     catchError('work in progress', 'Info');
  //   }, 1000);
  // });

  const onSubmit = () => {
    if (checkIfEmpty(payload?.firstName, 'Please enter your first name')) {
      scrollRef.current.scrollTo({y: responsiveHeight(480), animated: true});
      return;
    }
    if (checkIfEmpty(payload?.lastName, 'Please enter your last name')) {
      scrollRef.current.scrollTo({y: responsiveHeight(480), animated: true});
      return;
    }
    if (!validateEmail(payload?.email)) {
      scrollRef.current.scrollTo({y: responsiveHeight(485), animated: true});
      catchError('Email is not correct');
      return;
    }
    if (checkIfEmpty(payload?.phoneNumber, 'Please enter your phoneNumber')) {
      scrollRef.current.scrollTo({y: responsiveHeight(490), animated: true});
      return;
    } else if (payload?.phoneNumber.length < 17) {
      scrollRef.current.scrollTo({y: responsiveHeight(490), animated: true});
      catchError('Please enter valid phone number');
      return;
    }
    if (checkIfEmpty(payload?.city, 'Please enter your city')) {
      scrollRef.current.scrollTo({y: responsiveHeight(500), animated: true});
      return;
    }
    if (checkIfEmpty(payload?.province, 'Please enter your province')) {
      scrollRef.current.scrollTo({y: responsiveHeight(500), animated: true});
      return;
    }
    // if (
    //   checkIfEmpty(payload?.employmentType, 'Please select your employement type')
    // ) {
    //   scrollRef.current.scrollTo({y: responsiveHeight(630), animated: true});
    //   return;
    // }
    // if (checkIfEmpty(payload?.employer, 'Please enter your employer')) {
    //   scrollRef.current.scrollTo({y: responsiveHeight(655), animated: true});
    //   return;
    // }
    // if (checkIfEmpty(payload?.workAddress, 'Please enter your work address')) {
    //   scrollRef.current.scrollTo({y: responsiveHeight(665), animated: true});
    //   return;
    // }

    //
    if (
      checkIfEmpty(
        payload?.drivingLicence,
        'Please upload front side your driver license'
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(530), animated: true});
      return;
    }
    if (
      checkIfEmpty(
        payload?.drivingLicenceBack,
        'Please upload back side your driver license'
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(530), animated: true});
      return;
    }

    if (
      checkIfEmpty(payload?.appointmentDate, 'Please enter appointment date')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(740), animated: true});
      return;
    }
    if (
      checkIfEmpty(payload?.appointmentShift, 'Please enter appointment time')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(540), animated: true});
      return;
    }

    if (!payload?.agreedTermsOfServices) {
      catchError('Please check term of services to continue', Toast_Types.info);
      scrollRef.current.scrollTo({y: responsiveHeight(700), animated: true});
      return;
    }

    dispatch(UserActions.becomeAVenddorRequest(payload));
  };

  const onDataChanged = (data: any) => {
    let newData = {
      ...cloneDeep(combineData?.current),
      ...data,
    };

    combineData.current = newData;

    setpayload(combineData?.current);
  };

  const idButtonDisabled = () => {
    return !(
      payload?.firstName &&
      payload?.lastName &&
      payload?.email &&
      payload?.phoneNumber &&
      payload?.city &&
      payload?.province &&
      payload?.drivingLicence &&
      payload?.drivingLicenceBack &&
      payload?.appointmentDate &&
      payload?.appointmentShift &&
      payload?.agreedTermsOfServices
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.opacityContainer, safeAreaStyle]}>
        <Header
          iconColor={Colors.black}
          iconStyle={styles.headerIcon}
          style={styles.header}
          type={'Setting_Header'}
          onBackPress={navigation.goBack}
        />
        <Loader loading={becomeAVenddor?.loading} fullScreen />
        <AvoideKeyBoard>
          <ScrollView
            overScrollMode="never"
            ref={scrollRef}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={false}>
            <BecomeAVenddorStep1 />
            <BecomeAVenddorStep2 />
            <BecomeAVenddorWebinar />
            <BecomeAVenddorStep6 onDataChanged={onDataChanged} />
            <BecomeAVenddorStep7 onDataChanged={onDataChanged} />
            <View style={styles.buttonWrapper}>
              <Button
                title="Send application"
                onPress={onSubmit}
                // disabled={idButtonDisabled()}
                style={[styles.button, idButtonDisabled() ? DISABLED : {}]}
                titleStyle={styles.buttonTitle}
              />
            </View>
          </ScrollView>
        </AvoideKeyBoard>
      </View>
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    paddingHorizontal: '2%',
  },
  opacityContainer: {
    flex: 1,
    // backgroundColor: 'rgba(26,24,30, 1)',
  },
  headerIcon: {
    backgroundColor: Colors?.white,
    borderRadius: ICON_SIZE?.xl,
    height: ICON_SIZE?.xl,
    width: ICON_SIZE?.xl,
    justifyContent: 'center',
    alignItems: 'center',
    margin: responsiveFontSize(1.5),
  },
  header: {
    ...ELEVATION,
    backgroundColor: Colors.transparent,
    padding: 0,
    position: 'absolute',
    top: 0,
    zIndex: 10,
  },
  buttonWrapper: {
    backgroundColor: 'rgba(37,35,41, 1)',
    borderRadius: responsiveFontSize(2),
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    overflow: 'hidden',
    marginBottom: responsiveHeight(7),
  },
  button: {
    marginBottom: responsiveHeight(3),
    marginTop: responsiveHeight(10),
    width: '90%',
    alignSelf: 'center',
  },
  buttonTitle: {
    textTransform: 'none',
    fontSize: FONT_SIZE?.large,
  },
});

export default BecomeAVenddor;
