import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  ActivityIndicator,
} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {Image} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {VehicleActions} from '../../../Constants/ActionNames';
import {Favorite, FillFavorite} from '../../../Images/SVGIcons/SvgIcons';
import {onFavoriteVehicle} from '../../../Sagas/VehicleSaga';
import {Colors, Fonts} from '../../../Themes';
import {getCommaSeparatedValue} from '../../../Utilities';

export interface Props {
  item: any;
  onPress(item): void;
  onSeeAllPhotosPress(): void;
  reloadList?;
  userId?: any;
}

const ListingCard: React.FC<Props> = ({
  item,
  onPress,
  onSeeAllPhotosPress,
  reloadList,
  userId,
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
      item.isFavourite = !item?.isFavourite;
      setisFavorite((p) => !p);

      reloadList && reloadList();
      dispatch(VehicleActions.onToggleFavorite());
    }

    setloading(false);
  };

  const onPressToGo = (item) => {
    onPress(item);
  };

  useEffect(() => {
    setisFavorite(item?.isFavourite);
  }, [item?.isFavourite]);

  return (
    <TouchableOpacity
      disabled={onSeeAllPhotosPress ? true : false}
      style={styles.container}
      onPress={() => onPressToGo(item)}>
      <Image
        style={styles.carView}
        resizeMode={'cover'}
        imageStyle={styles.carViewImage}
        placeHolderType={'Car'}
        source={{
          uri: item?.singleImagePath
            ? item?.singleImagePath
            : item?.garageImages
            ? item?.garageImages[0]?.path
            : 'asd',
        }}
      />

      <View style={styles.detailsView}>
        <View style={styles.leftView}>
          <Text style={styles.bigText}>
            {item?.year +
              ' ' +
              item?.vehicleMake?.name +
              ' ' +
              item?.vehicleModel?.name}
          </Text>
        </View>

        <View style={styles.rightView}>
          <Text style={[styles.bigText, styles.lightText]}>
            $ {getCommaSeparatedValue(item?.listedVehicle?.listingPrice)}
          </Text>
          {userId !== item?.addedById && (
            <TouchableOpacity
              onPress={onFavoritePress}
              style={styles.favoriteButton}>
              {loading ? (
                <ActivityIndicator
                  style={styles.loaderStyle}
                  size={responsiveFontSize(3)}
                  color={Colors.favorite}
                />
              ) : isFavorite ? (
                <FillFavorite
                  color={Colors?.favorite}
                  height={FONT_SIZE.x4Large}
                  width={FONT_SIZE.x4Large}
                />
              ) : (
                <Favorite
                  color={Colors.lightText}
                  height={FONT_SIZE.x4Large}
                  width={FONT_SIZE.x4Large}
                />
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryBorderColor,
    marginTop: responsiveHeight(1),
    width: responsiveWidth(70),
    marginRight: responsiveWidth(2),
  },

  carView: {
    height: responsiveHeight(20),
    width: '100%',

    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    alignSelf: 'center',
  },
  loaderStyle: {
    paddingRight: '10%',
    // height: '100%',
  },
  detailsView: {
    flexDirection: 'row',
    paddingHorizontal: '5%',
    paddingVertical: '2%',
    backgroundColor: Colors?.primaryBorderColor,
  },
  lightText: {
    color: Colors.lightText,
  },
  leftView: {flex: 1},
  bigText: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
  },
  rightView: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  favoriteButton: {paddingVertical: '5%', paddingRight: '5%'},
});

export default ListingCard;
