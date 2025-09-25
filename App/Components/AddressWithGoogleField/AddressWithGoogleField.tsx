import React, {useEffect, useRef, useState} from 'react';
import {StyleProp, StyleSheet, TextStyle, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  MiddleText,
  PickerCustom,
  TextInput,
  TextInputWithGoogle,
} from '../../Components';
import {FONT_SIZE, Mask} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {PICKERBORDERRADIUS, PICKER_STYLE} from '../../Themes/Helpers';
import {PICKER_TITLES, PROVINCES} from '../../Utilities';

interface Props {
  selectedAddress?: any;
  title?: string;
  getData?(data: any): void;
  googleTextInputStyle?: any;
  textInputStyle?: any;
  titleStyle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
}

const AddressWithGoogleField: React.FC<Props> = ({
  selectedAddress,
  title,
  getData,
  googleTextInputStyle,
  textInputStyle,
  titleStyle,
  style,
}) => {
  const [completeAddressData, setcompleteAddressData] = useState('');

  const [address, setAddress] = useState('');
  const [city, setcity] = useState('');
  const [province, setprovince] = useState('');
  const [postalCode, setpostalCode] = useState('');
  const [changesMake, setchangesMake] = useState(false);

  const data = useRef({
    street: '',
    city: '',
    province: '',
    postalCode: '',
    addressType: 0,
    isSameBillingAddress: false,
    isSameShippingAddress: false,
  });

  useEffect(() => {
    setAddress(selectedAddress?.street);
    setcity(selectedAddress?.city);
    setprovince(selectedAddress?.province);
    setpostalCode(selectedAddress?.postalCode);
    let result = (({street, city, province, postalCode, addressType}: any) => ({
      street,
      city,
      province,
      postalCode,
      addressType,
    }))(selectedAddress);

    data.current = {
      ...data.current,
      ...result,
    };
  }, [selectedAddress]);

  useEffect(() => {
    setcompleteAddressData(
      `${address ? address + ', ' : ''}${city ? city + ', ' : ''}${
        province ? province.split('-', 1) + ', ' : ''
      } ${postalCode ? postalCode : ''}`
    );
  }, [address, city, province, postalCode, changesMake]);

  const changeFinalData = (addressFields) => {
    //TODO: refactor this logic
    setchangesMake(true);
    data.current = {
      ...data.current,
      ...addressFields,
    };
    getData(data.current);
  };

  const getAddressData = (details: {
    street: ' ';
    city: '';
    province: '';
    postalCode: '';
    addressType: 0;
    isSameBillingAddress: false;
    isSameShippingAddress: false;
    latitude: 0;
    longitude: 0;
    completeAddress: '';
  }) => {
    //TODO: refactor this logic object 1 time only for example changeFinalData({...allFields})

    let addressData = {
      googleSearchedAddress: details?.completeAddress,
      province: details?.province,
      provinceAbrivation: details?.provinceAbbrevation,
      longitude: details?.longitude,
      latitude: details?.latitude,
      street: details?.street,
      city: details?.city,
      postalCode: details?.postalCode,
    };

    setcompleteAddressData(details?.completeAddress);
    setprovince(details?.province);
    setAddress(details?.street);
    setcity(details?.city);
    setpostalCode(details?.postalCode);

    changeFinalData(addressData);
  };

  const onPostalCodeChanged = (value: string) => {
    changeFinalData({postalCode: value});
    setpostalCode(value ? value.toUpperCase() : value);
  };

  const onSelectProvince = (option: any) => {
    changeFinalData({province: option?.name});
    setprovince(option?.name);
  };

  const onCityChange = (value: string) => {
    changeFinalData({city: value});
    setcity(value);
  };

  const onAddressChange = (value: string) => {
    changeFinalData({street: value});
    setAddress(value);
  };
  return (
    <View style={[styles.container, style]}>
      {title ? (
        <MiddleText
          size={3.5}
          text={title}
          isBold
          left
          textTransform={'none'}
        />
      ) : null}

      <View style={styles.personaldetailscontainer}>
        <TextInputWithGoogle
          addressData={completeAddressData}
          googleTextInputStyle={[styles.textInputView, googleTextInputStyle]}
          onChangeData={setcompleteAddressData}
          getAddressData={getAddressData}
        />
      </View>

      <TextInput
        titleStyle={[styles?.titleStyle, titleStyle]}
        title="street"
        value={address}
        placeholder={'Address Line 1'}
        placeholderTextColor={Colors.dimWhite}
        style={[styles.textInputView, textInputStyle]}
        onChangeText={onAddressChange}
      />
      <TextInput
        titleStyle={[styles?.titleStyle, titleStyle]}
        title="City"
        value={city}
        placeholder={'City'}
        placeholderTextColor={Colors.dimWhite}
        style={[styles.textInputView, textInputStyle]}
        onChangeText={onCityChange}
      />
      <View style={styles?.provinceView}>
        <PickerCustom
          style={styles.picker}
          value={province}
          title={PICKER_TITLES.PROVINCE}
          headingStyle={[styles.titleStyle, titleStyle]}
          options={PROVINCES}
          onOptionSelect={onSelectProvince}
          containerStyle={styles.pickerContainer}
        />
        <TextInput
          titleStyle={[styles?.titleStyle, styles?.postalCodeText, titleStyle]}
          title="Postal Code"
          editable={true}
          value={postalCode}
          placeholder={'Postal Code'}
          autoCapitalize={'characters'}
          placeholderTextColor={Colors.dimWhite}
          containerStyle={styles?.containerStyle}
          style={[
            styles.textInputView,
            textInputStyle,
            styles?.postalCodeTextInput,
          ]}
          onChangeText={onPostalCodeChanged}
          mask={Mask.postalCode}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  optionView: {backgroundColor: Colors.optionsView},
  textInputView: {
    backgroundColor: 'rgba(255, 255, 255, 0.13)',
    height: PICKER_STYLE.height,
    marginBottom: responsiveHeight(1),
    ...PICKERBORDERRADIUS,
  },
  titleContainer: {backgroundColor: Colors.primaryBorderColor},
  pickerWrapper: {
    marginBottom: responsiveHeight(1),
    height: PICKER_STYLE.height,
  },
  buttonContainer: {},
  pickerContainer: {
    width: '50%',
    height: '100%',
    marginTop: 0,
  },
  provinceView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: '2%',
  },
  postalCodeTextInput: {
    width: responsiveWidth(43),
    marginHorizontal: responsiveWidth(2),
    marginBottom: 0,
    height: PICKER_STYLE.height,
  },

  picker: {
    width: '100%',
    height: PICKER_STYLE.height,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    ...PICKERBORDERRADIUS,
  },

  personaldetailscontainer: {
    //Dont change this style specially dont give height dropDown will not
    marginBottom: responsiveFontSize(2),
    zIndex: 1,
    flex: 1,
    alignSelf: 'center',
  },
  containerStyle: {
    alignSelf: 'flex-end',
    height: '100%',
  },
  postalCodeText: {
    paddingLeft: responsiveWidth(2),
  },
  googlePoweredContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    borderColor: Colors.borderColors,
    borderTopWidth: 0.5,
  },
  titleStyle: {
    color: Colors?.white,
    marginLeft: '3%',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE?.medium,
  },
  headingStyle: {
    paddingLeft: responsiveWidth(2),
    // color: Colors?.placeholderColor,
    color: Colors?.white,
  },
});

export default AddressWithGoogleField;
