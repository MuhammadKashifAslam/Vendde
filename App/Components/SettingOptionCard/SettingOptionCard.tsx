import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  MiddleText,
  Separator,
  LinearGradient,
  ArrowButton,
} from '../../Components';
import {FONT_SIZE, ICON_SIZE, UserRole} from '../../Constants';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import {getCommaSeparatedValue} from '../../Utilities';
import {ArrowRight, DecideLater, Next} from '../../Images/SVGIcons/SvgIcons';
import colors from '../../Themes/Colors';
export interface Props {
  item?: any;
  onPress?(item: any): void;
  image?: null | any;
  price?: null | any;
  type?: any;
  titleStyle?: any;
  seperatorWidth?: any;
  detailStyle?: any;
  customPriceStyle?: any;
  containerStyle?: any;
  index?: number;
  sepratorColorStyle?: any;
  from?: any;
  From?: any;
  roleId?: any;
}

const SettingOptionCard: React.FC<Props> = ({
  item,
  onPress,
  type,
  titleStyle,
  customPriceStyle,
  detailStyle,
  seperatorWidth,
  containerStyle,
  sepratorColorStyle,
  from,
  From,
  roleId,
}) => {
  let Icon = item?.image;
  const onPressForDeliver = () => {
    onPress(item);
  };
  const onPressForFunnelMove = () => {
    onPress(item);
  };
  return (
    <>
      {type === 'argument' ? (
        <TouchableOpacity
          disabled={item?.id === 1 || item?.id === 2}
          style={[
            styles.containerForDrop,
            item?.pressed && styles.containerPressed,
          ]}
          onPress={onPressForDeliver}>
          <MiddleText
            style={[
              From === 'TradePurchase'
                ? item?.id === 1
                  ? styles.ViewOfMiddleText
                  : styles.disableIcon
                : item?.id === 2
                ? styles.ViewOfMiddleText
                : styles.disableImage,
              styles.ViewOfMiddleText,
            ]}
            text={item?.title}
            size={2}
            isBold
          />
          {item?.details && (
            <MiddleText
              style={[styles.FunneldetailText]}
              text={item?.details}
              size={1.3}
              textTransform={'none'}
            />
          )}
          {/* {item?.price ? (
            <MiddleText
              style={styles.viewOfPrice}
              text={item?.price}
              size={5}
              isBold
            />
          ) : null} */}
        </TouchableOpacity>
      ) : type === 'LifeStyleQuiz' ? (
        <View style={styles.quizStyle}>
          <View
            style={[
              item?.id === 1 &&
              (roleId === UserRole?.venddor || roleId === UserRole?.venddealler)
                ? styles?.gradientStyledisable
                : styles?.gradientStyle,
            ]}>
            <TouchableOpacity
              disabled={
                item?.id === 1 &&
                (roleId === UserRole?.venddor ||
                  roleId === UserRole?.venddealler)
              }
              style={styles.LifeStyleContainer}
              onPress={onPressForDeliver}>
              <View style={{width: responsiveWidth(76)}}>
                <MiddleText
                  style={styles.MiddleTextForLifeStyleQuiz}
                  text={item?.title}
                  size={2}
                  isBold
                />
                <Separator style={styles.sepratorStyleForLifeStyle} />
                <Text style={styles.bottomText}>{item.description}</Text>
                {item?.price ? (
                  <MiddleText
                    style={styles.viewOfPrice}
                    text={item?.price}
                    size={5}
                    isBold
                  />
                ) : null}
              </View>
              <Next
                height={responsiveFontSize(2)}
                width={responsiveFontSize(2)}
                fill={colors.white}
                style={styles.ArrowNext}
              />
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity
          disabled={item?.disabled}
          style={[styles.container, containerStyle]}
          onPress={onPressForFunnelMove}>
          {from === ROUTE.GetValuationScreen ? (
            <MiddleText
              style={[styles.priceStyle, customPriceStyle]}
              text={`${item?.id !== 4 ? item?.title + ' $' : item?.title}${
                item?.price ? getCommaSeparatedValue(item?.price) : ''
              }`}
              size={3.8}
              isBold
            />
          ) : null}

          {from !== ROUTE?.GetValuationScreen && (
            <MiddleText
              style={[styles.TitleStyle, titleStyle]}
              text={item?.title + (item?.disabled ? '\n(Coming Soon)' : '')}
              size={2.5}
              isBold
              textTransform={'none'}
            />
          )}
          {from === ROUTE.GetValuationScreen ? (
            <View style={styles?.ArrowStyle}>
              <Separator style={[styles.SeparatorStyle, seperatorWidth]} />
              <ArrowButton
                size={ICON_SIZE?.m}
                style={{marginRight: responsiveWidth(3)}}
              />
            </View>
          ) : (
            <Separator style={[styles.SeparatorStyle, seperatorWidth]} />
          )}

          {item?.image ? (
            <View style={styles.personImageView}>
              <Image
                style={styles.personImage}
                resizeMethod={'scale'}
                resizeMode={'stretch'}
                source={item?.image ? item?.image : ''}
              />
            </View>
          ) : null}
          {item?.price && from !== ROUTE.GetValuationScreen ? (
            <MiddleText
              style={[styles.priceStyle, customPriceStyle]}
              text={`$${getCommaSeparatedValue(item?.price)}`}
              size={3.8}
              isBold
            />
          ) : null}
          <MiddleText
            style={[styles.detailText, detailStyle]}
            text={item?.details}
            size={1.3}
            textTransform={'none'}
          />
        </TouchableOpacity>
      )}
    </>
  );
};

SettingOptionCard.defaultProps = {
  image: null,
  price: null,
};

const styles = StyleSheet.create({
  containerForDrop: {
    margin: responsiveWidth(1),
    width: '48%',
    ...BORDERRADIUSNew,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderColor: Colors.skeletonBackground,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsiveHeight(3),
  },
  detailText: {
    width: '90%',
    lineHeight: responsiveHeight(3),
  },

  LifeStyleContainer: {
    height: responsiveFontSize(14),
    ...BORDERRADIUSNew,
    paddingLeft: responsiveWidth(5),
    backgroundColor: 'rgb(30,29,32)',
    flexDirection: 'row',
    width: responsiveWidth(90),
  },
  gradientStyle: {
    margin: '1%',
    borderColor: Colors.primaryLight,
    ...BORDERRADIUS,

    borderRadius: 2,
  },
  gradientStyledisable: {
    height: responsiveFontSize(28),
    alignItems: 'center',
    borderColor: Colors.primaryLight,
    marginTop: responsiveFontSize(6),
    borderRadius: 2,
    opacity: 0.5,
  },
  seperatorStyle: {
    width: '30%',
    height: 3,
  },
  sepratorStyleForLifeStyle: {
    width: '18%',
    height: 3,
    backgroundColor: Colors.primaryButton,
    borderRadius: responsiveFontSize(3),
  },
  bottomText: {
    color: Colors.white,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(1),
  },
  TitleStyle: {
    width: '100%',
    marginVertical: '1%',
    marginHorizontal: '5%',
  },
  disable: {
    width: '40%',
    height: 3,
    opacity: 1,
  },
  ViewOfMiddleText: {
    marginVertical: '0%',
    marginHorizontal: '5%',
    color: Colors.white,
    textTransform: 'none',
  },
  FunneldetailText: {
    fontSize: FONT_SIZE.small,
    color: Colors?.InfoStyleNew,
    marginVertical: '0%',
  },
  priceStyle: {
    width: '100%',
    margin: '5%',
    color: Colors.white,
    textTransform: 'capitalize',
  },
  containerPressed: {
    borderColor: Colors.NewPrimaryColor,
    borderWidth: 1,
  },

  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    paddingVertical: '6%',
    margin: '1%',
    ...BORDERRADIUS,
    backgroundColor: Colors.optionsView,
    borderColor: Colors.greyText,
    width: '92%',
  },
  personImageView: {
    height: responsiveFontSize(9),
    width: responsiveFontSize(9),
    marginVertical: '5%',
    marginTop: '20%',
    alignItems: 'center',
    bottom: responsiveHeight(2),
  },
  disableIcon: {
    // opacity: 0.2,
  },
  disableImage: {
    // opacity: 0.2,
  },
  ImageStyleLifeStyle: {
    height: responsiveFontSize(8),
    width: responsiveFontSize(13),
    marginVertical: '2%',
    marginTop: '15%',
    alignItems: 'center',
    overflow: 'hidden',
  },
  personImage: {
    height: '70%',
    width: '100%',
  },
  viewOfPrice: {
    width: '100%',
    margin: '5%',
    color: Colors.golden,
  },
  detailStyle: {
    color: Colors?.white,
  },
  MiddleTextForLifeStyleQuiz: {
    marginTop: responsiveHeight(2.5),
    width: '60%',
    textAlign: 'left',
    fontSize: FONT_SIZE.x1Large,
  },
  SeparatorStyle: {
    width: '60%',
    height: 1,
    backgroundColor: Colors.primaryButton,
  },
  decideLaterIcon: {
    margin: '4%',
  },
  ArrowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: responsiveWidth(92),
    bottom: responsiveHeight(2),
  },

  ArrowNext: {marginVertical: responsiveHeight(6)},
});

export default SettingOptionCard;
