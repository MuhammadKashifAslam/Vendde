import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, dateFormat} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {ELEVATION, LISTPADDINGBOTTOM} from '../../Themes/Helpers';

import OnSaveModal from './OnSaveModal';

import {Loader, Button, Header, GradientButton} from '../';

export interface Props {
  data: any;
  onNoPress(): void;
  onYesPress(): void;
  closeModal(): void;
  loading: boolean;
}

const ConfirmLicenseDetails: React.FC<Props> = ({
  data,
  onNoPress,
  onYesPress,
  closeModal,
  loading,
}) => {
  const refRBSheet = useRef(null);
  const [user, setuser] = useState({
    First_Name: '',
    Middle_Name: '',
    Last_Name: '',
    gender: '',
    Document_Number: '',
    Date_of_Birth: '',
    Date_of_Birth_Show: '',
    street: '',
    city: '',
    province: '',
    DocumentNumber: '',
    Document_Type: '',
    Date_of_Expiry: '',
  });

  const input = (title, detail) => {
    return (
      <View style={styles.fieldWrapper}>
        <Text style={styles.fieldTitle}>{title}</Text>
        <Text style={[styles.fieldTitle, styles.fieldDetails]}>{detail}</Text>
      </View>
    );
  };

  const inputAddress = (title, street, city, province) => {
    return (
      <View style={styles.fieldWrapper}>
        <Text style={styles.fieldTitle}>{title}</Text>
        <Text
          style={[styles.fieldTitle, styles.fieldDetails, styles.fieldPadding]}>
          {street}
        </Text>
        <Text
          style={[styles.fieldTitle, styles.fieldDetails, styles.fieldPadding]}>
          {city}
        </Text>
        <Text
          style={[styles.fieldTitle, styles.fieldDetails, styles.fieldPadding]}>
          {province}
        </Text>
      </View>
    );
  };

  const openRBSheet = () => {
    refRBSheet.current.open();
  };

  const closeRbSheet = () => {
    refRBSheet.current.close();
  };

  useEffect(() => {
    loading ? refRBSheet.current.close() : null;
  }, [loading]);

  useEffect(() => {
    let d = data;

    // d.Date_of_Birth = dateFormat(d);

    setuser(d);
  }, []);

  return (
    <View style={styles.container}>
      {loading ? <Loader style={styles.loader} loading={true} /> : null}

      <Header
        translucent
        title={'Confirm License Details'}
        onBackPress={closeModal}
      />

      <ScrollView contentContainerStyle={styles.contentContainerStyle}>
        <View style={styles.dataWrapper}>
          {input('First Name', user?.First_Name)}
          {input('Middle Name', user?.Middle_Name)}
          {input('Last Name', user?.Last_Name)}
          {input('Gender', user?.gender)}
          {input('Date of Birth', user?.Date_of_Birth_Show)}
          {inputAddress(
            'Address',
            user?.street,
            user?.city + ', ' + user?.province,
            'N/A'
          )}

          {input('License #', user?.DocumentNumber)}

          {input('License Expiry', user?.Date_of_Expiry)}
        </View>
      </ScrollView>
      <GradientButton
        title={'Save Changes'}
        loading={loading}
        onPress={openRBSheet}
        style={styles.button}
        titleStyle={styles.buttonTitle}
      />
      <RBSheet
        ref={refRBSheet}
        height={responsiveHeight(50)}
        closeOnDragDown={true}
        closeOnPressMask={true}
        closeDuration={200}
        customStyles={{
          wrapper: styles.wrapper,
          container: styles.rbSheetContainer,
          draggableIcon: styles.draggableIcon,
        }}>
        <OnSaveModal onNoPress={onNoPress} onYesPress={onYesPress} />
      </RBSheet>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    backgroundColor: Colors.primary,
  },

  contentContainerStyle: {
    paddingTop: '13%',
    ...LISTPADDINGBOTTOM,
  },
  dataWrapper: {
    paddingHorizontal: '5%',
  },
  fieldWrapper: {
    marginBottom: '10%',
  },
  fieldPadding: {
    marginBottom: '1%',
  },
  fieldTitle: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    textTransform: 'capitalize',
  },
  fieldDetails: {
    fontFamily: Fonts.regular,
  },
  button: {
    backgroundColor: Colors.primaryButton,
    marginTop: '5%',
    width: '90%',
    alignSelf: 'center',
    marginBottom: '7%',
    position: 'absolute',
    bottom: 0,
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },

  rbSheetContainer: {
    ...ELEVATION,
    borderTopLeftRadius: responsiveFontSize(3),
    borderTopRightRadius: responsiveFontSize(3),
    alignItems: 'center',
    paddingHorizontal: '5%',
    paddingTop: 0,
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
    backgroundColor: '#323036',
  },

  draggableIcon: {
    backgroundColor: Colors.dimWhite,
    width: responsiveWidth(25),
    marginVertical: responsiveHeight(2.5),
  },
  loader: {
    backgroundColor: 'rgba(52, 52, 52, 0.5)',
    position: 'absolute',
    alignSelf: 'center',
    height: '100%',
    width: '100%',

    zIndex: 1,
  },
});

export default ConfirmLicenseDetails;
