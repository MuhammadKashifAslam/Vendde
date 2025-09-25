import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveScreenHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  DatePicker,
  NavigationButton,
  PickerCustom,
  TextInput,
} from '../../Components';
import {
  dateFormat,
  FONT_SIZE,
  navigation,
  newDateFormat,
  PlaceHolders,
} from '../../Constants';
import {Colors} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {PICKER_TITLES, PROVINCES} from '../../Utilities';

const Step = ({profileData}) => {
  return (
    <View style={styles.container}>
      <TextInput
        title={PlaceHolders.firstName}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.firstName}
        placeholderTextColor={Colors?.lightText}
        placeholder={`${PlaceHolders?.firstName}  (ex. John)`}
      />
      <TextInput
        title={PlaceHolders.lastName}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.lastName}
        placeholderTextColor={Colors?.lightText}
        placeholder={`${PlaceHolders?.lastName}  (ex. Doe)`}
      />
      <TextInput
        title={PlaceHolders.primaryNumber}
        containerStyle={styles.inputContainer}
        editable={false}
        style={styles.input}
        value={profileData?.phoneNumberHome}
        placeholderTextColor={Colors?.lightText}
        placeholder={`${PlaceHolders?.phoneNumber} ( e.x  +1 (416) 849-8284 )`}
      />
      <TextInput
        title={PlaceHolders.email}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.email}
        placeholderTextColor={Colors?.lightText}
        placeholder={`${PlaceHolders?.email}   (ex. @johndoe.com)`}
      />
      <TextInput
        title={PICKER_TITLES.DATEOFBIRTH}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={
          profileData?.dateOfBirth
            ? profileData?.dateOfBirth.split(' ')[0]
            : 'DOB'
        }
        placeholderTextColor={Colors?.lightText}
        placeholder={`${PlaceHolders?.email}   (ex. @johndoe.com)`}
      />
      {/* <DatePicker
        placeHolder={'12/02/2020'}
        selectedDate={new Date(profileData?.dateOfBirth)}
        maximumDate={new Date()}>
        <PickerCustom
          value={
            profileData?.dateOfBirth
              ? profileData?.dateOfBirth.split(' ')[0]
              : 'DOB'
          }
          title={PICKER_TITLES.DATEOFBIRTH}
          options={PROVINCES}
        /> */}
      {/* <PickerCustom
        value={profileData?.dob ? newDateFormat(dob) : 'DOB'}
        title={PICKER_TITLES.PROVINCE}
        onOptionSelect={(option) => {
          setProvince(option), onBlur(9, option);
        }}
        containerStyle={styles.input}
      /> */}
      {/* <Text style={dob ? styles.picker : styles.pickerDisable}>
        {dob ? newDateFormat(dob) : 'DOB'}
      </Text> */}
      {/* </DatePicker> */}

      <TextInput
        title={PlaceHolders.streetAddress}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.addressLine}
        placeholderTextColor={Colors?.lightText}
        placeholder={'Street Address  (ex. 123 Street blvd)'}
      />

      <TextInput
        title={PlaceHolders.unitNo}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.unitNo}
        placeholderTextColor={Colors?.lightText}
        placeholder={'N/A'}
      />
      <TextInput
        title={PlaceHolders.city}
        containerStyle={styles.inputContainer}
        style={styles.input}
        editable={false}
        value={profileData?.city}
        placeholderTextColor={Colors?.lightText}
        placeholder={'City '}
      />
      <PickerCustom
        value={profileData?.province?.name}
        title={PICKER_TITLES.PROVINCE}
        options={PROVINCES}
        buttonTextStyle={{color: Colors.white}}
        value={profileData?.province}
        disabled={true}
      />
      <TextInput
        title={PlaceHolders.postalCode}
        containerStyle={styles.inputContainer}
        style={styles.input}
        value={profileData?.postalCode}
        editable={false}
        autoCapitalize={'characters'}
        placeholderTextColor={Colors?.lightText}
        placeholder={'Postal Code (i.e A0A0A0)'}
      />
      <TextInput
        title={PlaceHolders?.language}
        containerStyle={styles.inputContainer}
        style={styles.input}
        value={profileData?.language}
        editable={false}
        placeholderTextColor={Colors?.lightText}
        placeholder={'Language'}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(3),
    alignItems: 'center',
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
});

export default Step;
