import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {BodyTypeRow, MiddleText} from '..';
import {Colors, Fonts} from '../../Themes';

const VehicleBodyTypes = ({onItemPressed, list}) => {
  const keyExtractor = (item, index) => index.toString();

  const renderBodyTypeItem = ({item}: any) => {
    return (
      <BodyTypeRow
        radioButton
        type={'withCheckBox'}
        onPress={onItemPressed}
        item={item}
      />
    );
  };

  return (
    <View style={styles.container}>
      <MiddleText
        style={styles.bodyTypeText}
        isBold
        left
        size={1.75}
        text={'Body Type'}
      />

      <FlatList
        scrollEnabled={false}
        columnWrapperStyle={styles.columnWrapperStyle}
        showsVerticalScrollIndicator={false}
        data={list}
        numColumns={2}
        keyExtractor={keyExtractor}
        renderItem={renderBodyTypeItem}
        style={styles.flatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.transparent,
  },
  bodyTypeText: {
    marginTop: responsiveHeight(3),
    textTransform: 'capitalize',
  },
  columnWrapperStyle: {flex: 1},
  flatList: {
    marginBottom: responsiveHeight(8),
  },
});

const MemodFuncComponent = React.memo(VehicleBodyTypes);
export default MemodFuncComponent;
