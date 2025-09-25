import React from 'react';
import {
  FlatList as RNFlatList,
  FlatListProps,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import {Colors} from '../../Themes';
import EmptyScreenMessage from '../EmptyScreenMessage/EmptyScreenMessage';
import RefreshControl from '../RefreshControl/RefreshControl';

export interface Props extends FlatListProps {
  style?: StyleProp<ViewStyle>;
}

const keyExtractor = (item, index) => index.toString();

const FlatList: React.FC<Props> = ({
  data,
  refreshLoader,
  onRefresh,
  renderItem,
  errorMessage,
  ...restProps
}) => {
  return (
    <RNFlatList
      {...restProps}
      nestedScrollEnabled
      refreshControl={
        <RefreshControl
          tintColor={Colors.white}
          colors={[Colors.white]}
          progressBackgroundColor={Colors.tabBarColor}
          refreshing={refreshLoader}
          onRefresh={onRefresh}
        />
      }
      // contentContainerStyle={
      //     data && data.length
      //         ? LISTPADDINGBOTTOM
      //         : contentContainer
      // }
      showsVerticalScrollIndicator={false}
      data={data}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
      ListEmptyComponent={
        refreshLoader ? null : <EmptyScreenMessage message={errorMessage} />
      }
    />
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.grey,
  },
});

export default FlatList;
