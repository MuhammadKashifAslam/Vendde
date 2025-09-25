import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
// eslint-disable-next-line
import {DamageItem} from '../../Models/Vehicle';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {keyExtractor} from '../../Utilities';
import DamageListRow from '../DamageListRow/DamageListRow';
import EmptyScreenMessage from '../EmptyListMessage/EmptyListMessage';

export interface Props {
  onDamageItemPressed(item: any): void;
  list: Array<DamageItem>;
  hideEmptyListMessage: boolean;
  onRemoveItem(item: any): void;
  disable: boolean;
}

const DamageList: React.FC<Props> = ({
  onDamageItemPressed,
  list,
  hideEmptyListMessage,
  onRemoveItem,
  disable,
}) => {
  const renderItem = ({item}: any) => {
    return (
      <DamageListRow
        {...(!disable && item.editable ? {onRemoveItem: onRemoveItem} : null)}
        onPress={onDamageItemPressed}
        item={item}
      />
    );
  };
  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      initialNumToRender={list?.length}
      contentContainerStyle={
        list?.length
          ? !onRemoveItem && !disable && LISTPADDINGBOTTOM
          : styles.contentContainer
      }
      data={list}
      ListEmptyComponent={
        !hideEmptyListMessage && (
          <EmptyScreenMessage
            message={{
              heading: 'No Damage Points',
              details: 'You currently have no orders in progress',
            }}
          />
        )
      }
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'grey',
  },
  contentContainer: {
    paddingHorizontal: '5%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DamageList;
