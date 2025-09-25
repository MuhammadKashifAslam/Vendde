import React from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {FlatList, StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {ButtonLikeCheckBox, MiddleText} from '..';
import {Colors} from '../../Themes';

export interface Props {
  onItemPressed(item: any): void;
  title: string;
  list: Array<any>;
  style: StyleProp<ViewStyle>;
}

const AddVehicleRadioButtonList: React.FC<Props> = ({
  onItemPressed,
  title,
  list,
  style,
}) => {
  const keyExtractor = (index: any) => index.toString();

  const renderItem = ({item}: any) => {
    return (
      <ButtonLikeCheckBox
        style={styles.buttonLikeCheckBox}
        radioButton
        item={item}
        selectedColor={Colors.primaryButton}
        onPress={onItemPressed}
      />
    );
  };

  return (
    <View style={[styles.container, style]}>
      {title ? <MiddleText isBold size={1.7} text={title} /> : null}

      <FlatList
        columnWrapperStyle={styles.columnWrapperStyle}
        showsVerticalScrollIndicator={false}
        data={list}
        numColumns={2}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  columnWrapperStyle: {flex: 1},
  buttonLikeCheckBox: {
    borderRadius: 0,
    backgroundColor: Colors.primaryLight,
    paddingVertical: '5.5%',
  },
});

const MemodFuncComponent = React.memo(AddVehicleRadioButtonList);
export default MemodFuncComponent;
