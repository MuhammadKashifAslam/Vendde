import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {Image} from '../';
import {FONT_SIZE} from '../../Constants';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import Row from '../SubmissionRow/Row';

export interface Props {
  item?: any;
  tradeWith?: any;
  isTrade?: boolean;
  price?: any;
  from?: any;
}

const VehicleList: React.FC<Props> = ({
  item,
  tradeWith = false,
  isTrade,
  price,
  from,
}) => {
  const vehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.vehicleForTrade
  );

  const myVehicleForTrade = useSelector(
    (state: IState) => state?.funnel?.myVehicleForTrade
  );

  const getGarageName = (garage) => {
    return (
      <View style={styles.nameContainer}>
        {garage?.garageName ? (
          <Text style={styles.namestyle}>{garage?.garageName}</Text>
        ) : (
          <Text numberOfLines={2} style={styles.namestyle}>
            {garage?.year +
              ' ' +
              garage?.makeName +
              ' ' +
              garage?.modelName +
              '\n' +
              garage?.trimName +
              ' ' +
              garage?.subTrimName}
          </Text>
        )}
      </View>
    );
  };

  return isTrade ? (
    <View style={[styles.tradeContainer, tradeWith && styles.tradeWithColor]}>
      {tradeWith ? (
        vehicleForTrade.loading ? null : (
          <View
            style={[
              styles.tradeCarDataView,
              tradeWith ? styles.tradeWithColor : null,
            ]}>
            <Image
              style={styles.vehicleImage}
              placeHolderType={'Car'}
              source={{
                uri: item?.garageThumbnail
                  ? item?.garageThumbnail
                  : item?.singleImagePath
                  ? item?.singleImagePath
                  : item?.garageImages
                  ? item?.garageImages[0]?.path
                  : 'asd',
              }}
            />

            <View style={styles.itemDetailContainer}>
              {getGarageName(item)}
              <View style={styles.yearContainer}>
                <Text style={styles.yeartextstyle}>
                  {price
                    ? price < 0 || isTrade
                      ? ` -$ ${price * -1}`
                      : ` $ ${price}`
                    : `$${
                        item?.listingPrice
                          ? `${getCommaSeparatedValue(item?.listingPrice)}`
                          : `${getCommaSeparatedValue(item?.approvedPrice)}`
                      }`}
                </Text>
                <Text style={styles.vehicleStatus}>Buy</Text>
              </View>
            </View>
          </View>
        )
      ) : myVehicleForTrade.loading ? null : (
        // <View style={styles.loaderContainer}>
        //   {/* <Loader loading={true} /> */}
        // </View>
        <View
          style={[
            styles.tradeCarDataView,
            tradeWith ? styles.tradeWithColor : null,
          ]}>
          <Image
            style={styles.vehicleImage}
            resizeMode={'stretch'}
            source={{
              uri: item?.garageThumbnail
                ? item?.garageThumbnail
                : item?.singleImagePath
                ? item?.singleImagePath
                : item?.garageImages
                ? item?.garageImages[0]?.path
                : 'asd',
            }}
          />

          <View style={styles.itemDetailContainer}>
            {getGarageName(item)}
            <View style={styles.yearContainer}>
              <Text style={styles.yeartextstyle}>
                {from === ROUTE.REVIEWCHANGES
                  ? //TODO:
                    '$' + price
                  : `$${getCommaSeparatedValue(
                      item?.garageValuation?.tradeInEstimatedPrice
                    )}`}
              </Text>
              <Text style={styles.vehicleStatus}>Trade</Text>
            </View>
          </View>
        </View>
      )}
    </View>
  ) : (
    <View style={[styles.tradeContainer, tradeWith && styles.tradeWithColor]}>
      {tradeWith ? (
        vehicleForTrade.loading ? null : (
          // <View style={styles.loaderContainer}>
          //   {/* <Loader loading={true} /> */}
          // </View>
          <View
            style={[
              styles.tradeCarDataView,
              tradeWith ? styles.tradeWithColor : null,
            ]}>
            <Image
              style={styles.vehicleImage}
              resizeMode={'stretch'}
              placeHolderType={'Car'}
              source={{
                uri: item?.garageThumbnail
                  ? item?.garageThumbnail
                  : item?.singleImagePath
                  ? item?.singleImagePath
                  : item?.garageImages
                  ? item?.garageImages[0]?.path
                  : 'asd',
              }}
            />

            <View style={styles.itemDetailContainer}>
              {getGarageName(item)}
              <View style={styles.yearContainer}>
                <Text style={styles.yeartextstyle}>
                  {price
                    ? price < 0
                      ? ` -$${price * -1}`
                      : ` $${price}`
                    : `$${
                        item?.listingPrice
                          ? item?.listingPrice
                          : item?.approvedPrice
                      }`}
                </Text>
                <Text style={styles.vehicleStatus}>
                  {tradeWith ? 'Trade' : 'Buy'}
                </Text>
              </View>
            </View>
          </View>
        )
      ) : myVehicleForTrade.loading ? null : (
        // <View style={styles.loaderContainer}>
        //   {/* <Loader loading={true} /> */}
        // </View>
        <View
          style={[
            styles.tradeCarDataView,
            tradeWith ? styles.tradeWithColor : null,
          ]}>
          <Image
            style={styles.vehicleImage}
            resizeMode={'stretch'}
            source={{
              uri: item?.garageThumbnail
                ? item?.garageThumbnail
                : item?.singleImagePath
                ? item?.singleImagePath
                : item?.garageImages
                ? item?.garageImages[0]?.path
                : 'asd',
            }}
          />

          <View style={styles.itemDetailContainer}>
            {getGarageName(item)}
            <View style={styles.yearContainer}>
              <Text style={styles.yeartextstyle}>
                {price
                  ? price < 0 || isTrade
                    ? ` -$${price * -1}`
                    : ` $${price}`
                  : `$${item?.garageValuation?.tradeInEstimatedPrice}`}
              </Text>
              {/* <Text style={styles.vehicleStatusStyle}>{from === ROUTE.CONSIGNFUNNEL ? 'Add to market'
                : 'Sell'}</Text> */}
            </View>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  containerForCarDetail: {
    ...Row,
    flex: 1,
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },
  itemDetailContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginHorizontal: responsiveWidth(2),
    flex: 1,
  },
  nameContainer: {
    flex: 2,
  },
  yearContainer: {
    flex: 1,
    alignItems: 'flex-end',
    paddingRight: responsiveWidth(3),
  },
  loaderContainer: {paddingTop: '8%'},
  tradeContainer: {
    height: responsiveFontSize(7.5),
    overflow: 'hidden',
    width: '98%',
    alignSelf: 'center',
    marginBottom: '1%',
    ...BORDERRADIUSNew,
  },
  vehicleImage: {
    height: '100%',
    width: responsiveFontSize(12),
  },

  yeartextstyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  vehicleStatus: {
    color: Colors.darkText,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
  },
  vehicleStatusStyle: {
    color: Colors.lightText,
    fontSize: FONT_SIZE.medium,
    // textTransform: 'uppercase',
    fontFamily: Fonts.bold,
  },
  namestyle: {
    color: Colors.darkText,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
  },
  CarDataView: {
    flexDirection: 'row',
    backgroundColor: Colors?.tabBarColor,
  },
  tradeCarDataView: {
    flexDirection: 'row',
    backgroundColor: 'rgba(266, 266, 266, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tradeWithColor: {backgroundColor: 'rgba(266, 266, 266, 0.05)'},
});

export default VehicleList;
