import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
} from 'react-native-responsive-dimensions';

import {MiddleText} from '..';
import {Colors, Fonts} from '../../Themes';
import {ROUTE} from '../../Navigation/RouteNames';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {
  GarageEmptyIcon,
  FavouriteEmptyIcon,
  TransactionEmptyIcon,
  ListingEmptyIcon,
} from '../../Images/SVGIcons/SvgIcons';
export interface Props {
  type?: any;
  text: string;
  headingText?: string;
}

const MyCarEmptyList: React.FC<Props> = ({type, text, headingText}) => {
  const getIcon = () => {
    let Icon = GarageEmptyIcon;

    if (type === ROUTE.Garage) {
      Icon = GarageEmptyIcon;
    } else if (type === ROUTE.MyFavouriteVehicles) {
      Icon = FavouriteEmptyIcon;
    } else if (type === ROUTE.SOLDPURCHASE) {
      Icon = TransactionEmptyIcon;
    } else if (type === ROUTE.MyListedVehicles) {
      Icon = ListingEmptyIcon;
    }

    return (
      <Icon
        width={ICON_SIZE.x7Large}
        height={ICON_SIZE.x7Large}
        color={Colors.white}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <MiddleText
          style={[
            styles.headerText,
            // type === ROUTE.Garage
            //   ? {paddingBottom: responsiveFontSize(1)}
            //   : {
            //       fontSize: FONT_SIZE.medium,
            //       paddingVertical: responsiveFontSize(1),
            //     },
          ]}
          text={headingText}
          // size={2}
          // isBold
        />
        {/* <Text
          style={[
            styles.text,
            type === ROUTE.Garage
              ? {textAlign: 'justify'}
              : {textAlign: 'center'},
          ]}>
          {text}
        </Text> */}
        {/* GarageEmptyIcon ROUTE.MyFavouriteVehicles */}
        <View style={styles.iconWrapper}>{getIcon()}</View>
      </View>
    </View>
  );
};

MyCarEmptyList.defaultProps = {
  type: ROUTE.Garage,
};

const styles = StyleSheet.create({
  container: {
    // paddingVertical: responsiveFontSize(2),
    paddingHorizontal: '5%',
  },
  text: {
    color: Colors.white,
    alignSelf: 'center',
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveFontSize(2),
    alignItems: 'center',
  },
  headerText: {
    color: Colors.white,
    // fontFamily: Fonts.bold,

    // fontWeight: 'bold',
    textTransform: 'none',

    alignSelf: 'center',
  },
  iconWrapper: {
    justifyContent: 'center',
    alignSelf: 'center',
    paddingTop: responsiveHeight(8),
  },
  contentWrapper: {
    justifyContent: 'center',
    marginTop: responsiveHeight(5),
  },
});

export default MyCarEmptyList;
