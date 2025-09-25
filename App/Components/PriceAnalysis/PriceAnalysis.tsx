import React from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText, Separator} from '..';
import {Price_Analysis_ToolTip} from '../../Constants/MetaData';
import {Colors} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {keyExtractor} from '../../Utilities';
import PriceAnalysisItem from './PriceAnalysisItem';

interface Props {}

const PriceAnalysis: React.FC<Props> = () => {
  const renderItem = ({item}: any) => {
    return <PriceAnalysisItem item={item} />;
  };
  return (
    <View style={styles.container}>
      <MiddleText
        style={styles.heading}
        size={2.4}
        isBold
        text={Price_Analysis_ToolTip?.heading}
      />

      <Separator style={styles.separator} />

      <FlatList
        numColumns={2}
        style={styles.flatList}
        data={Price_Analysis_ToolTip?.list}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
    alignItems: 'center',
    ...BORDERRADIUSNew,
    width: '100%',
  },
  heading: {
    marginVertical: responsiveHeight(1.3),
  },
  separator: {
    width: '100%',
    backgroundColor: Colors.placeholderColor,
    height: responsiveHeight(0.2),
    marginTop: 0,
  },
  flatList: {
    margin: '1%',
  },
});

export default PriceAnalysis;
