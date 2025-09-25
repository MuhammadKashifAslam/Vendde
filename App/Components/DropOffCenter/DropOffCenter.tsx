import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText, Separator} from '..';
import {FONT_SIZE} from '../../Constants';
import {Fonts, Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

import {Image} from '../';
export interface Props {
  item: any;
  onPress(): void;
  selectedItem: any;
  type: any;
}

const DropOffCenter: React.FC<Props> = ({
  item,
  onPress,
  selectedItem,
  type,
}) => {
  return type === 'PaymentMethod' ? (
    <View>
      <View style={styles.description}>
        <MiddleText isBold left text={item?.Title} style={styles.titleMiddle} />

        <Text style={styles.price}>
          {item?.id === 2
            ? `$ ${item?.Calculatedprice}.21/bi-w`
            : item?.id === 3
            ? item?.price + '+'
            : item?.price}
        </Text>
      </View>
      {item?.id === 2 ? (
        <View style={styles?.shortTimeView}>
          <Text style={styles.descriptionStyle}>{item?.description}</Text>
          <Text style={styles.shortTerm}>
            {item?.id === 2 ? item?.price + ' ' + '@ 0.9%' : item?.price}
          </Text>
        </View>
      ) : null}
    </View>
  ) : (
    <View>
      <TouchableOpacity
        style={
          selectedItem === item?.id
            ? styles.backgroundcolorchange
            : styles.container
        }
        onPress={onPress}>
        <View style={styles.contentView}>
          <Image circular source={item?.image} size={responsiveFontSize(12)} />
          <View style={styles.ViewOfDropOfCentr}>
            <Text style={styles.title}>{item?.title}</Text>
            <Text style={styles.name}>{item?.name}</Text>
            <Text style={styles.details}>{item?.details}</Text>
            <Text style={styles.details}>{item?.number}</Text>
          </View>
        </View>
        <View style={styles.ViewOfDistance}>
          <Text style={styles.distance}>{item?.distance}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: '3%',
    backgroundColor: Colors.primaryBorderColor,
    paddingVertical: responsiveHeight(2.5),
    borderColor: Colors.greyText,
    ...BORDERRADIUS,
    flex: 1,
    height: responsiveHeight(28),
  },
  description: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(3),
  },
  seperatorStyle: {
    width: '5%',
    height: responsiveHeight(0.5),
    borderRadius: responsiveFontSize(2),
    backgroundColor: Colors.white,
    marginLeft: responsiveWidth(5.5),
    bottom: responsiveHeight(2),
  },
  ViewOfDistance: {
    alignSelf: 'flex-end',
    paddingRight: 20,
  },
  ViewOfDropOfCentr: {
    paddingHorizontal: responsiveWidth(6),
    flex: 1,
  },
  price: {
    fontSize: FONT_SIZE.medium,
    color: Colors.white,
    fontFamily: Fonts?.bold,
    // marginLeft: responsiveWidth(5),
  },
  shortTerm: {
    fontSize: FONT_SIZE?.medium,
    color: Colors.white,
    fontFamily: Fonts?.light,
  },
  descriptionStyleNegative: {
    fontSize: responsiveFontSize(1.2),
    color: Colors.white,
    bottom: responsiveHeight(0.5),
    marginRight: responsiveWidth(2),
  },
  backgroundcolorchange: {
    flex: 1,
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    marginTop: '3%',
    paddingVertical: responsiveHeight(2.5),
    height: responsiveHeight(28),
  },
  descriptionStyle: {
    fontSize: FONT_SIZE?.medium,
    color: Colors.white,
    fontFamily: Fonts?.light,
  },
  titleMiddle: {
    textTransform: 'capitalize',
    width: '60%',
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
    marginVertical: '0%',
  },
  contentView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    flex: 1,
  },
  name: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(2),
    flex: 1,
  },
  title: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2.5),
    paddingBottom: 10,
    flex: 1,
    flexWrap: 'wrap',
  },
  distance: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.7),
    flex: 1,
    alignSelf: 'flex-end',
  },
  details: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    flex: 1,
    fontSize: responsiveFontSize(1.7),
  },
  shortTimeView: {
    alignItems: 'flex-end',
  },
});

export default DropOffCenter;
