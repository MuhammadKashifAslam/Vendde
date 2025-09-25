import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {DropOffCenters, MiddleText} from '../';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';

export interface Props {
  paymentPrefered: any;
}

const paymentMethod: React.FC<Props> = ({paymentPrefered}) => {
  const [selectedItem, setselectedItem] = useState('');
  const renderItem = (item: any) => {
    const onPressHandler = () => {
      setselectedItem(item?.id);
    };
    return (
      <DropOffCenters
        item={item}
        type={'PaymentMethod'}
        onPress={onPressHandler}
        selectedItem={selectedItem}
      />
    );
  };
  return (
    <>
      <View style={styles.list}>{paymentPrefered.map(renderItem)}</View>
    </>
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: responsiveWidth(4),
    width: '94%',
    alignSelf: 'center',
    paddingVertical: responsiveHeight(2),
  },
});

const MemodFuncComponent = React.memo(paymentMethod);
export default MemodFuncComponent;
