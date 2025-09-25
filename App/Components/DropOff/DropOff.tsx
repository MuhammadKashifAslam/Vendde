import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {DropOffCenters, MiddleText} from '../';
import {Colors} from '../../Themes';

export interface Props {
  DropOffCenter?: any;
  setselectedItem?: any;
  selectedItem?: any;
  containerStyle?: any;
  from?: any;
}

const DropOff: React.FC<Props> = ({
  DropOffCenter,
  setselectedItem,
  selectedItem,
}) => {
  const renderItem = (item: any) => {
    const onPressHandler = () => {
      setselectedItem(item?.id);
    };

    return (
      <DropOffCenters
        item={item}
        onPress={onPressHandler}
        selectedItem={selectedItem}
      />
    );
  };

  return (
    <View style={styles.container}>
      <MiddleText
        left
        isBold
        size={1.6}
        text={'Select Your Drop Off Center'}
        style={styles.styleOfDropOfCenter}
      />
      <View style={styles.viewOfDropCenter}>
        {DropOffCenter.map(renderItem)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '90%',
    alignSelf: 'center',
  },
  styleOfDropOfCenter: {
    color: Colors.lightText,
    marginTop: responsiveHeight(5),
  },
  viewOfDropCenter: {
    marginTop: responsiveHeight(3),
    bottom: responsiveHeight(2),
  },
});

export default DropOff;
