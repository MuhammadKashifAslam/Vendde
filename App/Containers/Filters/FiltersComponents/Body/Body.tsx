import React, {useCallback} from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {BodyTypeRow} from '../../../../Components';
import {Colors} from '../../../../Themes';
import {BORDERRADIUSNew} from '../../../../Themes/Helpers';

export interface Props {
  bodyType: any;
  setbodyType(updatedlist: any): void;
  onSelect(item: any): void;
  onRemove(item: any): void;
}

const Body: React.FC<Props> = ({bodyType, setbodyType, onSelect, onRemove}) => {
  const onDriveTrainItemPressed = useCallback(
    (value) => {
      const newArr = bodyType.map((item, index) => {
        if (item?.id === value?.id) {
          item.checked = !item?.checked;
        }
        return item;
      });
      !value.checked ? onRemove(value) : onSelect(value);
      setbodyType([...newArr]);
    },
    [bodyType]
  );

  const keyExtractor = (item, index) => index.toString();
  const renderTrainItem = ({item}: any) => {
    return (
      <BodyTypeRow
        radioButton
        item={item}
        type={'withCheckBox'}
        onPress={onDriveTrainItemPressed}
      />
    );
  };

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      data={bodyType}
      numColumns={2}
      keyExtractor={keyExtractor}
      renderItem={renderTrainItem}
      style={styles.container}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.garageRow,
    width: '96%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    paddingVertical: '5%',
    marginBottom: responsiveFontSize(0.2),
  },
});
const MemodFuncComponent = React.memo(Body);
export default MemodFuncComponent;
