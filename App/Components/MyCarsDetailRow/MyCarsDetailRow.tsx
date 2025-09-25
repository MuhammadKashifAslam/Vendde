import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image} from '../';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {FillFavorite} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  onPress(): void;
  unSave(item): void;
  item: any;
  usedIn: any;
}

const MyCarsDetailRow: React.FC<Props> = ({onPress, item, usedIn, unSave}) => {
  const unFavorite = () => {
    unSave(item);
  };
  //usedIn === ROUTE.SOLDPURCHASE ? null :
  return usedIn === ROUTE.FAVOURITEVEHICLES ? (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.vehicleDetailWrapper}>
        <View style={styles.imageWrapper}>
          <Image
            placeHolderType={'Car'}
            style={styles.image}
            // resizeMethod={'scale'}
            resizeMode={'cover'}
            source={{
              uri: item?.singleImagePath
                ? item?.singleImagePath
                : item?.garageImages
                ? item?.garageImages[0]?.path
                : 'asd',
            }}
          />
        </View>
        <View style={styles.dataView}>
          <View style={styles.detailsWrapper}>
            <View style={styles.vehicleNameWrapper}>
              <Text numberOfLines={2} style={styles.vehicleName}>
                {item?.year + ' ' + item?.makeName + ' ' + item?.modelName}
              </Text>
            </View>

            {item?.approvedPrice ? (
              <View style={styles.priceWrapper}>
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {'$' + getCommaSeparatedValue(item?.approvedPrice)}
                </Text>
              </View>
            ) : null}
          </View>
          <View style={styles.milageWrapper}>
            <View>
              <Text numberOfLines={1} style={styles.vehicleMileage}>
                {getCommaSeparatedValue(item?.milage) + ' ' + item?.milageUnit}
              </Text>
            </View>

            <View style={styles.text_wrapper}>
              <TouchableOpacity
                disabled={item?.orderFunnel ? true : false}
                onPress={unFavorite}>
                <FillFavorite
                  color={Colors.favorite}
                  height={ICON_SIZE.l}
                  width={ICON_SIZE.l}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.vehicleDetailWrapper}>
        <View style={styles.imageWrapper}>
          <Image
            placeHolderType={'Car'}
            style={styles.image}
            source={{
              uri: item?.singleImagePath ? item?.singleImagePath : '',
            }}
          />
        </View>
        <View style={styles.dataView}>
          <View style={styles.detailsWrapper}>
            <View style={styles.vehicleNameWrapper}>
              <Text numberOfLines={2} style={styles.vehicleName}>
                {item?.year + ' ' + item?.makeName + ' ' + item?.modelName}
              </Text>
            </View>

            {item?.approvedPrice ? (
              <View style={styles.priceWrapper}>
                <Text numberOfLines={1} style={styles.vehicleType}>
                  {'$' + getCommaSeparatedValue(item?.approvedPrice)}
                </Text>
              </View>
            ) : null}
          </View>
          <View style={styles.milageContainer}>
            <View>
              <Text numberOfLines={1} style={styles.vehicleMileage}>
                {getCommaSeparatedValue(item?.milage) + ' ' + item?.milageUnit}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 0.5,
    borderRightWidth: 0,
    borderColor: Colors.darkBlack,
    overflow: 'hidden',
    backgroundColor: Colors.transparent,
    height: responsiveHeight(11.5),
  },

  vehicleDetailWrapper: {flexDirection: 'row', width: '100%', height: '100%'},

  image: {
    width: '100%',
  },
  dataView: {
    flex: 1,
    justifyContent: 'space-between',
    height: '100%',
    padding: responsiveWidth(3),
  },
  imageWrapper: {
    // flex: 1,
    width: responsiveWidth(33),
    // height: responsiveHeight(15),
    ...BORDERRADIUSNew,
    overflow: 'hidden',
  },
  detailsWrapper: {
    height: responsiveWidth(10),
    borderColor: Colors.greyText,
    // height: '50%',
    justifyContent: 'center',
    width: '100%',
    flexDirection: 'row',
  },
  priceWrapper: {
    alignItems: 'flex-end',
    flex: 0.5,
  },
  milageContainer: {
    flexDirection: 'row',
    height: '50%',
    justifyContent: 'space-between',
    // paddingBottom: responsiveWidth(3),
  },
  vehicleNameWrapper: {flex: 1,},
  vehicleType: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
  vehicleMileage: {
    color: Colors.white,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
  },
  vehicleName: {
    flex: 1,
    color: Colors.white,
    fontFamily: Fonts.bold,
    height: '90%',
    fontSize: FONT_SIZE.small,
    // lineHeight: responsiveHeight(2.5),
    fontWeight: 'bold',
  },
  milageWrapper: {
    flexDirection: 'row',
    height: '60%',
    justifyContent: 'space-between',
    // paddingRight: responsiveWidth(2.5),
    // paddingLeft: responsiveWidth(3),
    // paddingBottom: responsiveWidth(3),
    alignItems: 'center',
  },

  text_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '50%',
  },
});

export default MyCarsDetailRow;
