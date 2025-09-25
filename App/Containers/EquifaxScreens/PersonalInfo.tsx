import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveScreenHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  DatePicker,
  Loader,
  NavigationButton,
  PickerCustom,
  TextInput,
} from '../../Components';
import {
  FONT_SIZE,
  Mask,
  PlaceHolders,
  navigation,
  newDateFormat,
} from '../../Constants';
import {EquiFaxActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
import {BORDERRADIUSNew, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {PICKER_TITLES, PROVINCES, catchError} from '../../Utilities';
import Header from './Header';

export interface Props {}
const Step: React.FC<Props> = () => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state.user.user);
  const loading = useSelector(
    (state: IState) => state.equifax?.getEquiFaxQuestion?.loading
  );

  const [data, onDataChanged]: any = useState({});
  const [fName, setFName] = useState(
    data.firstName ? data.firstName : user?.firstName
  );
  const [lName, setLName] = useState(
    data.lastName ? data.lastName : user?.lastName
  );
  const [number, setNumber] = useState(
    data.phoneNumberHome ? data.phoneNumberHome : user?.cellNumber || ' '
  );
  const [mail, setMail] = useState(data.email ? data.email : user?.email);
  const [dob, setDob] = useState(
    data.dateOfBirth ? data.dateOfBirth : user?.dateOfBirth
  );
  const [address, setAddress] = useState(
    data.addressLine ? data.addressLine : user?.userAddresses[0]?.street
  );
  const [unitNo, setUnitNo] = useState(data.unitNo ? data.unitNo : '');
  const [city, setCity] = useState(
    data.city ? data.city : user?.userAddresses[0].city
  );
  const [province, setProvince] = useState(
    data.province ? data.province : user?.userAddresses[0].province
  );
  const [postalCode, setPostalCode] = useState(
    data.postalCode ? data.postalCode : user?.userAddresses[0].postalCode
  );
  const [language, setLanguage] = useState(
    data.language ? data.language : 'English'
  );

  const date = useRef(data.dateOfBirth ? data.dateOfBirth : user?.dateOfBirth);
  useEffect(() => {
    PROVINCES.forEach((item, index) => {
      if (
        user?.userAddresses[0].province.toUpperCase() + '' ===
        item.name.toUpperCase() + ''
      ) {
        setProvince(item);
        onBlur(9, item);
      }
    });
  }, []);
  const onBlur = (id: Number, val: any) => {
    setDob(date.current);
    let newNumber = number
      .replace(/[^a-zA-Z0-9 ]/g, '')
      .replace(/\s/gi, '')
      .slice(1, 11);
    var dateObj = new Date(date.current);
    let payload = {
      firstName: id === 1 ? val : fName,
      lastName: id === 2 ? val : lName,
      phoneNumberHome: id === 3 ? val : newNumber,
      email: id === 4 ? val : mail,
      dobDay: JSON.stringify(dateObj.getDate()),
      dobMonth: JSON.stringify(dateObj.getMonth() + 1),
      dobYear: JSON.stringify(dateObj.getFullYear()),
      addressLine: id === 6 ? val : address,
      unitNo: id === 7 ? val : unitNo,
      city: id === 8 ? val : city,
      province: id === 9 ? val.key : province.key,
      postalCode: id === 10 ? val : postalCode,
      language: id === 11 ? val : language,
    };
    onDataChanged(payload);
  };

  const checkValidPersonalInfo = (data: any) => {
    if (!data.firstName) {
      catchError('Enter First Name');
      return false;
    }
    if (!data.lastName) {
      catchError('Enter Last Name');
      return false;
    }
    if (!data.phoneNumberHome) {
      catchError('Enter Phone Number ');
      return false;
    }
    if (!data.email) {
      catchError('Enter Email');
      return false;
    }
    if (!data.addressLine) {
      catchError('Enter Address');
      return false;
    }
    if (!data.city) {
      catchError('Enter City');
      return false;
    }
    if (!data.province) {
      catchError('Enter Province');
      return false;
    }
    if (!data.postalCode) {
      catchError('Enter Postal Code');
      return false;
    }

    if (data.postalCode?.length < 6) {
      catchError('Please enter a valid postal code');
      return false;
    }
    if (!data.language) {
      catchError('Enter Language');
      return false;
    } else {
      return true;
    }
  };

  const onNextPressed = () => {
    let isValid = checkValidPersonalInfo(data);
    if (isValid) {
      let dataa = {
        firstName: 'JAMES',
        lastName: 'TESTHETFIELD',
        addressLine: '270 RUE OLIER',
        city: 'Chicoutimi',
        province: 'QC',
        postalCode: 'G7G4J3',
        dobDay: '19',
        dobMonth: '08',
        dobYear: '1976',
        phoneNumberHome: '4168498888',
        customerId: '',
        language: 'English',
        dateOfBirth: '',
        email: 'umair1@gmail.com',
      };
      dispatch(EquiFaxActions.getEquiFaxQuestionRequest(data));
    } else {
      return;
    }
  };

  return (
    <View style={styles.container}>
      <Loader loading={loading} fullScreen />
      <Header title={'Credit Snapshot'} />
      <AvoideKeyBoard>
        <ScrollView contentContainerStyle={LISTPADDINGBOTTOM}>
          <Text style={styles.text}>Personal Info</Text>
          <View style={styles.container}>
            <TextInput
              title={PlaceHolders.firstName}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={fName}
              onChangeText={(val) => {
                setFName(val), onBlur(1, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={`${PlaceHolders?.firstName}  (ex. John)`}
            />
            <TextInput
              title={PlaceHolders.lastName}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={lName}
              onChangeText={(val) => {
                setLName(val), onBlur(2, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={`${PlaceHolders?.lastName}  (ex. Doe)`}
            />
            <TextInput
              title={PlaceHolders.primaryNumber}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={number}
              onChangeTextWithoutFormat={(val) => {
                onBlur(3, val);
              }}
              onChangeText={(text) => {
                setNumber(text);
              }}
              mask={Mask.cellNumber}
              keyboardType={'number-pad'}
              placeholderTextColor={Colors?.lightText}
              placeholder={`${PlaceHolders?.phoneNumber} ( e.x  +1 (416) 849-8284 )`}
            />
            <TextInput
              title={PlaceHolders.email}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={mail}
              onChangeText={(val) => {
                setMail(val), onBlur(4, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={`${PlaceHolders?.email}   (ex. @johndoe.com)`}
            />

            <DatePicker
              itemStyle={{zindex: 30}}
              placeHolder={'12/02/2020'}
              selectedDate={new Date(date.current)}
              maximumDate={new Date()}
              itemStyle={{zIndex: 30}}
              onPressSave={(val) => {
                (date.current = val), onBlur(5, val);
              }}>
              <PickerCustom
                disabled={true}
                value={dob ? newDateFormat(dob) : 'DOB'}
                title={PICKER_TITLES.DATEOFBIRTH}
              />
            </DatePicker>

            <TextInput
              title={PlaceHolders.streetAddress}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={address}
              onChangeText={(val) => {
                setAddress(val), onBlur(6, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={'Street Address  (ex. 123 Street blvd)'}
            />

            <TextInput
              title={PlaceHolders.unitNo}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={unitNo}
              onChangeText={(val) => {
                setUnitNo(val), onBlur(7, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={'Unit # (Optional) '}
            />
            <TextInput
              title={PlaceHolders.city}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={city}
              onChangeText={(val) => {
                setCity(val), onBlur(8, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={'City '}
            />
            <PickerCustom
              value={province.name}
              title={PICKER_TITLES.PROVINCE}
              options={PROVINCES}
              onOptionSelect={(option) => {
                setProvince(option), onBlur(9, option);
              }}
            />
            <TextInput
              title={PlaceHolders.postalCode}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={postalCode}
              autoCapitalize={'characters'}
              onChangeText={(val) => {
                setPostalCode(val), onBlur(10, val);
              }}
              mask={Mask.postalCode}
              placeholderTextColor={Colors?.lightText}
              placeholder={'Postal Code (i.e A0A0A0)'}
            />
            <TextInput
              title={PlaceHolders.language}
              containerStyle={styles.inputContainer}
              style={styles.input}
              value={language}
              onChangeText={(val) => {
                setLanguage(val), onBlur(11, val);
              }}
              placeholderTextColor={Colors?.lightText}
              placeholder={'Language'}
            />
          </View>
        </ScrollView>
      </AvoideKeyBoard>
      <NavigationButton
        buttonType={'next'}
        onNextPressed={onNextPressed}
        onBackPressed={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#242227'},

  text: {
    textAlign: 'center',
    backgroundColor: 'rgba(89, 88, 93, 0.1)',
    color: colors.white,
    alignSelf: 'center',
    width: '100%',
    paddingVertical: responsiveHeight(1.5),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },

  containerStyle: {
    width: responsiveWidth(85),
    marginTop: responsiveHeight(0.3),
    alignSelf: 'center',
  },
  inputContainer: {
    width: responsiveWidth(90),
    marginTop: responsiveHeight(2),
    alignSelf: 'center',
  },
  input: {
    backgroundColor: Colors.blackLight,
    ...BORDERRADIUSNew,
    fontSize: FONT_SIZE.medium,
    borderColor: Colors.optionsView,
    height: responsiveScreenHeight(5),
  },
  picker: {
    color: Colors.white,
  },
});

export default Step;
