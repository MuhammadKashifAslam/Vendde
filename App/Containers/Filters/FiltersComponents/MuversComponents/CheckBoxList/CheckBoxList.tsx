import React from 'react';
import {FlatList, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import {CheckBox} from '../../../../../Components';
import {FONT_SIZE} from '../../../../../Constants';
import {Colors, Fonts} from '../../../../../Themes';
import CheckBoxRatingRow from './CheckBoxRatingRow';

export interface Props {
  list: any;
  setlist(updatedlist: any): void;
  onSelect(item: any): void;
  rating: boolean;
  isNotChecked: boolean;
  allowMultiple: boolean;
  onRemove(item: any): void;
  style: StyleProp<ViewStyle>;
  labelStyle: StyleProp<ViewStyle>;
}

const Fuel: React.FC<Props> = ({
  list,
  setlist,
  onSelect,
  rating,
  allowMultiple,
  onRemove,
  style,
  isNotChecked,
  labelStyle,
}) => {
  const onDriveTrainItemPressed = (value) => {
    const newArr = list.map((item, index) => {
      if (item?.id === value?.id) {
        if (allowMultiple) {
          item.checked = !item.checked;
        } else {
          isNotChecked
            ? (item.checked = true)
            : item.checked
            ? (item.checked = false)
            : (item.checked = true);
        }
      } else {
        allowMultiple ? null : (item.checked = false);
      }
      return item;
    });

    !value.checked ? !isNotChecked && onRemove(value) : onSelect(value);

    setlist([...newArr]);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item, index}: any) => {
    const onPress = () => {
      onDriveTrainItemPressed(item);
    };
    return rating ? (
      <CheckBoxRatingRow
        index={4}
        checked={item?.checked}
        title={item?.name}
        onPress={onPress}
      />
    ) : (
      <CheckBox
        checked={item?.checked}
        title={item?.name}
        onPress={onPress}
        labelStyle={[labelStyle]}
      />
    );
  };

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={keyExtractor}
      renderItem={renderTrainItem}
      style={[styles.container, style]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingVertical: '8%',
    paddingHorizontal: '10%',
  },
});

export default Fuel;
