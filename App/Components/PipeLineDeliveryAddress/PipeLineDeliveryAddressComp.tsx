import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  DatePicker,
  EditAddressModal,
  Header,
  Loader,
  Modal,
  PreferredPickUpAddress,
} from '../../Components';
import PreferredPickUpTime from '../../Components/PreferredPickUpTime/PreferredPickUpTime';
import {dateFormat, FunnelTypes, newDateFormat} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {cloneDeep} from '../../Utilities';
export interface Props {
  item?: any;
  closeModal?: any;
  funnelType?: any;
  addressDetails?: any;
  id?: any;
}
const PipeLineDeliveryAddress: React.FC<Props> = ({
  item,
  closeModal,
  funnelType,
  addressDetails,
  id,
}) => {
  const dispatch = useDispatch();

  const getDeliveryAddressModal = useSelector(
    (state: IState) => state.pipeline.getDeliveryAddressModal
  );

  const setPickUpAddress = useSelector(
    (state: IState) => state.pipeline.setPickUpAddress
  );

  const getMemberAddress = useSelector(
    (state: IState) => state.pipeline.getMemberAddress
  );

  const [Address, setAddress] = useState([
    {
      id: 1,
      title: 'Home ',
      checked: false,
      street: '',
      city: '',
      province: '',
      postalCode: '',
      addressType: 1,
    },
    {
      id: 2,
      title: 'Work ',
      checked: false,
      street: '',
      city: '',
      province: '',
      postalCode: '',
      addressType: 2,
    },
    {
      id: 3,
      title: 'Alternate ',
      checked: false,
      street: '',
      city: '',
      province: '',
      postalCode: '',
      addressType: 3,
    },
  ]);
  const [venddeAdress, setVenddeAddress] = useState([
    {
      id: 1,
      title: 'Home ',
      checked: false,
      street: '8 Clarence Street',
      city: 'Kingston',
      province: 'Ontario',
      postalCode: 'K7L 5H8',
      addressType: 1,
      userAddressId: 1,
    },
    {
      id: 2,
      title: 'Work ',
      checked: false,
      street: '88 Spadina Avenue',
      city: 'Ottawa',
      province: 'Ontario',
      postalCode: 'K1Y 2C1',
      addressType: 2,
      userAddressId: 2,
    },
    {
      id: 3,
      title: 'Alternate ',
      checked: false,
      street: '8 Clarence Street',
      city: 'Kingston',
      province: 'Ontario',
      postalCode: 'K7L 5H8',
      addressType: 3,
      userAddressId: 3,
    },
  ]);

  const firstTime = useRef(true);
  const [selectedAddress, setselectedAddress] = useState({});
  const [selectedItem, setselectedItem] = useState('');
  const [selectedItemForTime, setselectedItemForTime] = useState('');
  const [selectedAddressForEdit, setselectedAddressForEdit] = useState({});
  const [visible, setvisible] = useState(false);
  const [IsEdit, setIsEdit] = useState(false);

  const [selectedDeliveryPreference, setselectedDeliveryPreference] =
    useState(2);
  const [Morning1, setMorning] = useState([
    {
      id: 1,
      title: 'MORNING',
      icon: Images.morning,
      time: '8:00AM - 12:00PM',
    },
    {
      id: 2,
      title: 'AFTERNOON',
      icon: Images.afternoon,
      time: '12:00PM - 4:00PM',
    },
    {
      id: 3,
      title: 'EVENING',
      icon: Images.evening,
      time: '4:00PM - 8:00PM',
    },
  ]);

  const [selectedDate, setSelectedDate] = useState();

  const [pickupDate, setPickupDate] = useState();

  useEffect(() => {
    let data = {
      orderFunnelId: item?.orderFunnelId,
      type: 1,
    };
    let inprocess =
      item?.garageItem?.vehicleMake?.garage?.pipeLineDetails[0]
        ?.pipeLineDealStatus?.createdBy;
    let alternativeValue = item?.orderFunnel?.agreement?.sellerId;

    dispatch(
      PipeLineActions.getMemberAddressRequest(
        funnelType === FunnelTypes.Purchase || funnelType === FunnelTypes.Trade
          ? inprocess || alternativeValue
          : item?.garageItem?.addedById,
        data
      )
    );
  }, [item]);
  useEffect(() => {
    if (
      funnelType === FunnelTypes.Purchase ||
      funnelType === FunnelTypes.Trade
    ) {
      let newDate = new Date(addressDetails?.pickupDeliveryDate);
      setSelectedDate(newDate);
    } else {
      if (funnelType === FunnelTypes.Sell && id === 2) {
        let newDate = new Date(
          item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate
        );
        setSelectedDate(newDate);
      } else {
        let newDate = new Date(
          item?.orderFunnel?.orderFunnelAddress?.pickupDeliveryDate
        );
        setSelectedDate(newDate);
      }
    }
  }, []);

  const onChangeData = (data) => {
    setPickupDate(data);
  };

  const onSelectDate = (date) => {
    onChangeData(date);
  };

  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
    } else {
      if (getMemberAddress?.data) {
        if (
          funnelType === FunnelTypes.Purchase ||
          funnelType === FunnelTypes.Trade
        ) {
          if (id === 2) {
            var deliveryAddress = item?.orderFunnel?.orderDeliveryAddress;
            let newAdress = cloneDeep(Address);
            const newArr = newAdress.map((item, index) => {
              if (item?.addressType === deliveryAddress?.pickUpAddressType) {
                item.street = deliveryAddress?.street;
                item.city = deliveryAddress?.city;
                item.province = deliveryAddress?.province;
                item.postalCode = deliveryAddress?.postalCode
                  ? deliveryAddress?.postalCode
                  : '';
                item.checked = true;
                setselectedAddress(item);
              }
              return item;
            });

            setAddress([...newArr]);
            setselectedItemForTime(
              deliveryAddress?.pickUpTimeType
                ? deliveryAddress?.pickUpTimeType
                : ''
            );
          } else {
            let newAdress = cloneDeep(Address);
            const newArr = newAdress.map((item, index) => {
              if (
                item?.addressType ===
                getDeliveryAddressModal?.data?.pickUpAddressType
              ) {
                item.street = getDeliveryAddressModal?.data?.street;
                item.city = getDeliveryAddressModal?.data?.city;
                item.province = getDeliveryAddressModal?.data?.province;
                item.postalCode = getDeliveryAddressModal?.data?.postalCode
                  ? getDeliveryAddressModal?.data?.postalCode
                  : '';
                item.checked = true;
                setselectedAddress(item);
              }

              return item;
            });

            setAddress([...newArr]);
            setselectedItemForTime(
              getDeliveryAddressModal?.data?.pickUpTimeType
                ? getDeliveryAddressModal?.data?.pickUpTimeType
                : ''
            );
          }
        } else {
          if (funnelType === FunnelTypes.Sell && id === 2) {
            let address = item?.orderFunnel?.orderDeliveryAddress;
            let newAddress = cloneDeep(Address);
            const newArr = newAddress.map((item, index) => {
              if (item?.addressType === address?.pickUpAddressType) {
                item.street = address?.street;
                item.city = address?.city;
                item.province = address?.province;
                item.postalCode = address?.postalCode
                  ? address?.postalCode
                  : '';
                item.checked = true;
                setselectedAddress(item);
              }
              return item;
            });
            setAddress([...newArr]);
            setselectedItemForTime(
              address?.pickUpTimeType ? address?.pickUpTimeType : ''
            );
          } else {
            let address = item?.orderFunnel?.orderFunnelAddress;
            let newAddress = cloneDeep(Address);
            const newArr = newAddress.map((item, index) => {
              if (item?.addressType === address?.pickUpAddressType) {
                item.street = address?.street;
                item.city = address?.city;
                item.province = address?.province;
                item.postalCode = address?.postalCode
                  ? address?.postalCode
                  : '';
                item.checked = true;
                setselectedAddress(item);
              }

              return item;
            });
            setAddress([...newArr]);
            setselectedItemForTime(
              address?.pickUpTimeType ? address?.pickUpTimeType : ''
            );
          }
        }
      }
    }
  }, [getDeliveryAddressModal, setPickUpAddress?.data, getMemberAddress]);

  useEffect(() => {
    if (funnelType === FunnelTypes.Sell && id === 2) {
      const newArr = venddeAdress.map((item, index) => {
        for (let index1 = 0; index1 < Address.length; index1++) {
          if (index === index1) {
            return (Address[index1] = {...Address[index1], ...item});
          }
        }
      });
      setAddress([...newArr]);
      return;
    } else {
      if (getMemberAddress?.data) {
        const newArr = getMemberAddress?.data.map((item, index) => {
          for (let index1 = 0; index1 < Address.length; index1++) {
            if (index === index1) {
              return (Address[index1] = {...Address[index1], ...item});
            }
          }
        });
        setAddress([...newArr]);
      }
    }
  }, [getMemberAddress?.data]);
  const onPressForEdit = (item) => {
    setselectedAddressForEdit(item);
    setIsEdit(!IsEdit);
    setvisible(!visible);
  };
  const closeListingModal = () => {
    setvisible(false);
  };

  const onPressHandlerForTick = (color) => {
    const newArr = Address.map((item, index) => {
      if (item.addressType === color.id) {
        item.checked || (item.checked = true);
        setselectedAddress(item);
      } else {
        item.checked = false;
      }
      return item;
    });
    setAddress([...newArr]);
  };
  const onContinuePressed = () => {
    let finalData =
      funnelType === FunnelTypes.Purchase || funnelType === FunnelTypes.Trade
        ? cloneDeep(addressDetails)
        : funnelType === FunnelTypes.Sell && id === 2
        ? cloneDeep(addressDetails)
        : cloneDeep(item?.orderFunnel?.orderFunnelAddress);

    let data = {
      isDeliveryCheckList: false,
      street: selectedAddress.street,
      city: selectedAddress.city,
      province: selectedAddress.province,
      pickupDeliveryDate: pickupDate
        ? pickupDate
        : funnelType === FunnelTypes.Consign
        ? addressDetails?.pickupDeliveryDate
        : item?.orderFunnel?.orderDeliveryAddress?.pickupDeliveryDate,
      // deliveryPreferenceType:
      // deliveryType: 1,
      funnelid: item?.orderFunnelId,
      addressType:
        funnelType === FunnelTypes.Purchase || funnelType === FunnelTypes.Trade
          ? 2
          : funnelType === FunnelTypes.Sell && id === 2
          ? 2
          : 1,
      pickUpAddressType: selectedAddress.id
        ? selectedAddress.id
        : selectedAddress?.pickUpAddressType,
      pickUpTimeType: selectedItemForTime,
    };

    let newpayload = {...finalData, ...data};
    dispatch(
      PipeLineActions.setPickUpAddressRequest(newpayload, funnelType, id)
    );
    closeModal();
  };

  return (
    <View style={styles.container}>
      <Header
        translucent
        style={styles.header}
        onBackPress={closeModal}
        title={id === 1 ? 'Pick Up Details' : 'Delivery Details'}
      />
      <ScrollView contentContainerStyle={{...LISTPADDINGBOTTOM}}>
        <Loader
          loaderStyle={styles?.loaderPipeLine}
          type={'positionAbsolute'}
          fullScreen
          loading={setPickUpAddress?.loading || getMemberAddress?.loading}
          style={styles?.loaderBackground}
        />

        <View style={styles.ViewOfPickUpAddress}>
          <PreferredPickUpAddress
            containerStyle={styles?.containerAddress}
            Addresses={Address}
            onPressHandlerForTick={onPressHandlerForTick}
            onPressForEdit={onPressForEdit}
            selectedItem={selectedItem}
            from={'pipeLine'}
            type={'VenddeAddress'}
          />

          <DatePicker
            minimumDate={new Date()}
            type={'text'}
            containerStyle={styles?.itemContainerStyle}
            placeHolder={'PickUp Date Change'}
            onPressSave={onSelectDate}
            style={styles?.dateStyle}
            from={'pipeLine'}
            selectedDate={selectedDate || pickupDate || new Date()}
            startDate={getDeliveryAddressModal?.data?.pickupDeliveryDate}>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                height: responsiveHeight(5),
                backgroundColor: Colors.primaryLight,
              }}>
              <Text style={styles.textInputView}>
                {pickupDate
                  ? newDateFormat(pickupDate)
                  : selectedDate
                  ? newDateFormat(selectedDate)
                  : dateFormat(new Date())}
              </Text>
            </View>
          </DatePicker>

          <PreferredPickUpTime
            list={Morning1}
            setselectedItemForTime={setselectedItemForTime}
            selectedItemForTime={selectedItemForTime}
            style={styles?.pickUpTime}
          />
        </View>
        <Button
          disabled={
            selectedDeliveryPreference === 2
              ? selectedAddress && selectedItemForTime
                ? false
                : true
              : selectedDeliveryPreference === 1
              ? selectedItem
                ? false
                : true
              : true
          }
          onPress={onContinuePressed}
          titleStyle={styles.buttonTitle}
          style={
            selectedDeliveryPreference === 2
              ? selectedAddress && selectedItemForTime
                ? styles.submitButton
                : styles.button
              : selectedDeliveryPreference === 1
              ? selectedItem
                ? styles.submitButton
                : styles.button
              : styles.button
          }
          title={' SAVE AND CONTINUE'}
        />
      </ScrollView>
      <Modal visible={visible}>
        <EditAddressModal
          onPressForEdit={onPressForEdit}
          closeModal={closeListingModal}
          title={'ALTERNATE ADDRESS'}
          selectedAddress={selectedAddressForEdit}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
    width: responsiveWidth(100),
  },
  dateStyle: {
    marginTop: responsiveFontSize(8),
  },
  buttonTitle: {
    fontWeight: 'bold',
    fontSize: responsiveFontSize(2),
    color: Colors.white,
  },
  loaderPipeLine: {
    // height: responsiveFontSize(90),
    paddingBottom: responsiveHeight(50),
  },
  containerAddress: {
    bottom: responsiveFontSize(1),
  },
  textInputView: {
    ...BORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    backgroundColor: Colors.primaryLight,

    textAlign: 'center',

    //paddingTop:responsiveHeight(1.5),
    borderColor: Colors.optionsView,
    color: Colors?.white,
  },
  pickUpTime: {
    marginTop: responsiveFontSize(10),
  },
  loaderBackground: {
    backgroundColor: Colors.primary,
  },

  header: {
    backgroundColor: Colors.primary,
  },

  itemContainer: {
    paddingTop: responsiveFontSize(6),
    paddingBottom: responsiveFontSize(8),
  },

  ViewOfPickUpAddress: {
    width: '92%',
    alignSelf: 'center',
  },

  textStyle: {
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.8),
    color: Colors.lightText,
  },

  submitButton: {
    marginTop: responsiveFontSize(10),
    backgroundColor: Colors.primaryButton,
    width: responsiveWidth(90),
    alignSelf: 'center',
    ...BORDERRADIUS,
    bottom: responsiveFontSize(1.5),
  },
  button: {
    backgroundColor: Colors.optionsView,
    marginTop: responsiveFontSize(10),
    width: responsiveWidth(90),
    alignSelf: 'center',
    ...BORDERRADIUS,
    bottom: responsiveFontSize(1.5),
  },
  itemContainerStyle: {
    color: Colors?.white,
  },
});

export default PipeLineDeliveryAddress;
