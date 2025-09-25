import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Heading, MiddleText, UploadLicence} from '../../Components';
import TextInput from '../../Components/TextInputCustom/TextInput';
import {FONT_SIZE, Mask} from '../../Constants';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {DISABLED} from '../../Themes/Helpers';
import {BecomeVenddorStep6Data} from './MeteDataBecomeAVenddor';

export interface Props {
  onDataChanged?(item: any): void;
}

const BecomeAVenddor: React.FC<Props> = ({onDataChanged}) => {
  const [firstName, setfirstName] = useState('');
  const [lastName, setlastName] = useState('');
  const [email, setemail] = useState('');
  const [primaryPhone, setprimaryPhone] = useState('');
  const [city, setcity] = useState('');
  const [province, setprovince] = useState('');

  const user = useSelector((state: IState) => state?.user?.user);

  const onFirstNameChange = (text) => {
    setfirstName(text);

    onDataChanged({
      firstName: text,
    });
  };

  const onLastNamerChange = (text) => {
    setlastName(text);
    onDataChanged({
      lastName: text,
    });
  };
  const onEmailChange = (text) => {
    setemail(text);
    onDataChanged({
      email: text,
    });
  };

  const onPrimaryPhoneChange = (text) => {
    setprimaryPhone(text);
    onDataChanged({
      phoneNumber: text,
    });
  };

  const onCityChange = (text) => {
    setcity(text);
    onDataChanged({
      city: text,
    });
  };

  const onProvinceChange = (text) => {
    setprovince(text);
    onDataChanged({
      province: text,
    });
  };

  useEffect(() => {
    let homeAddress = user?.userAddresses ? user?.userAddresses[0] : {};

    let data = {
      drivingLicence: user?.licenseImageFront,
      drivingLicenceBack: user?.licenseImageBack,
      firstName: user?.firstName,
      lastName: user?.lastName,
      email: user?.email,
      phoneNumber: user?.phoneNumber || user?.cellNumber,
      city: homeAddress ? homeAddress?.city || '' : '',
      province: homeAddress ? homeAddress?.province || '' : '',
      agreedTermsOfServices: false,
    };
    setfirstName(data?.firstName);
    setlastName(data?.lastName);
    setemail(data?.email);
    setprimaryPhone(data?.phoneNumber);
    setcity(data?.city);
    setprovince(data?.province);

    onDataChanged(data);
  }, []);

  useEffect(() => {
    let data = {
      drivingLicence: user?.licenseImageFront,
      drivingLicenceBack: user?.licenseImageBack,
    };

    onDataChanged(data);
  }, [user]);

  return (
    <View style={styles.container}>
      <Heading style={styles.heading} title={BecomeVenddorStep6Data.title} />

      <View style={styles.inContainer}>
        <MiddleText
          style={styles.subTitle}
          size={2}
          textTransform={'capitalize'}
          text={BecomeVenddorStep6Data?.subTitle}
          isBold
        />
        <TextInput
          titleStyle={styles.textInputTitle}
          title="First Name"
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          value={firstName}
          onChangeText={onFirstNameChange}
        />

        <TextInput
          title="Last Name"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          onChangeText={onLastNamerChange}
          value={lastName}
        />

        <TextInput
          title="Email"
          disabled={true}
          containerStyle={DISABLED}
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          autoCapitalize={'none'}
          onChangeText={onEmailChange}
          value={email}
        />

        <TextInput
          title="Phone Number"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          keyboardType={'number-pad'}
          onChangeText={onPrimaryPhoneChange}
          value={primaryPhone}
          mask={Mask.cellNumber}
        />
        <TextInput
          title="City"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          onChangeText={onCityChange}
          value={city}
        />
        <TextInput
          title="Province"
          titleStyle={styles.textInputTitle}
          placeholderTextColor={Colors.lightText}
          style={styles.textInput}
          onChangeText={onProvinceChange}
          value={province}
        />

        <MiddleText
          style={styles.middleText}
          textTransform={'none'}
          size={2.2}
          text={'Please upload an image of your driver’s license.'}
          isBold
        />

        <UploadLicence hideHeading type={'WithoutScanner'} />
      </View>
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: responsiveHeight(10),
    paddingBottom: '10%',
    backgroundColor: 'rgba(37,35,41, 1)',
    borderRadius: responsiveFontSize(2),
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    overflow: 'hidden',
    bottom: -responsiveHeight(1),
  },

  heading: {
    marginBottom: responsiveHeight(5),
  },

  inContainer: {
    paddingHorizontal: '3%',
  },

  title: {
    padding: '5%',
  },
  subTitle: {
    marginBottom: responsiveHeight(5),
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
  middleText: {
    marginTop: responsiveHeight(12),
    marginBottom: responsiveHeight(3),
  },
  employementTime: {
    marginBottom: '20%',
  },
  checkBox: {
    marginTop: '10%',
  },
});

export default BecomeAVenddor;
