import React from 'react';
import {FlatList, View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {Colors, Fonts} from '../../Themes';

export default function SourceView({title, list}: any) {
  const keyExtractor = (index: any) => index.toString();
  const renderItem = ({item}: any) => {
    const onSourcePress = () => {
      // onPress(item);
    };

    return (
      <TouchableOpacity style={styles.sourceView} onPress={onSourcePress}>
        <Text style={styles.item_color}>{item}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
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
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    marginLeft: 10,
    marginBottom: 20,
    fontSize: 14,
    color: Colors.white,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  columnWrapperStyle: {
    flex: 1,
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  sourceView: {
    margin: 1,
    height: 40,
    width: '49%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors?.skeletonHighlight,
  },
  item_color: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: 12,
  },
});
