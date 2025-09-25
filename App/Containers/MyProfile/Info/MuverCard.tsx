import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  Image,
  ImageBackground,
  LinearGradient,
  Rating,
} from '../../../Components';
import {FONT_SIZE, ICON_SIZE, newDateFormat} from '../../../Constants';
import {Live, Locations} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
} from '../../../Themes/Helpers';

export interface Props {
  item?: any;
  onPress?(value: any): void;
  ratingType?: 'Rate' | 'Text';
  from?: any;
  count?: any;
  index?: any;
}

const MuverCard: React.FC<Props> = ({
  item,
  ratingType,
  onPress,
  from,
  count,
  index,
}) => {
  // const year = moment(item?.createdDate).year();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const onPressed = () => {
    onPress(item);
  };
  useEffect(() => {
    if (from !== 'profile') {
      let lastIndex = item?.venddorName?.lastIndexOf(' ');
      setFirstName(item?.venddorName?.substring(0, lastIndex));
      setLastName(item?.venddorName?.split(' ').splice(-1));
    }
  }, [item]);
  return (
    // <AnimatedComponent>
    <View style={styles?.mainView}>
      {from === 'Muver' ? (
        <TouchableOpacity style={styles?.venddorCard} onPress={onPressed}>
          <ImageBackground
            loaderType={'ActivityIndicator'}
            ImageBackGroundContainerStyle={styles?.carView}
            placeHolderType={'User'}
            resizeMode={item?.venddorThumbnail === '' ? 'stretch' : 'cover'}
            style={styles.documentViewImage}
            source={{
              uri:
                item?.venddorThumbnail === ''
                  ? ''
                  : item?.imageUrl
                  ? item?.imageUrl
                  : item?.venddorThumbnail,
            }}>
            <View style={styles?.upLoadButton}>
              <View style={styles?.row}>
                <Text numberOfLines={1} style={styles.titleName}>
                  {from !== 'profile'
                    ? firstName + ' ' + lastName
                    : item?.firstName + ' ' + item?.lastName}
                </Text>
                <View style={styles?.row}>
                  {item?.address?.city ||
                  (item?.address !== null && from !== 'profile') ? (
                    <Text numberOfLines={1} style={styles.location}>
                      {item?.address?.city
                        ? item?.address.city + ' ' + item?.address.province
                        : item?.address}
                    </Text>
                  ) : (
                    <Text style={styles.text3}>{item?.state}</Text>
                  )}
                  <View style={styles?.locationView}>
                    <Locations
                      height={responsiveFontSize(1.8)}
                      width={ICON_SIZE.s}
                      fill={Colors.white}
                    />
                  </View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>
      ) : null}
      {from !== 'Muver' ? (
        <LinearGradient
          type
          style={styles.gradient}
          firstColor={'#3D3B41'}
          lastColor={'#000000'}>
          <TouchableOpacity style={styles.container} onPress={onPressed}>
            <View style={styles.dataWrapper}>
              <View style={styles.detailsContainerWrapper}>
                <View style={styles.detailsContainer}>
                  <Text numberOfLines={1} style={styles.text1}>
                    {from !== 'profile' ? firstName : item?.firstName}
                  </Text>
                  <Text numberOfLines={1} style={styles.text2}>
                    {from !== 'profile' ? lastName : item?.lastName}
                  </Text>
                </View>
                <Rating
                  disabled
                  type={'Text'}
                  size={responsiveScreenFontSize(2.5)}
                  rating={
                    Math.round(item?.averageRating) || Math.round(item?.rating)
                  }
                />
                {__DEV__ ? (
                  <Text numberOfLines={1} style={styles.textInput}>
                    {item?.userId ? item?.userId + ' ' + 'UserId for dev' : ''}
                  </Text>
                ) : null}
              </View>

              {from !== 'profile' ? (
                <Image
                  placeHolderType={'User'}
                  style={styles.muverImage}
                  circular
                  size={responsiveFontSize(12)}
                  resizeMode={'cover'}
                  source={{
                    uri:
                      item?.venddorThumbnail === ' '
                        ? null
                        : item?.venddorThumbnail,
                  }}
                />
              ) : (
                <Image
                  placeHolderType={'User'}
                  style={styles.muverImage}
                  circular
                  size={responsiveFontSize(12)}
                  source={{uri: item?.imageUrl}}
                />
              )}
              {count > index && item?.isUserOnline && (
                <View style={styles.personImageView}>
                  <Live height={FONT_SIZE.large} width={FONT_SIZE.large} />
                </View>
              )}
            </View>
            <View style={styles.bottomDetailsWrapper}>
              {item?.address?.city ||
              (item?.address !== null && from !== 'profile') ? (
                <Text numberOfLines={1} style={styles.location}>
                  {item?.address?.city
                    ? item?.address.city + ' ' + item?.address.province
                    : item?.address}
                </Text>
              ) : (
                <Text style={styles.text3}>{item?.state}</Text>
              )}
              <Text numberOfLines={1} style={styles.text3}>
                Joined Vendde in {newDateFormat(item?.createdDate)}
              </Text>

              <Text numberOfLines={1} style={styles.text3}>
                Licensed to sell since {newDateFormat(item?.licenseEarnedDate)}
              </Text>
            </View>
          </TouchableOpacity>
        </LinearGradient>
      ) : null}
    </View>
    // </AnimatedComponent>
  );
};

MuverCard.defaultProps = {
  ratingType: 'Text',
};

// styles
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '95%',
    alignSelf: 'center',
    marginBottom: responsiveHeight(1),
    borderRadius: responsiveFontSize(2),
  },

  venddorCard: {
    width: '95%',
    height: responsiveHeight(26),
    marginBottom: responsiveHeight(1),
    alignSelf: 'center',
    overflow: 'hidden',
    ...PICKERBORDERRADIUS,
  },

  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
  },
  container: {
    paddingVertical: '5%',
    marginBottom: '2%',
    width: '95%',
    alignSelf: 'center',
    paddingHorizontal: '5%',

    ...BORDERRADIUS,
  },
  dataWrapper: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
  detailsContainerWrapper: {
    flex: 1,
  },
  detailsContainer: {
    paddingBottom: responsiveHeight(1),
    flex: 1,
  },
  bottomDetailsWrapper: {
    paddingTop: responsiveHeight(3),
  },

  muverImage: {backgroundColor: 'grey'},
  text1: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(3.2),
    textTransform: 'capitalize',
  },
  text2: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(2),
    paddingBottom: responsiveHeight(1),
    textTransform: 'capitalize',
  },
  documentViewImage: {
    width: '100%',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  text3: {
    color: Colors.lightText,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
  },
  location: {
    color: Colors?.white,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE?.small,
    paddingTop: responsiveHeight(0.2),
    paddingHorizontal: responsiveWidth(1),
    alignSelf: 'center',
  },
  mainView: {
    backgroundColor: Colors?.blackLight,
  },
  carView: {
    height: '100%',
    width: '100%',
    overflow: 'hidden',
    backgroundColor: Colors?.gray,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  upLoadButton: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.75)',
    paddingVertical: responsiveHeight(1.7),
    paddingHorizontal: responsiveWidth(4),
  },
  personImageView: {
    height: responsiveHeight(6),
    width: responsiveHeight(1),
    borderRadius: responsiveHeight(2) / 2,
    borderColor: Colors.white,
    top: responsiveWidth(18),
    right: responsiveWidth(5),
  },
  locationView: {
    paddingTop: responsiveHeight(0.2),
  },
  titleName: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
    color: Colors?.white,
    textTransform: 'capitalize',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // backgroundColor: 'green',
  },
});

export default MuverCard;
