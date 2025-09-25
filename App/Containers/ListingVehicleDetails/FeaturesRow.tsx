import React from 'react';
import {FlatList, StyleSheet, Text} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {Colors} from '../../Themes';

const FeatureRow = ({title, list, onPress}) => {
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}) => {
    return (
      <Text style={styles.textStyle}>
        {item !== 'null' ? '•  ' + item?.replace(/^\s+|\s+$/g, '') : ''}
      </Text>
    );
  };

  return (
    <FlatList
      style={styles.container}
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(2),
  },
  textStyle: {
    color: Colors.white,
    marginHorizontal: '9%',
    alignSelf: 'center',
    marginVertical: '2%',
    fontSize: 14,
  },
});

export default FeatureRow;
