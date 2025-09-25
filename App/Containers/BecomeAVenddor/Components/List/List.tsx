import React from 'react';
import {FlatList, StyleSheet} from 'react-native';
import {ListRow} from '..';
import {keyExtractor} from '../../../../Utilities';

export interface Props {
  list: any;
}

const BecomeVenddorList: React.FC<Props> = ({list}) => {
  const renderItem = ({item}: any) => {
    return <ListRow item={item} />;
  };
  return (
    <FlatList
      contentContainerStyle={styles.flatList}
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
};

BecomeVenddorList.defaultProps = {};

const styles = StyleSheet.create({
  flatList: {
    paddingHorizontal: '3%',
  },
});

export default BecomeVenddorList;
