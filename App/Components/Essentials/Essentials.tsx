import React, {useState} from 'react';
import {FlatList, View, StyleSheet} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {CheckDropDown, DropDownHeader} from '..';
import {IOS} from '../../Constants';
import {Colors} from '../../Themes';
import {STATUSBARHEIGHT} from '../../Themes/Helpers';

import {Modal, Button} from '..';

export default function Essential(props) {
  const {visible, onPress} = props;
  const [open, setopen] = useState(false);

  const [deliveryList, setDeliveryList] = useState([
    {
      id: 1,
      title: 'Alberta',
      description:
        'The vehicle is in transport now.\n\nOnce it has arrived at it’s destination service Centre, notify the member by clicking the “Gettin’ a Safety” box.',
      status: true,
      open: false,
    },
    {
      id: 2,
      title: 'British Colombia',
      description:
        'The vehicle should have its safety completed any time now.\n\nOnce complete, order transport to have the vehicle delivered to the detail centre or body shop for exterior touch ups.\n\nCheck the 2nd “Transit” button, to notify the member their vehicle has been safetied and is on route to be detailed!\n\nIf the detail is done by the same centre doing the safety, check the “Gettin’ Detailed” button to proceed and notify the member their vehicle has been safetied.',
      status: true,
      open: false,
    },
    {
      id: 3,
      title: 'Manitoba',
      description:
        'When the vehicle arrives at its destination detailer or body shop, check the “Gettin’ Detailed” button to notify the member their vehicle has landed at the detailer and is being reconditioned!\n\nIf the vehicle was detailed by the same service centre who completed the safety, and is on route to them, check the 3rd “Transit” button to notify the member the vehicle has been reconditioned and I on route to them!',
      status: false,
      open: false,
    },
    {
      id: 4,
      title: 'New brunswick',
      description:
        'Once the detail has been completed, order the final transportation to deliver the vehicle to the members chosen address.\n\nENSURE YOU DELIVER TO THE CORRECT ADDRESS SELECTED BY THE MEMBER\n\nWhen the vehicle is on route, check the 3rd “Transit” button, to notify the member their vehicle is on route to them!',
      status: false,
      open: false,
    },
    {
      id: 5,
      title: 'Newfoundland',
      description:
        'The vehicle is in transport now.\n\nOnce it has arrived at it’s destination service Centre, notify the member by clicking the “Gettin’ a Safety” box.',
      status: false,
      open: false,
    },
    {
      id: 6,
      title: 'Northwest Territories',
      description:
        'The vehicle is in transport now.\n\nOnce it has arrived at it’s destination service Centre, notify the member by clicking the “Gettin’ a Safety” box.',
      status: false,
      open: false,
    },
    {
      id: 6,
      title: 'Nova Scotia',
      description:
        'The vehicle is in transport now.\n\nOnce it has arrived at it’s destination service Centre, notify the member by clicking the “Gettin’ a Safety” box.',
      status: false,
      open: false,
    },
  ]);
  const keyExtractor = (item, index) => index.toString();

  const [list1, setlist] = useState([
    {name: 'CarFax Report', value: '$59.99'},
    {name: 'Vehicle Cleaning Package', value: '$59.99'},
    {name: 'Fuel Expense', value: '$59.99'},
    {name: 'Theft Deterrent', value: '$59.99'},
    {name: 'Delivery Charges', value: '$59.99'},
    {name: 'Wheel Locks', value: '$59.99'},
    {name: 'Licensing Fee', value: '$59.99'},
  ]);
  const onPressDeliveryOpen = (i) => {
    let data = deliveryList;
    data[i - 1].open = !data[i - 1].open;
    setDeliveryList(data);
    setopen(!open);
  };

  const renderDelivery = ({item, index}: any) => {
    return (
      <CheckDropDown
        checked={item?.status}
        item={item}
        list={item}
        text={item.description}
        onpress={onPressDeliveryOpen}
        dropDown={true}
      />
    );
  };
  return (
    <Modal closeModal={onPress} visible={visible}>
      <View style={styles.container}>
        <DropDownHeader
          arrowDown={true}
          value={'$5,250.08'}
          title={'Essentials'}
        />
        <FlatList
          showsVerticalScrollIndicator={false}
          data={deliveryList}
          keyExtractor={keyExtractor}
          renderItem={renderDelivery}
        />
        <Button
          onPress={onPress}
          title={'Cancel Changes'}
          style={[styles.button, styles.btn]}
          titleStyle={styles.searchButtonTitle}
        />
      </View>
    </Modal>
  );
}
// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
    ...(IOS ? {...STATUSBARHEIGHT} : null),
  },
  button: {
    height: responsiveHeight(8),
    borderRadius: 0,
  },
});
