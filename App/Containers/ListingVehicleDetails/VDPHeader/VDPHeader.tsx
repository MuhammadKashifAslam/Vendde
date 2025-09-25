import React, {useEffect} from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
  Animated,
} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, IOS} from '../../../Constants';
import useSafeAreaStyle from '../../../CustomHooks/safeAreaStyle';
import {
  ArrowBack,
  EditCustom,
  Favorite,
  FillFavorite,
} from '../../../Images/SVGIcons/SvgIcons';
import {IvehicleData} from '../../../Models/IvehicleData';
import {UserData} from '../../../Models/UserData';
import {Colors} from '../../../Themes';
import {ROW} from '../../../Themes/Helpers';

interface Props {
  user?: UserData;
  vehicle?: IvehicleData;
  navigation?: any;
  loading?: boolean;
  From?: string;
  isFavorite?: boolean;
  onFavoritePress?(): void;
  viewFullImage?(): void;
  backgroundColor?: any;
  scrollAnimation?: any;
}

const VDPHeader: React.FC<Props> = ({
  user,
  navigation,
  loading,
  From,
  isFavorite,
  vehicle,
  viewFullImage,
  onFavoritePress,
  backgroundColor,
  scrollAnimation,
}) => {
  const safeAreaStyle = useSafeAreaStyle();

  const AnimateHeaderBackgroundColor = scrollAnimation.interpolate({
    inputRange: [0, 50],
    outputRange: [Colors?.transparent, Colors?.settingHeader],
    extrapolate: 'clamp',
    useNativeDriver: true,
  });

  return (
    <Animated.View
      style={[
        safeAreaStyle,
        styles.container,
        {backgroundColor: AnimateHeaderBackgroundColor},
      ]}>
      <TouchableOpacity style={styles?.roundBg} onPress={navigation.goBack}>
        <ArrowBack
          onPress={navigation.goBack}
          height={responsiveFontSize(3)}
          width={responsiveFontSize(3)}
          fill={Colors.black}
        />
      </TouchableOpacity>

      <View style={styles.rightView}>
        <TouchableOpacity onPress={viewFullImage} style={styles?.roundBg}>
          <EditCustom
            color={'black'}
            height={responsiveHeight(2)}
            width={responsiveHeight(2)}
          />
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator
            style={styles.indicator}
            size={responsiveFontSize(3)}
            color={Colors.favorite}
          />
        ) : vehicle?.vehicleStatus === 2 ? null : user?.userId !==
          vehicle?.addedById ? (
          <TouchableOpacity
            disabled={
              From === 'TradePurchase'
                ? true
                : vehicle?.orderFunnel
                ? true
                : false
            }
            // style={styles.optionsRowButton}
            style={[styles.roundBg, {marginLeft: responsiveWidth(2)}]}
            onPress={onFavoritePress}>
            {isFavorite ? (
              <FillFavorite
                color={Colors.favorite}
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
              />
            ) : (
              <Favorite
                color={Colors.black}
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
              />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    </Animated.View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    ...ROW,
    position: 'absolute',
    backgroundColor: Colors?.transparent,
    zIndex: 100,
    width: '100%',
    paddingBottom: responsiveHeight(1.5),
    ...(!IOS ? {paddingTop: responsiveHeight(5)} : null),
  },
  indicator: {
    marginLeft: responsiveWidth(3.5),
    paddingRight: responsiveWidth(1),
  },
  roundBg: {
    width: responsiveHeight(4),
    height: responsiveHeight(4),
    borderRadius: responsiveHeight(4),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
  },
  rightView: {
    flexDirection: 'row',
  },
});

export default VDPHeader;
