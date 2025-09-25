import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddressWithGoogleField,
  AvoideKeyBoard,
  Button,
  CheckBox,
  GradientButton,
  Loader,
  MiddleText,
} from '../../../Components';
import {Toast_Types, FONT_SIZE} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {
  BORDERRADIUS,
  LISTPADDINGBOTTOM,
  PICKER_STYLE,
} from '../../../Themes/Helpers';
import {checkIfEmpty} from '../../../Utilities';

const PersonalDetail = () => {
  const dispatch = useDispatch();
  const [updated, setupdated] = useState(true);

  // useEffect(() => {
  //   // dispatch(UserActions.userdetailRequest());
  // }, [updated]);

  const user = useSelector((state: IState) => state?.user?.user);
  const userDetailRequest = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const adduseraddress = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const scrollRef: any = useRef<ScrollView>(null);
  const [HomeAddressPickerOpener, setHomeAddressPickerOpener] = useState('');
  const [BillingAddressPickerOpener, setBillingAddressPickerOpener] =
    useState('');
  const [DeliveryAddressPickerOpener, setDeliveryAddressPickerOpener] =
    useState('');
  const [unDoChanges, setunDoChanges] = useState(true);
  const [BillingAddressCheckbox, setBillingAddressCheckbox] = useState(false);
  const [DeliveryAddressCheckbox, setDeliveryAddressCheckbox] = useState(false);
  const [changesMake, setchangesMake] = useState(false);
  const [data, setdata] = useState([
    {
      street: '',
      city: '',
      province: '',
      provinceAbrivation: '',
      googleSearchedAddress: '',
      postalCode: '',
      addressType: 1,
      longitude: 0,
      latitude: 0,
    },
    {
      street: '',
      city: '',
      province: '',
      provinceAbrivation: '',
      googleSearchedAddress: '',
      postalCode: '',
      addressType: 2,
      longitude: 0,
      latitude: 0,
      isSameBillingAddress: false,
    },
    {
      street: '',
      city: '',
      province: '',
      provinceAbrivation: '',
      googleSearchedAddress: '',
      postalCode: '',
      addressType: 3,
      longitude: 0,
      latitude: 0,
      isSameBillingAddress: false,
      isSameShippingAddress: false,
    },
  ]);
  const [homestreet, sethomestreet] = useState('');
  const [homecity, sethomecity] = useState('');
  const [homeprovince, sethomeprovince] = useState('');
  const [homepostalcode, sethomepostalcode] = useState(null);
  const [homeAddress, sethomeAddress] = useState(data);
  const [billingAddress, setbillingAddress] = useState([data[1]]);
  const [deliveryAddress, setdeliveryAddress] = useState([data[2]]);
  const [datauploadlist, setdatauploadlist] = useState([
    {
      street: `${data[0]?.street}`,
      city: `${data[0]?.city}`,
      province: `${data[0]?.province}`,
      provinceAbrivation: `${data[0]?.provinceAbrivation}`,
      postalCode: `${data[0]?.postalCode}`,
      latitude: `${data[0]?.latitude}`,
      longitude: `${data[0]?.longitude}`,
      googleSearchedAddress: `${data[0]?.googleSearchedAddress}`,
      addressType: 1,
    },
    {
      street: `${data[1]?.street}`,
      city: `${data[1]?.city}`,
      province: `${data[1].province}`,
      provinceAbrivation: `${data[1].provinceAbrivation}`,
      postalCode: `${data[1].postalCode}`,
      latitude: `${data[1].latitude}`,
      longitude: `${data[1].longitude}`,
      googleSearchedAddress: `${data[1]?.googleSearchedAddress}`,
      addressType: 2,
      isSameBillingAddress: `${data[1].isSameBillingAddress}`,
    },
    {
      street: `${data[2].street}`,
      city: `${data[2].city}`,
      province: `${data[2].province}`,
      provinceAbrivation: `${data[2].provinceAbrivation}`,
      postalCode: `${data[2].postalCode}`,
      latitude: `${data[2].latitude}`,
      longitude: `${data[2].longitude}`,
      googleSearchedAddress: `${data[2]?.googleSearchedAddress}`,
      addressType: 3,
      isSameShippingAddress: `${data[2].isSameShippingAddress}`,
    },
  ]);
  useEffect(() => {
    if (user) {
      if (user?.userAddresses) {
        const newArr = user?.userAddresses?.map((item: any) => {
          let obj = {
            street: item.street,
            city: item.city,
            province: item.province,
            postalCode: item.postalCode,
            addressType: item.addressType,
            latitude: item.latitude,
            longitude: item.longitude,
            isSameBillingAddress: item?.isSameBillingAddress || false,
            isSameShippingAddress: item?.isSameShippingAddress || false,
            provinceAbrivation: item?.provinceAbrivation,
            googleSearchedAddress: item?.googleSearchedAddress,
          };
          data.splice(item.addressType - 1, 1, obj);

          if (item.addressType === 1) {
            sethomestreet(item.street);
            sethomecity(item.city);
            sethomeprovince(item.province);
            sethomepostalcode(item.postalCode);
          }
          const newArrj = data?.map((itemoflist: any) => {
            if (itemoflist.addressType === item.addressType) {
              itemoflist.street = item.street;
              itemoflist.city = item.city;

              itemoflist.province = item.province;
              itemoflist.provinceAbrivation = item?.provinceAbrivation;
              itemoflist.googleSearchedAddress = item?.googleSearchedAddress;
              itemoflist.postalCode = item.postalCode;
              itemoflist.latitude = item.latitude;
              itemoflist.longitude = item.longitude;
            }

            return itemoflist;
          });

          const newArr = datauploadlist?.map((itemoflist: any) => {
            if (itemoflist.addressType === item.addressType) {
              itemoflist.street = item.street;
              itemoflist.city = item.city;
              itemoflist.province = item.province;
              itemoflist.provinceAbrivation = item?.provinceAbrivation;
              itemoflist.postalCode = item.postalCode;
              itemoflist.latitude = item.latitude;
              itemoflist.longitude = item.longitude;
            }
            return itemoflist;
          });

          if (data[0]) {
            sethomeAddress([data[0]]);
          }
          if (data[1]) {
            setbillingAddress([data[1]]);
          }
          if (data[2]) {
            setdeliveryAddress([data[2]]);
          }
        });
        if (
          user?.userAddresses[1] ||
          user?.userAddresses[1]?.isSameBillingAddress
        ) {
          setBillingAddressCheckbox(
            user?.userAddresses[1]?.isSameBillingAddress
          );
        }
        if (
          user?.userAddresses[2] ||
          user?.userAddresses[2]?.isSameDeliveryAddress
        ) {
          setDeliveryAddressCheckbox(
            user?.userAddresses[2]?.isSameShippingAddress
          );
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, unDoChanges]);

  const DeliveryAddressPressed = () => {
    setHomeAddressPickerOpener('');
    setBillingAddressPickerOpener('');
    setDeliveryAddressPickerOpener('');
    setchangesMake(true);
    if (DeliveryAddressCheckbox === false) {
      setdeliveryAddress(homeAddress);
      let datauploadlistobj = {
        street: data[0].street,
        city: data[0].city,
        province: data[0].province,
        postalCode: data[0].postalCode,
        provinceAbrivation: data[0]?.provinceAbrivation,
        addressType: 3,
        latitude: data[0].latitude,
        longitude: data[0].longitude,
        googleSearchedAddress: `${data[0]?.googleSearchedAddress}`,

        isSameShippingAddress: !DeliveryAddressCheckbox,
      };
      datauploadlist.splice(2, 1, datauploadlistobj);
    } else {
      setdeliveryAddress([data[2]]);
      let datauploadlistobj = {
        street: data[2].street,
        city: data[2].city,
        province: data[2].province,
        postalCode: data[2].postalCode,
        provinceAbrivation: data[2]?.provinceAbrivation,
        googleSearchedAddress: data[2]?.googleSearchedAddress,
        addressType: 3,
        latitude: data[2].latitude,
        longitude: data[2].longitude,
        isSameShippingAddress: !DeliveryAddressCheckbox,
      };
      datauploadlist.splice(2, 1, datauploadlistobj);
    }
    // eslint-disable-next-line no-lone-blocks
    {
      setDeliveryAddressCheckbox((p) => !p);
    }
  };

  const BillingAddressPressed = () => {
    setchangesMake(true);
    setHomeAddressPickerOpener('');
    setBillingAddressPickerOpener('');
    setDeliveryAddressPickerOpener('');
    if (BillingAddressCheckbox === false) {
      setbillingAddress(homeAddress);
      let datauploadlistobj = {
        street: data[0].street,
        city: data[0].city,
        province: data[0].province,
        provinceAbrivation: data[0]?.provinceAbrivation,
        postalCode: data[0].postalCode,
        addressType: 2,
        latitude: data[0].latitude,
        longitude: data[0].longitude,
        googleSearchedAddress: `${data[0]?.googleSearchedAddress}`,

        // ...datauploadlist[1],
        isSameShippingAddress: false,
        isSameBillingAddress: !BillingAddressCheckbox,
      };
      datauploadlist.splice(1, 1, datauploadlistobj);
    } else {
      setbillingAddress([data[1]]);
      let datauploadlistobj = {
        street: data[1].street,
        city: data[1].city,
        province: data[1].province,
        provinceAbrivation: data[1]?.provinceAbrivation,
        googleSearchedAddress: data[1]?.googleSearchedAddress,
        postalCode: data[1].postalCode,
        addressType: 2,
        latitude: data[1].latitude,
        longitude: data[1].longitude,
        isSameShippingAddress: false,
        isSameBillingAddress: !BillingAddressCheckbox,
      };
      datauploadlist.splice(1, 1, datauploadlistobj);
    }
    setBillingAddressCheckbox((p) => !p);
  };

  const check = () => {
    // if (BillingAddressCheckbox === true) {
    //   BillingAddressCheck();
    // }
    // if (DeliveryAddressCheckbox === true) {
    //   DeliveryAddressCheck();
    // }
  };
  const onRefresh = () => {
    dispatch(UserActions.userdetailRequest());
    dispatch(UserActions.getPrivateProfileInfoRequest(user?.userId));
  };
  const onSave = () => {
    let list = [...datauploadlist];

    if (
      checkIfEmpty(datauploadlist[0]?.street, 'Please enter your home address')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
      return;
    }
    if (
      checkIfEmpty(datauploadlist[0]?.city, 'Please enter city of home address')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
      return;
    }
    if (
      checkIfEmpty(
        datauploadlist[0]?.province,
        'Please enter province of home address'
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        datauploadlist[0]?.postalCode,
        'Please enter your postal code of Home address'
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
      return;
    }
    if (
      !datauploadlist[1].street &&
      !datauploadlist[1].city &&
      !datauploadlist[1].province &&
      !datauploadlist[1].postalCode
    ) {
      list.splice(1, 1);
    } else {
      if (
        checkIfEmpty(datauploadlist[1].street, 'Please enter your work address')
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        return;
      }
      if (
        checkIfEmpty(
          datauploadlist[1].city,
          'Please enter your city of work address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        return;
      }
      if (
        checkIfEmpty(
          datauploadlist[1].province,
          'Please enter your Province of work address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        return;
      }

      if (
        checkIfEmpty(
          datauploadlist[1].postalCode,
          'Please enter your postal code of Work address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        return;
      }
    }
    if (
      !datauploadlist[2].street &&
      !datauploadlist[2].city &&
      !datauploadlist[2].province &&
      !datauploadlist[2].postalCode
    ) {
      if (list.length === 3) {
        list.splice(2, 1);
      } else {
        list.splice(1, 1);
      }
    } else {
      if (
        checkIfEmpty(
          datauploadlist[2].street,
          'Please enter your alternate address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(100), animated: true});
        return;
      }
      if (
        checkIfEmpty(
          datauploadlist[2].city,
          'Please enter your enter city of  alternate address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(100), animated: true});
        return;
      }
      if (
        checkIfEmpty(
          datauploadlist[2].province,
          'Please enter your province of alternate address'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(100), animated: true});
        return;
      }

      if (
        checkIfEmpty(
          datauploadlist[2].postalCode,
          'Please enter your postal code of alternate address',
          Toast_Types.info
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(100), animated: true});
        return;
      }
    }

    dispatch(UserActions.adduseraddressRequest(list, onRefresh));

    setchangesMake(false);
  };

  const [addressData, setaddressData] = useState('');
  useEffect(() => {
    setaddressData(
      `${homestreet ? homestreet + ', ' : ''}${
        homecity ? homecity + ', ' : ''
      }${homeprovince ? homeprovince.split('-', 1) + ', ' : ''} ${
        homepostalcode ? homepostalcode : ''
      }`
    );
  }, [homestreet, homecity, homeprovince, homepostalcode, user, unDoChanges]);
  const unDoChange = () => {
    setupdated(!updated);
    setchangesMake(false);
    setunDoChanges(!unDoChanges);
  };

  const onPressSave = () => {
    pickerCloser(), check(), onSave();
  };
  const pickerCloser = () => {
    setHomeAddressPickerOpener(''),
      setBillingAddressPickerOpener(''),
      setDeliveryAddressPickerOpener('');
  };

  const onChangeData = (changedData: any) => {
    datauploadlist.splice(changedData?.addressType - 1, 1, changedData);
    setdatauploadlist(datauploadlist);
    data.splice(changedData?.addressType - 1, 1, changedData);
    setdata(data);

    setchangesMake(true);
  };
  return (
    <View style={styles.container}>
      <AvoideKeyBoard>
        {userDetailRequest?.loading || adduseraddress?.loading ? (
          <Loader loading={true} />
        ) : (
          <ScrollView
            contentContainerStyle={styles.scrollContentContainerStyle}
            ref={scrollRef}
            style={styles.SubContainer}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled>
            <>
              <View style={styles.personaldetailscontainer}>
                <AddressWithGoogleField
                  selectedAddress={data[0]}
                  title={'Home'}
                  getData={onChangeData}
                  googleTextInputStyle={{width: responsiveWidth(93.5)}}
                />
              </View>

              <View style={styles.subsubContainer}>
                <MiddleText
                  style={styles.subHeading}
                  size={3}
                  text={'Work '}
                  isBold
                  left
                  textTransform={'none'}
                />
                <CheckBox
                  checked={BillingAddressCheckbox}
                  onPress={BillingAddressPressed}
                  boxdesign={'new'}
                  withspace
                  onRightSmall
                  title={'Same as Home '}
                  style={styles.checkbox}
                />
              </View>

              {BillingAddressCheckbox !== true ? (
                <>
                  <AddressWithGoogleField
                    selectedAddress={data[1]}
                    title={''}
                    getData={onChangeData}
                    googleTextInputStyle={{width: responsiveWidth(93.5)}}
                  />
                </>
              ) : null}
              <View style={styles.subsubContainer}>
                <MiddleText
                  style={styles.subHeading}
                  size={3}
                  text={'Alternate '}
                  left
                  isBold
                  textTransform={'none'}
                />
                <CheckBox
                  checked={DeliveryAddressCheckbox}
                  onPress={DeliveryAddressPressed}
                  boxdesign={'new'}
                  withspace
                  style={styles.checkbox}
                  onRightSmall
                  title={'Same as Home '}
                />
              </View>
              {DeliveryAddressCheckbox !== true ? (
                <>
                  <AddressWithGoogleField
                    selectedAddress={data[2]}
                    title={''}
                    getData={onChangeData}
                    googleTextInputStyle={{width: responsiveWidth(93.5)}}
                  />
                </>
              ) : null}

              <GradientButton
                disabled={!changesMake}
                onPress={onPressSave}
                title={'Save Changes'}
                style={[
                  styles.saveButton,
                  !changesMake ? styles.disabledButton : null,
                ]}
                titleStyle={styles.saveButtonTitle}
              />

              <Button
                disabled={!changesMake}
                onPress={unDoChange}
                title={'Undo Changes'}
                style={
                  !changesMake
                    ? styles.disabledCancelButton
                    : styles.cancelButton
                }
                titleStyle={styles.saveButtonTitle}
              />
            </>
          </ScrollView>
        )}
      </AvoideKeyBoard>
    </View>
  );
};

export default PersonalDetail;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
  },
  scrollContentContainerStyle: {
    paddingTop: responsiveHeight(3),
    ...LISTPADDINGBOTTOM,
  },
  SubContainer: {
    flex: 1,
    paddingHorizontal: '3%',
    paddingBottom: '3%',
  },
  googleTextinput: {
    backgroundColor: Colors.primary,

    borderWidth: 1,
    borderColor: Colors.primaryButton,
    borderRadius: 3,

    height: responsiveHeight(6.5),
    width: responsiveWidth(94),
    color: Colors.white,
  },
  subsubContainer: {
    flexDirection: 'row',
    marginTop: '6%',
  },
  googlePoweredContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    borderColor: Colors.borderColors,
    borderTopWidth: 0.5,
  },
  saveButton: {
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    width: '90%',
    marginTop: responsiveFontSize(16),
  },
  disabledButton: {
    backgroundColor: Colors.optionsView,
    ...BORDERRADIUS,
    justifyContent: 'center',
    margin: responsiveFontSize(2),
  },
  saveButtonTitle: {
    color: Colors.primaryButtonText,
    fontFamily: Fonts.bold,
  },
  cancelButton: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
    marginHorizontal: responsiveFontSize(2),
  },
  disabledCancelButton: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
    opacity: 0.5,
    marginHorizontal: responsiveFontSize(2),
  },
  pickerWrapper: {
    marginBottom: responsiveFontSize(1),
    height: PICKER_STYLE.normalPickerHeight,
  },
  textInputView: {
    backgroundColor: Colors.primaryLight,
    borderWidth: 1,
    borderColor: Colors.optionsView,
    borderRadius: 3,
    marginBottom: responsiveFontSize(1),
  },
  optionView: {backgroundColor: Colors.optionsView},
  personaldetailscontainer: {
    marginBottom: responsiveFontSize(2.5),
    zIndex: 1,
  },
  titleContainer: {backgroundColor: Colors.primaryBorderColor},
  checkbox: {alignItems: 'center', flex: 2},
  subHeading: {flex: 1},
  Heading: {
    color: Colors.primaryButtonText,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    textTransform: 'uppercase',
    marginVertical: responsiveFontSize(4.2),
    textAlign: 'center',
  },
});
