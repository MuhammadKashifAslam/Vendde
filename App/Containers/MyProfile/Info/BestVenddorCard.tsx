import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image, LinearGradient, Rating} from '../../../Components';
import {FONT_SIZE, newDateFormat} from '../../../Constants';
import {Live} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';

export interface Props {
  item?: any;
  onPress?(value: any): void;
  ratingType?: 'Rate' | 'Text';
  from?: any;
  count?: any;
  index?: any;
}

const BestVenddorCard: React.FC<Props> = ({
  item,
  ratingType,
  onPress,
  from,
  count,
  index,
}) => {
  const onPressed = () => {
    onPress(item);
  };

  return (
    // <AnimatedComponent>
    <View style={styles?.mainView}>
      <LinearGradient
        type
        style={styles.gradient}
        firstColor={'#3D3B41'}
        lastColor={'#000000'}>
        <TouchableOpacity style={styles.container} onPress={onPressed}>
          <View style={styles.dataWrapper}>
            <View style={styles.detailsContainer}>
              <Text style={styles.text1}>{item?.firstName}</Text>
              <Text style={styles.text2}>{item?.lastName}</Text>
            </View>
            <Rating
              disabled
              type={'Text'}
              size={responsiveScreenFontSize(2.5)}
              rating={
                Math.round(item?.averageRating) || Math.round(item?.rating)
              }
            />

            <View style={styles.bottomDetailsWrapper}>
              {item?.state ? (
                <Text style={styles.text3}>{item?.state}</Text>
              ) : null}
              <Text style={styles.text3}>
                Joined Vendde in {newDateFormat(item?.createdDate)}
              </Text>

              <Text style={styles.text3}>
                Licensed to sell since {newDateFormat(item?.licenseEarnedDate)}
              </Text>
            </View>
          </View>

          <Image
            placeHolderType={'User'}
            style={styles.muverImage}
            circular
            size={responsiveFontSize(12)}
            resizeMode={'cover'}
            source={{
              uri: item?.imageUrl === ' ' ? null : item?.imageUrl,
            }}
          />
          {count > index && item?.isUserOnline && (
            <View style={styles.personImageView}>
              <Live height={FONT_SIZE.large} width={FONT_SIZE.large} />
            </View>
          )}
        </TouchableOpacity>
      </LinearGradient>
    </View>
    // </AnimatedComponent>
  );
};

BestVenddorCard.defaultProps = {
  ratingType: 'Text',
};

// styles
const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    width: '95%',
    alignSelf: 'center',
    ...BORDERRADIUS,
    marginTop: responsiveHeight(1),
  },
  personImageView: {
    height: responsiveHeight(1),
    width: responsiveHeight(1),
    borderRadius: responsiveHeight(2) / 2,
    borderColor: Colors.white,
    marginLeft: -responsiveWidth(4),
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '5%',
    marginBottom: '2%',
    width: '95%',
    alignSelf: 'center',
    paddingHorizontal: '5%',
    borderRadius: responsiveFontSize(2),
    ...BORDERRADIUS,
  },
  detailsContainer: {
    paddingBottom: responsiveHeight(1),
    width: responsiveWidth(60),
  },
  bottomDetailsWrapper: {
    paddingTop: responsiveHeight(2),
  },

  muverImage: {backgroundColor: 'grey', bottom: responsiveHeight(3)},
  text1: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(3.2),
  },
  text2: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(2),
    paddingBottom: responsiveHeight(1),
  },
  text3: {
    color: Colors.lightText,
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
    width: responsiveWidth(55),
  },
  mainView: {
    backgroundColor: Colors?.transparent,
  },
});

export default BestVenddorCard;
