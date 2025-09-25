import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, LinearGradient} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {CARDBORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import SwipperButton from './SwipperButton';
import AccessoriesDetail from './AccessoriesDetail';
interface Props {
  disabled?: any;
  item?: any;
  onPressBtn?: any;
  Icon?: any;
  title?: any;
  count?: any;
  accessoriesPrice?: any;
  isDescription?: any;
}
const MyCarousel: React.FC<Props> = ({
  disabled,
  item,
  onPressBtn,
  Icon,
  count,
  accessoriesPrice,
  title,
}) => {
  const renderInnerItem = ({item}: any) => {
    let description = item?.description?.split('- ') || [];
    return (
      <View style={styles.headerTitleView}>
        <Text style={styles.topHeading}>{item?.name}</Text>
        {description?.length ? (
          <Text style={styles.textDescription}>{item?.detail || 'N/A'}</Text>
        ) : (
          <Text style={styles.text}>{'No Description Available'}</Text>
        )}
      </View>
    );
  };
  return (
    <>
      <View style={styles.innerMainView}>
        <View style={styles.container}>
          <Text style={styles.headerText}>
            {count || 0}
            {count === 1 ? ' Item' : ' Items'}
          </Text>
          <View style={styles.line} />
          <Text style={styles.headerText}>
            ${getCommaSeparatedValue(item?.scheduledPayment) || 0} Bi-weekly
          </Text>
          <View style={styles.line} />
          <Text style={[styles.headerText, {borderRightWidth: 0}]}>
            $ {accessoriesPrice || 0}
          </Text>
        </View>
        <Image
          style={styles.image}
          loaderType={'ActivityIndicator'}
          source={{
            uri: item?.imageUrl ? item?.imageUrl : '',
          }}
        />
        {renderInnerItem({item})}
        <SwipperButton
          disabled={disabled}
          Icon={Icon}
          onPressBtn={onPressBtn}
          price={item?.price}
          title={title}
          isBundleCheck={item?.isBundle}
          isBundle={item?.isBundle}
        />
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  image: {
    width: responsiveWidth(92),
    height: responsiveHeight(25),
    backgroundColor: Colors.black,
  },
  innerMainView: {
    backgroundColor: 'rgb(82,80,88)',
    ...CARDBORDERRADIUS,
    width: responsiveWidth(92),
  },
  headerText: {
    color: Colors.white,
    width: '33%',
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    textAlignVertical: 'center',
  },
  line: {
    width: 1,
    backgroundColor: Colors.lightGrey,
    height: responsiveHeight(2),
  },
  topHeading: {
    color: Colors.white,
    marginLeft: responsiveWidth(3),
    marginTop: responsiveHeight(3),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
    textTransform: 'capitalize',
  },
  textDescription: {
    fontSize: FONT_SIZE.extraSmall,
    marginHorizontal: responsiveWidth(3),
    marginBottom: responsiveHeight(3),
    marginTop: responsiveHeight(2),
    color: Colors.white,
  },
  text: {
    marginHorizontal: responsiveWidth(2),
    color: Colors.lightOrange,
    marginVertical: responsiveHeight(0.25),
    fontSize: FONT_SIZE.small,
  },
  headerTitleView: {
    width: responsiveWidth(90),
    margin: responsiveWidth(1),
    alignSelf: 'center',
    ...CARDBORDERRADIUS,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: responsiveHeight(9),
  },
});
export default MyCarousel;
