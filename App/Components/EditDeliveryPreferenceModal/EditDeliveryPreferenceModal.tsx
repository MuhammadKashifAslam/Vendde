import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddressWithGoogleField,
  GradientButton,
  Header,
  Loader,
} from '../../Components';
import {FONT_SIZE, Toast_Types} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKER_STYLE,
} from '../../Themes/Helpers';
import {checkIfEmpty} from '../../Utilities';
import AvoideKeyBoard from '../AvoideKeyBoard/AvoideKeyBoard';

export interface Props {
  closeModal?(): void;
  title?: string;
  selectedAddress?: any;
  type?: string;
  addressType?: string;
}

const EditAddressModal: React.FC<Props> = ({
  closeModal,
  title,
  selectedAddress,
  addressType,
  type,
}) => {
  const userdetailRequest = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const addressPayload = useRef(selectedAddress);
  const dispatch = useDispatch();
  const [address, setAddress] = useState('');
  const [city, setcity] = useState('');
  const [province, setprovince] = useState('');
  const [postalCode, setpostalCode] = useState('');
  const [changesMake, setchangesMake] = useState(false);
  const [data, setdata] = useState({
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
    let result = (({street, city, province, postalCode, addressType}) => ({
      street,
      city,
      province,
      postalCode,
      addressType,
    }))(selectedAddress);

    setdata({
      ...data,
      ...result,
    });
  }, [selectedAddress]);

  const onSave = () => {
    if (
      checkIfEmpty(addressPayload.current?.street, 'Please enter your address')
    ) {
      return;
    }
    if (checkIfEmpty(addressPayload.current?.city, 'Please enter your city ')) {
      return;
    }
    if (
      checkIfEmpty(
        addressPayload.current?.province,
        'Please enter your province '
      )
    ) {
      return;
    }

    if (
      checkIfEmpty(
        addressPayload.current?.postalCode,
        'Please enter your postal code ',
        Toast_Types.info
      )
    ) {
      return;
    }

    dispatch(
      UserActions.adduseraddressRequest([addressPayload.current], closeModal)
    );

    setchangesMake(false);
  };
  const onChangeData = (data) => {
    addressPayload.current = {
      ...addressPayload.current,
      ...data,
    };
    setchangesMake(true);
  };
  return (
    <View style={styles.parentContainer}>
      <Header
        style={styles.headerStyle}
        onBackPress={closeModal}
        translucent
        title={'ENTER YOUR ADDRESS'}
        titleStyle={styles?.textStyle}
      />
      <Loader
        type={'positionAbsolute'}
        fullScreen
        loading={userdetailRequest.loading}
      />

      <AvoideKeyBoard>
        <ScrollView
          keyboardShouldPersistTaps={'handled'}
          style={styles?.container}>
          <AddressWithGoogleField
            selectedAddress={selectedAddress}
            title={''}
            getData={onChangeData}
            // googleTextInputStyle={styles?.googleTextInputStyle}
          />

          <GradientButton
            disabled={!changesMake}
            titleStyle={styles.buttonTitleForEdit}
            style={[
              !changesMake ? styles.disabledButton : styles.buttonForEdit,
            ]}
            title={'Save & Close'}
            onPress={onSave}
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  parentContainer: {
    backgroundColor: Colors.blackLight,
  },
  container: {
    backgroundColor: Colors.blackLight,
    width: responsiveWidth(90),
    alignSelf: 'center',
    paddingVertical: responsiveHeight(8),
  },
  buttonContainer: {
    backgroundColor: Colors.transparent,
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
  },
  lowerContainer: {
    marginBottom: responsiveHeight(27),
    marginTop: responsiveFontSize(1),
  },
  provinceTitleStyle: {marginTop: responsiveFontSize(1)},
  pickerWrapper: {
    marginTop: responsiveFontSize(1),
    height: PICKER_STYLE.normalPickerHeight,
    marginHorizontal: responsiveWidth(2.6),
    width: '95%',
  },
  titleStyle: {
    marginLeft: responsiveWidth(3),
    color: Colors.lightText,
    fontSize: responsiveFontSize(1.6),
  },
  optionViewContainer: {width: responsiveWidth(94.5)},
  mainViewOfEditDelivery: {
    backgroundColor: Colors?.settingHeader,
    // width: responsiveWidth(100),
    marginBottom: responsiveHeight(7),
  },
  headerStyle: {
    backgroundColor: Colors?.settingHeader,
    width: responsiveWidth(100),
  },
  buttonTitleForEdit: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: Colors.white,
  },
  textInputView: {
    ...BORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    color: Colors.white,
    paddingHorizontal: responsiveWidth(4),
    alignSelf: 'center',
    height: responsiveHeight(7),
    width: '95%',
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
  },
  titleContainer: {
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors.videoCard,
  },
  optionView: {
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors.videoCard,
    width: responsiveWidth(95),
  },
  textStyle: {
    fontSize: FONT_SIZE?.medium,
    textTransform: 'capitalize',
  },

  buttonForEdit: {
    width: responsiveWidth(90),
    ...BORDERRADIUSNew,
    alignSelf: 'center',
    marginTop: responsiveHeight(6),
  },
  pickerContainer: {
    paddingTop: responsiveHeight(1),
    paddingHorizontal: responsiveHeight(1),
  },
  disabledButton: {
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(6),
    width: responsiveWidth(90),
    alignSelf: 'center',
    // alignItems: 'flex-end',
  },
  googleTextInputStyle: {
    width: responsiveWidth(88),
    alignSelf: 'center',
  },
});

export default EditAddressModal;
