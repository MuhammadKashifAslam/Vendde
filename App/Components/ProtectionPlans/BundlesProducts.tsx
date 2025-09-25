import React from 'react';
import {StyleSheet, View, FlatList, Text} from 'react-native';
import {
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {PinkTick} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
export interface Props {
  list: any;
}

const BundlesProducts: React.FC<Props> = ({list}) => {
  const keyExtractor = (index: any) => index.toString();
  const renderItem = ({item}: any) => {
    return (
      <View style={styles.item}>
        <PinkTick
          height={responsiveFontSize(1.5)}
          width={responsiveFontSize(1.5)}
          fill={Colors.white}
        />

        <Text style={styles.productName}>{item.name}</Text>
      </View>
    );
  };

  return (
    <FlatList
      style={styles.flatList}
      showsVerticalScrollIndicator={false}
      data={list}
      keyExtractor={keyExtractor}
      renderItem={renderItem}
    />
  );
};

// styles
const styles = StyleSheet.create({
  flatList: {
    alignSelf: 'center',
    width: '100%',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(0.5),
  },
  productName: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    marginLeft: '3%',
  },
});

export default BundlesProducts;
