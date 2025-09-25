import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Mask,
  newdateFormatTemp,
  PlaceHolders,
  Text_Input_Titles,
  Toast_Types,
} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {
  catchError,
  LANGUAGES,
  makeUserObject,
  PICKER_TITLES,
} from '../../Utilities';

import {
  AddressWithGoogleField,
  AvoideKeyBoard,
  GradientButton,
  Header,
  PickerCustom,
  TextInput,
} from '../';
import {Language_List} from '../../Constants/MetaData';
import {IState} from '../../Models';

export interface Props {
  closeModal(): void;
  data: any;
}

const CompleteAdditionalInfo: React.FC<Props> = ({closeModal, data}) => {
  const user = useSelector((state: IState) => state?.user?.user);

  const addressDetails = useRef({
    street: '',
    city: '',
    province: '',
    postalCode: '',
    addressType: 1,
    isSameBillingAddress: false,
    isSameShippingAddress: false,
    googleSearchedAddress: '',
    provinceAbrivation: '',
    longitude: 0,
    latitude: 0,
  });

  const dispatch = useDispatch();

  const [language, setlanguage] = useState('');
  const [languageId, setlanguageId] = useState(1);
  const [currentOpenPicker, setcurrentOpenPicker] = useState('');

  const [primaryPhone, setprimaryPhone] = useState('');
  const [occupation, setoccupation] = useState('');
  const [sin, setsin] = useState('');
  const [street, setstreet] = useState('');

  const [city, setcity] = useState('');
  const [postalCode, setpostalCode] = useState('');

  const [province, setprovince] = useState('');

  const [languagelist, setlanguagelist] = useState(Language_List);

  const checkIfEmpty = (value, message) => {
    if (value) {
      return false;
    } else {
      catchError(message, Toast_Types.info);
      return true;
    }
  };

  const onSave = () => {
    if (checkIfEmpty(primaryPhone, 'Please enter your cell number')) {
      catchError('Please enter valid sin');
      return;
    } else if (primaryPhone?.length < 17) {
      catchError('Please enter valid cell number');
      return;
    }

    if (sin) {
      if (sin?.length < 11) {
        catchError('Please enter valid sin');
        return;
      }
    }

    let details = {
      phoneNumber: primaryPhone,
      cell: primaryPhone,
      cellNumber: primaryPhone,
      languageId: languageId,
      occupation: occupation,
      sin: sin,
    };

    let payload = {...user, ...details};

    if (typeof payload.dateOfBirth !== 'string') {
      // payload.dateOfBirth = JSON.stringify(payload?.dateOfBirth);

      payload.dateOfBirth = newdateFormatTemp(payload.dateOfBirth);
    }

    // dob: newdateFormatTemp(newPayload.dateOfBirth),
    // dateOfBitrh: newPayload.dateOfBirth,

    dispatch(UserActions.adduserdetailRequest(payload));

    closeModal();
  };

  useEffect(() => {
    let dat = {
      First_Name: 'Thor',
      Middle_Name: 'Hammer',
      Last_Name: 'ODINSON',
      gender: 'male',
      Document_Number: 'O5654 - 45349  27634',
      Date_of_Birth: '10/10/1992',
      Address: '69 Big Hammer Lane, Ottawa, Ontario, ',
      street: '69 Big Hammer Lane',
      city: 'Ottawa',
      province: 'ON',
      DocumentNumber: 'O5654 - 45349  27634',
      Document_Type: 'drivingLicense',
      Date_of_Expiry: '10/10/2020',
    };

    user?.sin ? setsin(user?.sin) : null;
    user?.occupation ? setoccupation(user?.occupation) : null;
    user?.cellNumber ? setprimaryPhone(user?.cellNumber) : null;
    if (user?.languageId) {
      setlanguageId(user?.languageId);
      setlanguage(LANGUAGES[user?.languageId - 1]);
    }

    setstreet(data?.street);

    setcity(data?.city);
    setprovince(data?.province);
  }, []);

  const googleAddressResponse = (address) => {
    let mergedAddress = addressDetails?.current;

    mergedAddress = {
      ...mergedAddress,
      ...address,
    };
    addressDetails.current = mergedAddress;
  };

  const onLanguageSelect = (option) => {
    if (language === option.name) {
      setcurrentOpenPicker('');
    } else {
      setlanguage(option.name);
      setlanguageId(option.id);
      setcurrentOpenPicker('');
    }
  };

  return (
    <View style={styles.container}>
      <Header
        translucent
        title={'Complete Additional Info'}
        onBackPress={closeModal}
      />

      <View style={styles.fieldsWrapper}>
        <AvoideKeyBoard>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps={'handled'}
            contentContainerStyle={styles.scrollView}>
            <TextInput
              title={Text_Input_Titles?.phoneNumber}
              placeholder={PlaceHolders?.phoneNumber}
              placeholderTextColor={Colors.lightText}
              style={styles.textInput}
              titleStyle={styles.textInputTitle}
              onChangeText={setprimaryPhone}
              value={primaryPhone}
            />

            <TextInput
              title={Text_Input_Titles?.occupation}
              placeholder={PlaceHolders?.occupation}
              placeholderTextColor={Colors.lightText}
              style={styles.textInput}
              titleStyle={styles.textInputTitle}
              onChangeText={setoccupation}
              value={occupation}
            />

            <TextInput
              title={Text_Input_Titles?.SIN}
              placeholder={PlaceHolders.sin}
              placeholderTextColor={Colors.lightText}
              style={styles.textInput}
              titleStyle={styles.textInputTitle}
              onChangeText={setsin}
              value={sin}
              keyboardType={'number-pad'}
              mask={Mask.sin}
            />

            <PickerCustom
              headingStyle={styles.textInputTitle}
              value={language}
              title={PICKER_TITLES.Language}
              options={languagelist}
              onOptionSelect={onLanguageSelect}
              containerStyle={styles.picker}
            />

            <AddressWithGoogleField
              style={styles.textInputGoogleContainer}
              title="Home"
              textInputStyle={styles.textInput}
              googleTextInputStyle={styles.textInputGoogle}
              selectedAddress={addressDetails?.current}
              titleStyle={styles.textInputTitle}
              getData={googleAddressResponse}
            />

            <GradientButton
              title={'Save'}
              onPress={onSave}
              style={styles.button}
            />
          </ScrollView>
        </AvoideKeyBoard>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,

    width: responsiveWidth(100),
  },

  picker: {
    //adding direct color because client is changing design we cant use it from theme at the moment
    overflow: 'hidden',
    width: '100%',
    marginBottom: responsiveFontSize(1),

    ...BORDERRADIUSNew,
  },
  pickerTitle: {
    fontSize: responsiveWidth(3.2),
  },

  pickerProvince: {
    marginBottom: '3%',
    marginVertical: 1,
  },
  fieldsWrapper: {
    paddingHorizontal: '5%',
    width: '100%',
    flex: 1,
  },
  scrollView: {
    paddingTop: '10%',
  },
  firstTextInput: {
    marginTop: '10%',
  },
  textInput: {
    //adding direct color because client is changing design we cant use it from theme at the moment
    backgroundColor: 'rgba(255, 255, 255, 0.19)',
    overflow: 'hidden',
    height: responsiveHeight(5),
    width: '100%',
    marginBottom: responsiveFontSize(1),
    ...BORDERRADIUSNew,
  },
  textInputGoogleContainer: {
    marginTop: '10%',
  },
  textInputGoogle: {
    backgroundColor: 'rgba(255, 255, 255, 0.19)',
    marginTop: 0,
    marginBottom: responsiveFontSize(1),
    //adding direct color because client is changing design we cant use it from theme at the moment
    overflow: 'hidden',
    height: responsiveHeight(5),
    ...BORDERRADIUSNew,
  },
  button: {
    backgroundColor: Colors.primaryButton,
    marginTop: '10%',
    width: '90%',
    alignSelf: 'center',
    marginBottom: '10%',
  },
  textInputTitle: {
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
    marginLeft: '4%',
    paddingTop: 0,
  },
});

export default CompleteAdditionalInfo;
