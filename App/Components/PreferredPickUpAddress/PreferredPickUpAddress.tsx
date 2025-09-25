import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {AddressComponent, MiddleText, Modal} from '../';
import colors from '../../Themes/Colors';
import EditAddressModal from '../EditDeliveryPreferenceModal/EditDeliveryPreferenceModal';

export interface Props {
  containerStyle?: any;
  Addresses?: any;
  selectedItem?: any;
  onPressHandlerForTick?: any;
  from?: any;
  user?: any;
  type?: any;
}

const PreferredPickUpAddress: React.FC<Props> = ({
  containerStyle,
  Addresses,
  selectedItem,
  onPressHandlerForTick,
  from,
  user,
  type,
}) => {
  const [selectedAddressForEdit, setselectedAddressForEdit] = useState({});
  const [deliveryFee, setdeliveryFee] = useState(0);
  const [selectedAddress, setselectedAddress] = useState(null);
  const [visible, setvisible] = useState(false);
  useEffect(() => {
    if (selectedAddress?.userAddressId) {
    } else {
      setselectedAddress(Addresses[0]);
    }
    Addresses.map((item: any) => {
      return item?.checked ? setdeliveryFee(item?.distance) : null;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Addresses]);

  const renderItemForAddress = (item: any) => {
    const onPressItem = () => {
      onPressHandlerForTick(item);
      setselectedAddress(item);
    };

    return item?.street && item?.city && item?.province && item?.postalCode ? (
      <AddressComponent
        item={item}
        onPress={onPressItem}
        onEditpress={onPressForEdit}
        selectedItem={selectedItem}
        from={from}
      />
    ) : null;
  };

  const onPressForEdit = (item: any) => {
    setselectedAddressForEdit(item);
    setvisible(!visible);
    setselectedAddress(item);
  };
  const closeListingModal = () => {
    setvisible(false);
  };
  return (
    <View style={containerStyle}>
      <MiddleText
        left
        isBold
        size={1.9}
        text={
          from === 'TradePurchase'
            ? `Your delivery location is`
            : `Your pick up location is`
        }
        style={styles.selectPreferedAddress}
      />

      <View style={styles.list}>{Addresses.map(renderItemForAddress)}</View>
      {from === 'TradePurchase' ? (
        <View>
          <Text style={styles.deliveryFee}>
            Delivery Fees is ${' '}
            {deliveryFee && deliveryFee !== 0 ? Math.ceil(deliveryFee) : '1/KM'}
          </Text>
          <Text style={styles?.textStyle}>
            Your vehicle will be move between locations in a fully enclosed
            trailer.
          </Text>
        </View>
      ) : null}

      <Modal visible={visible}>
        <EditAddressModal
          type="withGoogleField" // onPressForEdit={onPressForEdit}
          closeModal={closeListingModal}
          title={'ALTERNATE ADDRESS'}
          selectedAddress={selectedAddressForEdit}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  selectPreferedAddress: {
    paddingVertical: responsiveHeight(2),
    paddingLeft: responsiveWidth(2),
    textTransform: 'none',
  },
  list: {
    bottom: responsiveHeight(2),
  },
  textStyle: {
    color: colors?.InfoStyleNew,
    fontSize: responsiveFontSize(1.5),
  },
  deliveryFee: {
    color: 'white',
    fontSize: responsiveFontSize(2),
    fontWeight: 'bold',
    paddingVertical: responsiveFontSize(2),
  },
});

// const MemodFuncComponent = React.memo(PreferredPickUpAddress);
export default PreferredPickUpAddress;
