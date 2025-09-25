import React from 'react';
import {StyleSheet, View} from 'react-native';
import {GooglePlacesAutocomplete} from 'react-native-google-places-autocomplete';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '../';
import {Colors} from '../../Themes';
import {PICKERBORDERRADIUS, PICKER_STYLE} from '../../Themes/Helpers';

interface Props {
  googleTextInputStyle: any;
  addressData: any;
  onChangeData?(data: any): void;
  getAddressData(details: any): void;
}

const TextInputWithGoogle: React.FC<Props> = ({
  googleTextInputStyle,
  addressData,
  onChangeData,
  getAddressData,
}) => {
  const getAddress = (details: any) => {
    let data = {
      province: '',
      subpremise: '',
      street_number: '',
      route: '',
      latitude: '',
      longitude: '',
      street: '',
      locality: '',
      city: '',
      completeAddress: '',
      postalCode: '',
      provinceAbbrevation: '',
    };
    details?.address_components.forEach((item: any) => {
      if (item?.types.includes('subpremise')) {
        data.subpremise = item?.short_name;
      }
      if (item?.types.includes('street_number')) {
        data.street_number = item?.short_name;
      }
      if (item?.types.includes('route')) {
        data.route = item?.short_name;
      }
      data.latitude = details?.geometry?.location?.lat;

      data.longitude = details?.geometry?.location?.lng;

      if (data?.subpremise || data?.street_number || data?.route) {
        data.street =
          data?.street_number && data?.street_number + ' ' + data?.route + ' ';
      } else {
        data.street = '';
      }
      if (item.types.includes('locality')) {
        data.city = item?.short_name;
      }

      if (item.types.includes('postal_code')) {
        data.postalCode = item?.short_name;
      }

      if (item.types.includes('administrative_area_level_1')) {
        data.province = item?.long_name;
        data.provinceAbbrevation = item?.short_name.toUpperCase();
      }
    });

    data.completeAddress = details?.formatted_address;

    getAddressData(data);
  };

  const onPress = (data: any, details = null) => {
    getAddress(details);
  };

  return (
    <View style={styles.container}>
      <GooglePlacesAutocomplete
        textInputProps={{
          InputComp: TextInput,
          value: addressData?.replace(/^\s+|\s+$/g, ''),
          placeholderTextColor: Colors.dimWhite,
          style: [
            styles.googleTextinput,
            googleTextInputStyle ? googleTextInputStyle : null,
          ],
          onChangeText: onChangeData,
        }}
        placeholder="Start typing your address "
        fetchDetails={true}
        query={{
          key: 'AIzaSyABdn-J7oyKI0NeQlKmRahEgDFA9B8FR58',
          language: 'en',
          components: 'country:ca',
        }}
        currentLocation={true}
        currentLocationLabel="Current location"
        nearbyPlacesAPI="GooglePlacesSearch"
        styles={{
          textInput: [
            styles.googleTextinput,
            googleTextInputStyle ? googleTextInputStyle : null,
          ],
          poweredContainer: styles.googlePoweredContainer,
        }}
        onPress={onPress}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  googleTextinput: {
    width: responsiveWidth(90),
    backgroundColor: 'rgba(255, 255, 255, 0.13)',
    height: PICKER_STYLE.height,
    ...PICKERBORDERRADIUS,
  },
  googlePoweredContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    borderColor: Colors.borderColors,
    borderTopWidth: 0.5,
  },
});

export default TextInputWithGoogle;
