import React from 'react';
import {FlatList, StyleSheet, View, Text} from 'react-native';
import {ButtonLikeCheckBox, MiddleText} from '../../../../Components';
import {Fonts, Colors} from '../../../../Themes';

const FeatureRow = ({title, list, onPress}) => {
  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}) => {
    return (
      item.length > 0 && (
        <Text style={styles.textStyle}>
          {item?.replace(/\r\n/gi, '').replace(/^\s+|\s+$/g, '')}{' '}
        </Text>
      )
    );
  };

  return (
    <View style={styles.container}>
      {/* <MiddleText
        style={styles.headingStyle}
        textTransform={'capitalize'}
        isBold
        left
        text={title}
      /> */}

      <FlatList
        showsVerticalScrollIndicator={false}
        data={list}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
  },
  headingStyle: {
    color: Colors.white,
    // backgroundColor: '#000',
    marginHorizontal: '9%',

    textTransform: 'uppercase',
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  textStyle: {
    color: Colors.white,
    marginHorizontal: '9%',
    marginVertical: '1%',
    fontSize: 14,
  },
});

export default FeatureRow;
