import React from 'react';
import {FlatList, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {ButtonLikeCheckBox} from '../../../Components';
import {Colors} from '../../../Themes';

export interface Props {
  Rating: any;
  setRating(updatedlist: any): void;
  onSelect(item: any): void;
  style?: StyleProp<ViewStyle>;
}

const Rating: React.FC<Props> = ({Rating, setRating, onSelect, style}) => {
  const onDriveTrainItemPressed = (value) => {
    const newArr = Rating.map((item, index) => {
      if (item.id === value.id) {
        item.checked ? null : (item.checked = true);
      } else {
        item.checked = false;
      }
      return item;
    });

    // onSelect(value);
    setRating([...newArr]);
  };

  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item}: any) => {
    return (
      <ButtonLikeCheckBox
        radioButton
        item={item}
        selectedColor={Colors?.primaryButtonDark}
        style={styles.button}
        onPress={onDriveTrainItemPressed}
      />
    );
  };

  return (
    <View style={[styles.container, style]}>
      <FlatList
        columnWrapperStyle={styles.columnWrapperStyle}
        showsVerticalScrollIndicator={false}
        data={Rating}
        numColumns={2}
        keyExtractor={keyExtractor}
        renderItem={renderTrainItem}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  columnWrapperStyle: {flex: 1},
  button: {
    borderRadius: 0,
    margin: 1,
    backgroundColor: Colors?.optionsView,
  },
});

export default Rating;
