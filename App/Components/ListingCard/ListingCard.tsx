import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Button, Image, ImageBackground} from '../../Components';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {vehicleStatus} from '../../Constants/Enumerations';
import {
  Favorite,
  FillFavorite,
  Locations,
  VenddorVerified,
} from '../../Images/SVGIcons/SvgIcons';
import {ListingItem} from '../../Models/listingItem';
import {ROUTE} from '../../Navigation/RouteNames';
import {onFavoriteVehicle} from '../../Sagas/VehicleSaga';
import {Colors, Fonts} from '../../Themes';
import {getCommaSeparatedValue} from '../../Utilities';

const Card_Height = responsiveFontSize(40);

export interface Props {
  item?: ListingItem;
  onPress?(item: ListingItem): void;
  onSeeAllPhotosPress?(): void;
  From?: any;
  MuverImage?: any;
  index?: number;
  userId?: number;
  reloadList?(): void;
  style: StyleProp<ViewStyle>;
  carViewStyle: any;
  detailStyles: any;
  listingPriceStyle: any;
  profileImage: ImageSourcePropType;
}

const ListingCard: React.FC<Props> = ({
  item,
  onPress,
  onSeeAllPhotosPress,
  From,
  MuverImage,
  userId,
  reloadList,
  style,
  carViewStyle,
  detailStyles,
  listingPriceStyle,
  profileImage,
}) => {
  const dispatch = useDispatch();
  const [isFavorite, setisFavorite] = useState(item?.isFavourite);
  const [loading, setloading] = useState(false);
  const onFavoritePress = async () => {
    let payload = {
      garageVehicleId: item?.garageId,
    };
    setloading(true);
    const response = await onFavoriteVehicle(payload);

    if (response && response.result) {
      setisFavorite((p) => !p);
      reloadList && reloadList();
      dispatch(VehicleActions.onToggleFavorite());
    }
    setloading(false);
  };

  const onItemPressed = () => {
    onPress(item);
  };

  useEffect(() => {
    setisFavorite(item?.isFavourite);
  }, [item?.isFavourite]);

  const showFavorite = () => {
    return (
      <TouchableOpacity
        style={styles.showFavroite}
        disabled={item?.vehicleStatus === vehicleStatus?.locked2}
        onPress={onFavoritePress}>
        {loading ? (
          userId !== item?.addedById ? (
            <ActivityIndicator
              style={styles.showFavroite}
              size={responsiveWidth(5)}
              color={Colors.favorite}
            />
          ) : (
            <Text style={styles.favoriteButton} />
          )
        ) : item?.vehicleStatus === vehicleStatus?.locked2 ? (
          <Button
            disabled={true}
            title={'LOCKED'}
            style={styles.lockedButton}
            titleStyle={styles.lockedButtonTitle}
            color={Colors.favorite}
          />
        ) : userId !== item?.addedById ? (
          <TouchableOpacity
            disabled={
              From === 'TradePurchase' || userId === item?.addedById
                ? true
                : item?.orderFunnel
                ? true
                : false
            }
            onPress={onFavoritePress}>
            {isFavorite ? (
              <FillFavorite
                color={Colors.favorite}
                height={ICON_SIZE.l}
                width={ICON_SIZE.l}
              />
            ) : (
              <Favorite
                color={Colors.white}
                height={ICON_SIZE.l}
                width={ICON_SIZE.l}
              />
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            disabled={userId === item?.addedById}
            style={styles.favoriteButton}
          />
        )}
      </TouchableOpacity>
    );
  };

  const venddorImage = () => {
    return (
      <View style={styles.verifiedVenddor}>
        <Image
          circular
          size={responsiveFontSize(6)}
          style={styles.personImageView}
          placeHolderType={'User'}
          source={{
            uri: MuverImage
              ? MuverImage
              : item?.listedByThumbnail
              ? item?.listedByThumbnail
              : profileImage
              ? profileImage
              : '',
          }}
        />
      </View>
    );
  };

  return (
    <TouchableOpacity
      disabled={onSeeAllPhotosPress ? true : false}
      style={[styles.container, style]}
      onPress={onItemPressed}>
      <ImageBackground
        ImageBackGroundContainerStyle={[styles.carView, carViewStyle]}
        placeHolderType={'Car'}
        resizeMode={'cover'}
        source={{
          uri: item.garageThumbnail
            ? item.garageThumbnail
            : '' || item?.singleImagePath
            ? item?.singleImagePath
            : '',
        }}
      />
      {userId !== item?.addedById ? showFavorite() : null}
      {venddorImage()}

      <View style={[styles.detailsViewMain, detailStyles]}>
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
          <Text
            numberOfLines={1}
            style={[styles.mediumText, listingPriceStyle]}>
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
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginBottom: responsiveFontSize(3),
    height: Card_Height,
    width: responsiveWidth(95),
    alignSelf: 'center',
    borderRadius: responsiveFontSize(2),
  },
  lockedButton: {
    backgroundColor: Colors.favorite,
    height: responsiveHeight(3),
    opacity: 1,
    paddingHorizontal: responsiveWidth(5),
    paddingTop: 0,
  },
  trimWidth: {
    flex: 1,
    paddingRight: '2%',
    textTransform: 'uppercase',
  },
  dot: {
    color: Colors.lightText,
    backgroundColor: Colors.white,
    width: responsiveFontSize(0.4),
    height: responsiveFontSize(0.4),
    alignSelf: 'center',
    marginTop: responsiveHeight(0.1),
    marginHorizontal: responsiveWidth(1.5),
    borderRadius: responsiveFontSize(3),
  },
  lockedButtonTitle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    textAlign: 'center',
  },
  carView: {
    overflow: 'hidden',
    backgroundColor: Colors.blackLight,
    borderRadius: responsiveFontSize(2),
    height: '55%',
    width: '100%',
  },

  detailsViewMain: {
    height: '45%',
    width: '100%',
    paddingBottom: '4%',
    paddingTop: '1.5%',
    paddingHorizontal: '3%',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  vehicleNameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: responsiveFontSize(38),
  },

  row2: {},
  smallText: {
    color: Colors.InfoStyleNew,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.ms,
    textAlign: 'right',
  },
  venddeCertified: {
    color: Colors.placeholderColor,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.ls,
    marginBottom: '2%',
  },

  mediumText: {
    color: Colors.darkText,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    textTransform: 'lowercase',
  },
  price: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x3Large,
    textAlign: 'right',
  },
  smallTextWrapper: {},
  location: {
    color: Colors?.white,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE?.small,
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    flex: 1,
  },
  bigText: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
    marginRight: '5%',
  },
  loaderStyle: {
    // paddingRight: '10%',
    // height: '100%',
  },
  favoriteButton: {
    paddingRight: '10%',
    height: responsiveFontSize(3),
  },
  cashDownView: {
    flexDirection: 'column',
  },
  favoriteVehicle: {
    position: 'absolute',
    zIndex: 5,
    top: responsiveHeight(6),
    backgroundColor: 'red',
  },

  verifiedVenddor: {
    top: Card_Height / 2.15,
    // responsiveFontSize(18),
    right: responsiveFontSize(2),
    position: 'absolute',
    zIndex: 5,
  },
  VenddorVerifiedStyle: {
    marginLeft: -responsiveWidth(2.7),
    paddingTop: responsiveHeight(0.1),
  },

  personImageView: {
    backgroundColor: Colors.grey,
    borderWidth: responsiveWidth(0.2),
    borderColor: Colors?.white,
  },

  goldenTickStyle: {
    zIndex: 10,
    position: 'absolute',
    left: -responsiveWidth(2),
    top: -responsiveWidth(1),
    width: responsiveFontSize(2),
    height: responsiveFontSize(2),
  },
  showFavroite: {
    position: 'absolute',
    zIndex: 5,
    alignSelf: 'flex-end',
    padding: responsiveWidth(2.5),
    paddingRight: responsiveWidth(3.5),
  },
  milageView: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },

  locationView: {
    alignItems: 'center',
    flex: 1,
  },
});

const MemodFuncComponent = React.memo(ListingCard);
export default MemodFuncComponent;
