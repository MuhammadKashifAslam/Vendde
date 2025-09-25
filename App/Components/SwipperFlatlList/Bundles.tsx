import React, {useRef} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {SvgUri} from 'react-native-svg';
import {Button} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue, keyExtractor} from '../../Utilities';
import AccessoriesDetail from './AccessoriesDetail';
import SwipperButton from './SwipperButton';

interface Props {
  disabled?: any;
  type: any;
  index?: any;
  item?: any;
  onPressBtn?: any;
  Icon?: any;
  show?: any;
  title?: any;
}

const MyCarousel: React.FC<Props> = ({
  disabled,
  item,
  onPressBtn,
  Icon,
  title,
}) => {
  const refSheet = useRef<RBSheet>(null);
  const TopRow = () => {
    return (
      <View style={styles.tabsView}>
        <Text style={styles.discount}>
          ${getCommaSeparatedValue(item?.scheduledPayment)} Bi-Weekly
        </Text>
        <View style={styles.line} />
        <View
          style={{
            width: responsiveWidth(27),
            flexDirection: item?.orginalPrice.length > 4 ? 'column' : 'row',
          }}>
          <Text style={[styles.discount, styles.cut]}>
            {' '}
            ${getCommaSeparatedValue(item?.orginalPrice)}
          </Text>
          <Text style={[styles.discount]}>
            {' '}
            ${getCommaSeparatedValue(item?.price)}
          </Text>
        </View>
      </View>
    );
  };
  const renderInnerItem = ({item}: any) => {
    return (
      <View style={styles.headerTitleView}>
        {__DEV__ ? null : (
          //TODO: remove this check
          <SvgUri
            height={responsiveFontSize(7)}
            width={responsiveFontSize(7)}
            uri={item.imageUrl}
          />
        )}
        <Text style={styles.topHeading}>{item?.name}</Text>
      </View>
    );
  };

  const onLearnMorePressed = () => {
    refSheet.current.open();
  };
  return (
    <View>
      <AccessoriesDetail
        disabled={disabled}
        Icon={Icon}
        ref={refSheet}
        item={item}
        TopRow={TopRow}
        title={title}
        onPressBtn={onPressBtn}
      />
      <Text style={styles.heading}>{item?.name}</Text>
      <TopRow />
      <FlatList
        nestedScrollEnabled={true}
        numColumns={2}
        data={item?.productsList}
        style={styles.itemsFlatList}
        keyExtractor={keyExtractor}
        renderItem={renderInnerItem}
      />
      <Button
        title={'Learn More'}
        titleStyle={styles.titleStyle}
        style={styles.button}
        onPress={onLearnMorePressed}
      />
      <SwipperButton
        disabled={disabled}
        Icon={Icon}
        onPressBtn={onPressBtn}
        price={item?.price}
        title={title}
        isBundleCheck={false}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  button: {
    backgroundColor: 'rgb(80,78,82)',
    width: responsiveWidth(88),
    alignSelf: 'center',
    height: responsiveHeight(6),
    marginVertical: responsiveHeight(1),
    ...BORDERRADIUSNew,
  },
  titleStyle: {textTransform: 'capitalize', fontSize: FONT_SIZE.large},
  tabsView: {
    flexDirection: 'row',
    height: responsiveHeight(4),
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
  },
  discount: {
    color: Colors.white,
    textAlign: 'center',
    paddingHorizontal: '4%',
    fontSize: FONT_SIZE.small,
    textAlignVertical: 'center',
    borderRightWidth: 0,
  },
  cut: {
    textDecorationLine: 'line-through',
    paddingRight: 0,
    marginLeft: responsiveWidth(2),
  },
  line: {
    width: 1,
    backgroundColor: Colors.lightGrey,
    height: responsiveHeight(2),
  },
  topHeading: {
    color: Colors.white,
    textAlign: 'center',
    marginTop: responsiveHeight(1),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(31),
  },
  headerTitleView: {
    backgroundColor: 'rgb(82,80,88)',
    width: responsiveWidth(44),
    margin: responsiveWidth(1),
    alignItems: 'center',
    justifyContent: 'center',
    height: responsiveHeight(16),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  heading: {
    color: 'white',
    alignSelf: 'center',
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    textTransform: 'capitalize',
    marginTop: responsiveHeight(3),
    height: responsiveHeight(4),
  },
  itemsFlatList: {
    width: responsiveWidth(92),
    alignSelf: 'center',
  },
});
export default MyCarousel;
