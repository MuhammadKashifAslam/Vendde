import React, {useCallback} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {ButtonLikeCheckBox} from '../../../../Components';
import {FONT_SIZE} from '../../../../Constants';
import {Colors, Fonts} from '../../../../Themes';
import {BORDERRADIUSNew, styleGlobels} from '../../../../Themes/Helpers';

export interface Props {
  list: any;
  setlist(updatedlist: any): void;
  onSelect(item: any): void;
  onRemove(item: any): void;
}

const Fuel: React.FC<Props> = ({list, setlist, onSelect, onRemove}) => {
  const onDriveTrainItemPressed = (value) => {
    const newArr = list.map((item, index) => {
      if (item?.id === value?.id) {
        item.checked = !item.checked;
      }
      return item;
    });

    !value.checked ? onRemove(value) : onSelect(value);

    //onSelect(value);

    setlist([...newArr]);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item}: any) => {
    item.name = item?.name?.replace(/\r\n/gi, '');
    return (
      <ButtonLikeCheckBox
        changecontainer
        radioButton
        item={item}
        selectedColor={Colors.primaryButton}
        style={styles.button}
        textStyle={styles.buttonText}
        onPress={onDriveTrainItemPressed}
      />
    );
  };

  return (
    <View style={styleGlobels?.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderTrainItem}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  // container: {
  //   flex: 1,
  //   backgroundColor: Colors.primary,
  //   padding: '5%',
  //   paddingHorizontal: '10%',
  // },

  columnWrapperStyle: {flex: 1},
  button: {
    width: '91%',
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: responsiveHeight(2),
    paddingHorizontal: '4%',
    marginTop: responsiveHeight(0.6),
    ...BORDERRADIUSNew,
  },
  buttonText: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    textTransform: 'capitalize',
  },
});

export default Fuel;
