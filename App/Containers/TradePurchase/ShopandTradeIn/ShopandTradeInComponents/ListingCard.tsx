import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, ImageBackground} from '../../../../Components';
import {FONT_SIZE, ICON_SIZE} from '../../../../Constants';
import {
  Favorite,
  FillFavorite,
  Locations,
  VenddorVerified,
} from '../../../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../../../Navigation/RouteNames';
import {Colors, Fonts} from '../../../../Themes';
import {BORDERRADIUSNew} from '../../../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../../../Utilities';

const ListingCard = ({
  item,
  onPress,
  SelectedVehicle,
  step,
  userId,
  newDesign,
  From,
}) => {
  const onItemPressed = () => {
    onPress(item);
  };

  const [localSelectedVehicle, setlocalSelectedVehicle] = useState(null);
  useEffect(() => {
    setlocalSelectedVehicle(SelectedVehicle);
  }, [SelectedVehicle]);
  const showFavorite = () => {
    return (
      <TouchableOpacity style={styles.showFavroite} disabled={true}>
        {userId !== item?.addedById ? (
          <TouchableOpacity
            disabled={
              From === 'TradePurchase' || userId === item?.addedById
                ? true
                : item?.orderFunnel
                ? true
                : false
            }
            style={styles.heart}>
            {
              <FillFavorite
                color={Colors.favorite}
                height={ICON_SIZE.l}
                width={ICON_SIZE.l}
              />
            }
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>
    );
  };
  return newDesign ? (
    <>
      <TouchableOpacity
        disabled={true}
        style={[
          styles.container,
          localSelectedVehicle?.garageId === item?.garageId
            ? styles.selectedContainer
            : {},
        ]}
        onPress={onItemPressed}>
        <ImageBackground
          ImageBackGroundContainerStyle={styles.carViewContainer}
          style={[styles.carView]}
          placeHolderType={'Car'}
          resizeMode={'cover'}
          source={{
            uri: item.garageThumbnail
              ? item.garageThumbnail
              : '' || item?.singleImagePath
              ? item?.singleImagePath
              : '',
          }}>
          {userId !== item?.addedById ? showFavorite() : null}
        </ImageBackground>

        <View style={[styles.detailsViewMain]}>
          <Text numberOfLines={1} style={styles.venddeCertified}>
            Vendde Certified
          </Text>

          <View style={styles.row}>
            <View style={styles.vehicleNameWrapper}>
              <Text numberOfLines={1} style={styles.bigText}>
                {(item?.garageName && item?.garageName) ||
                  item?.year +
                    ' ' +
                    item?.vehicleMake?.name +
                    ' ' +
                    item?.vehicleModel?.name +
                    ''}
              </Text>
              <View style={styles?.VenddorVerifiedStyle}>
                {item?.garageVerifiedBy !== 0 ? (
                  <VenddorVerified height={ICON_SIZE.s} width={ICON_SIZE.s} />
                ) : (
                  <View />
                )}
              </View>
            </View>
          </View>

          <View style={[styles?.row, styles?.milageView]}>
            <Text numberOfLines={1} style={styles.mediumText}>
              {(item?.trimName && item?.trimName) || item?.vehicleTrim?.name}
            </Text>
            <View style={styles.dot} />
            <Text numberOfLines={1} style={[styles.mediumText]}>
              {getCommaSeparatedValue(item?.milage)} {item?.milageUnit || 'Km'}
            </Text>
          </View>

          <View style={styles.smallTextWrapper}>
            <View style={styles.row}>
              <View />

              <View style={styles?.cashDownView}>
                <Text numberOfLines={1} style={styles.smallText}>
                  $1,000 Cash down
                </Text>
                <Text numberOfLines={1} style={styles.smallText}>
                  est. $
                  {From === ROUTE?.MUVERDETAILS
                    ? getCommaSeparatedValue(Math.ceil(item?.monthlyPayment))
                    : getCommaSeparatedValue(
                        Math.ceil(item?.monthlyPayment || item?.estPayment)
                      )}
                  /month
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.row}>
            <View style={[styles?.row, styles?.locationView]}>
              <Locations
                height={ICON_SIZE.sm}
                width={ICON_SIZE.sm}
                fill={Colors.white}
              />
              <Text numberOfLines={2} style={styles?.location}>
                {item?.ownerLocation || item?.address || 'N/A'}
              </Text>
            </View>

            <Text numberOfLines={1} style={styles.price}>
              {item?.listedVehicle?.listingPrice && From === ROUTE?.MUVERDETAILS
                ? '$' +
                  getCommaSeparatedValue(
                    item?.listedVehicle?.listingPrice ||
                      item?.listedVehicle?.approvedPrice
                  )
                : '$' +
                  getCommaSeparatedValue(
                    item?.listingPrice || item?.approvedPrice
                  )}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </>
  ) : (
    <TouchableOpacity
      disabled={item?.lockedBy || item?.vehicleStatus === 4 ? true : false}
      onPress={onItemPressed}
      style={[
        styles.container,
        localSelectedVehicle?.garageId === item?.garageId
          ? styles.selectedContainer
          : {},
      ]}>
      <ImageBackground
        ImageBackGroundContainerStyle={styles.carViewContainer}
        style={styles.carView}
        placeHolderType={'Car'}
        resizeMode={'cover'}
        source={{
          uri: item?.singleImagePath
            ? item?.singleImagePath
            : item?.garageImages
            ? item?.garageImages[0]?.path
            : 'asd',
        }}
      />

      <View style={styles.detailsView}>
        <View style={styles.row}>
          <Text style={styles.bigText}>
            {item?.year + ' ' + item?.makeName + ' ' + item?.modelName}
          </Text>
        </View>

        <View style={[styles?.row, styles?.milageView]}>
          <Text numberOfLines={1} style={styles.mediumText}>
            {(item?.trimName && item?.trimName) || item?.vehicleTrim?.name}
          </Text>
          <View style={styles.dot} />
          <Text style={[styles.mediumText]}>
            {getCommaSeparatedValue(item?.milage)} {item?.milageUnit || 'Km'}
          </Text>
        </View>

        <View style={styles.row}>
          {step === 'trade-In' ? (
            <Text style={styles.receive}>
              {'Receive' +
                ' ' +
                '$' +
                getCommaSeparatedValue(
                  item?.garageValuation?.tradeInEstimatedPrice
                )}
            </Text>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(1),
    overflow: 'hidden',
    height: responsiveHeight(42),
    borderRadius: responsiveFontSize(2),
    flex: 1,
  },
  detailsViewMain: {
    // height: '45%',
    width: '100%',
    paddingBottom: '4%',
    paddingTop: '1.5%',
    paddingHorizontal: '3%',
    justifyContent: 'space-between',
  },
  cashDownView: {
    flexDirection: 'column',
  },
  heart: {
    flexDirection: 'row-reverse',
    paddingVertical: responsiveHeight(1),
    paddingLeft: responsiveHeight(1),
  },
  location: {
    color: Colors?.white,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE?.small,
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    flex: 1,
  },
  price: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x3Large,
    textAlign: 'right',
  },
  locationView: {
    alignItems: 'center',
    flex: 1,
  },
  VenddorVerifiedStyle: {
    marginLeft: -responsiveWidth(2.7),
    paddingTop: responsiveHeight(0.1),
  },
  selectedContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: responsiveFontSize(0.25),
    borderColor: Colors.tabbarIndicator,
  },
  selectedVehicle: {
    //tradeCard
    borderColor: Colors.primaryButton,
    backgroundColor: Colors.primaryButton,
  },
  statusText: {
    color: Colors.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },
  subContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: '3%',
  },
  statusWrapper: {
    // padding: 10,
    alignItems: 'center',
    width: responsiveWidth(80),
    paddingVertical: responsiveHeight(1),
    backgroundColor: Colors.greyText,
    borderRadius: responsiveFontSize(2),
  },
  right: {
    alignSelf: 'flex-end',
  },
  carViewContainer: {
    height: '63%',
    width: '100%',
  },
  carView: {
    borderRadius: responsiveFontSize(2),
    overflow: 'hidden',
  },
  detailsView: {
    flex: 1,
    paddingVertical: '6%',
    paddingHorizontal: '5%',
    paddingBottom: 0,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  smallText: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.ms,
  },
  tickWrapper: {
    padding: '2.5%',
    backgroundColor: Colors.primaryBorderColor,
    borderColor: Colors.dimWhite,
    borderWidth: 3,
    borderRadius: responsiveHeight(10),
  },
  mediumText: {
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
  },
  vehicleNameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: responsiveFontSize(38),
  },

  smallTextWrapper: {
    marginTop: '2%',
  },
  dot: {
    color: Colors.lightText,
    backgroundColor: Colors.white,
    width: responsiveFontSize(0.4),
    height: responsiveFontSize(0.4),
    alignSelf: 'center',
    marginTop: responsiveHeight(0.1),
    marginHorizontal: responsiveWidth(2),
    borderRadius: responsiveFontSize(3),
  },
  milageView: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  bigText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },

  favoriteButton: {paddingVertical: '5%'},

  personImageView: {
    top: responsiveHeight(-6),
    // right: responsiveHeight(1.5),

    alignSelf: 'flex-end',

    borderWidth: responsiveWidth(0.2),
    borderColor: Colors?.lightOrange,
    marginBottom: responsiveHeight(-5),
  },
  receive: {
    marginTop: '5%',
    color: Colors.darkText,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.large,
  },
  venddeCertified: {
    color: Colors.placeholderColor,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.ls,
    marginBottom: '2%',
  },
});

export default ListingCard;
