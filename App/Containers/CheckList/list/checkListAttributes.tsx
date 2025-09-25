import React from 'react';
import {FlatList, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import AttributeRow from '../../../Components/AttributeRow/AttributeRow';
import {Colors} from '../../../Themes';

export interface Props {
  list?: any;
  setlist?(updatedlist: any): void;
  onSelect?(item: any): void;
  onRemove?(item: any): void;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
}

const AttributeList: React.FC<Props> = ({
  list,
  setlist,
  onSelect,
  onRemove,
  style,
  disabled,
}) => {
  const onItemPressed = (value) => {
    const newArr = list.map((item, index) => {
      if (item.id === value.id) {
        item.checked = !item.checked;
      }
      return item;
    });

    !value.checked ? onRemove && onRemove(value) : onSelect && onSelect(value);
    //onSelect(value);
    //setlist([...newArr]);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item}: any) => {
    return (
      <AttributeRow
        disabled={disabled}
        item={item}
        selectedColor={Colors.primaryButtonDark}
        style={styles.button}
        textStyle={styles.buttonText}
        onPress={onItemPressed}
      />
    );
  };

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={keyExtractor}
      renderItem={renderTrainItem}
      style={[styles.flatList, style]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    padding: '5%',
    paddingHorizontal: '10%',
  },

  columnWrapperStyle: {flex: 1},
  button: {
    backgroundColor: Colors.optionsView,
  },
});

export default AttributeList;
