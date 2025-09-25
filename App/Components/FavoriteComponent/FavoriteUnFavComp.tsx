import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Favorite, FillFavorite} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
export interface Props {
  data: any;
  user: any;
  From: any;
  loading: any;
  onFavoritePress(): void;
  isFavorite: any;
}

const FavroiteUnFavComp: React.FC<Props> = ({
  data,
  user,
  From,
  loading,
  onFavoritePress,
  isFavorite,
}) => {
  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator
          style={styles.optionsRowButton}
          size={responsiveFontSize(3)}
          color={Colors.favorite}
        />
      ) : data?.vehicleStatus === 2 ? null : user?.userId !==
        data?.addedById ? (
        <TouchableOpacity
          disabled={
            From === 'TradePurchase' ? true : data?.orderFunnel ? true : false
          }
          style={styles.optionsRowButton}
          onPress={onFavoritePress}>
          {isFavorite ? (
            <FillFavorite
              color={Colors.favorite}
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
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  optionsRowButton: {padding: '2%'},
});

export default FavroiteUnFavComp;
