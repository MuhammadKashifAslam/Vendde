import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GradientButton, Loader} from '..';

import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Plus} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  CARDBORDERRADIUS,
} from '../../Themes/Helpers';
interface Props {
  disabled?: any;
  onPressBtn?: any;
  Icon?: any;
  title?: any;
  price?: any;
  isBundleCheck?: any;
  isBundle?: any;
}
const MyCarousel: React.FC<Props> = ({
  title,
  disabled,
  Icon,
  price,
  onPressBtn,
  isBundleCheck,
  isBundle,
}) => {
  return (
    <GradientButton
      disabled={isBundleCheck ? isBundle || disabled : disabled}
      style={styles.btn}
      onPress={onPressBtn}>
      {!disabled ? (
        <>
          <Plus height={ICON_SIZE.m} width={ICON_SIZE.m} />
          <Text style={styles.btnText}>{title}</Text>
        </>
      ) : (
        <Loader style={styles.btn} loading={disabled} />
      )}
    </GradientButton>
  );
};
const styles = StyleSheet.create({
  dashesView: {
    paddingVertical: responsiveHeight(2),
  },
  dashes: {
    height: responsiveHeight(0.2),
    width: responsiveWidth(13),
    margin: responsiveWidth(0.5),
  },
  mainView: {
    backgroundColor: Colors.black,
    ...CARDBORDERRADIUS,
    width: responsiveWidth(85),
    alignItems: 'center',
  },
  featuresView: {
    width: responsiveWidth(80),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  featureText: {
    margin: responsiveWidth(2),
    fontSize: FONT_SIZE.large,
    color: Colors.white,
  },
  containerStyle: {
    width: responsiveWidth(85),
    maxHeight: responsiveHeight(20),
    backgroundColor: Colors.black,
  },
  player: {
    width: responsiveWidth(85),
    height: responsiveHeight(20),
    backgroundColor: 'transparent',
  },
  moreFlatlist: {
    paddingTop: responsiveHeight(2),
    backgroundColor: Colors.optionsView,
  },
  seeMoreButton: {
    borderTopColor: Colors.lightText,
    width: responsiveWidth(85),
    paddingTop: responsiveHeight(1),
  },
  image: {
    width: responsiveWidth(85),
    height: responsiveHeight(23),
    backgroundColor: Colors.black,
  },
  textStyles: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  topText: {
    color: Colors.white,
    alignSelf: 'center',
    fontSize: FONT_SIZE.extraSmall,
    marginVertical: responsiveHeight(1),
    fontFamily: Fonts.bold,
  },
  innerMainView: {
    backgroundColor: Colors.optionsView,
    borderTopLeftRadius: responsiveWidth(1),
    borderTopRightRadius: responsiveWidth(1),
    maxHeight: responsiveHeight(67),
  },
  btn: {
    width: responsiveWidth(88),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: responsiveHeight(1),
    height: responsiveHeight(6),
    ...BORDERRADIUSNew,
  },
  tabsView: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    height: responsiveHeight(5),
    backgroundColor: Colors.optionsView,
  },
  btnText: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    color: Colors.white,
  },
  price: {
    position: 'absolute',
    right: responsiveWidth(4),
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
  },
  headerText: {
    color: Colors.white,
    width: '33%',
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
    textAlignVertical: 'center',
  },
  discount: {
    color: Colors.white,
    width: responsiveWidth(26),
    textAlign: 'center',
    paddingRight: '2%',
    fontSize: FONT_SIZE.small,
    textAlignVertical: 'center',
    borderRightWidth: 0,
  },
  cut: {
    textDecorationLine: 'line-through',
    paddingRight: 0,
  },
  seperator: {
    backgroundColor: Colors.gray,
    width: responsiveWidth(85),
    height: 1,
  },
  line: {
    width: 1,
    backgroundColor: Colors.lightGrey,
    height: responsiveHeight(2),
  },
  value2: {
    borderRightWidth: 0,
  },
  title: {
    color: Colors.white,
    alignSelf: 'center',
    fontFamily: Fonts.bold,
    marginVertical: responsiveHeight(2),
    marginTop: responsiveHeight(6),
    fontSize: FONT_SIZE.medium,
  },
  topHeading: {
    color: Colors.white,
    marginLeft: responsiveWidth(3),
    marginVertical: responsiveHeight(0.25),
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
  },
  description: {
    alignSelf: 'center',
    fontSize: FONT_SIZE.extraSmall,
    marginBottom: responsiveHeight(3),
  },
  textDescription: {
    fontSize: FONT_SIZE.extraSmall,
    marginHorizontal: responsiveWidth(3),
    marginBottom: responsiveHeight(3),
    marginTop: responsiveHeight(2),
    color: Colors.white,
  },
  innerFlatList: {
    borderBottomColor: Colors.gray,
    borderBottomWidth: 1,
  },
  text: {
    marginHorizontal: responsiveWidth(2),
    color: Colors.lightOrange,
    marginVertical: responsiveHeight(0.25),
    fontSize: FONT_SIZE.small,
  },
  dot: {
    backgroundColor: Colors.white,
    marginTop: responsiveFontSize(1),
    width: responsiveFontSize(0.5),
    height: responsiveFontSize(0.5),
    borderRadius: responsiveFontSize(3),
  },
  headerTitleView: {
    padding: responsiveWidth(2),
    marginBottom: responsiveHeight(1),
    backgroundColor: Colors.gray,
    width: responsiveWidth(81),
    alignSelf: 'center',
    ...BORDERRADIUS,
  },
  heading2: {
    width: responsiveWidth(85),
    paddingBottom: responsiveHeight(2),
    marginBottom: 0,
  },
  flatList: {
    alignSelf: 'center',
    maxWidth: responsiveWidth(85),
    marginTop: responsiveHeight(2),
  },
  heading: {
    color: 'white',
    alignSelf: 'center',
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    height: responsiveHeight(7),
    width: responsiveWidth(85),

    borderTopLeftRadius: responsiveWidth(1),
    borderTopRightRadius: responsiveWidth(1),
  },
  itemsFlatList: {
    width: responsiveWidth(85),
    marginVertical: responsiveHeight(1),
    alignSelf: 'center',
    borderBottomLeftRadius: responsiveWidth(1),
    borderBottomRightRadius: responsiveWidth(1),
  },
  index: {
    color: Colors.white,
    alignSelf: 'center',
    marginTop: responsiveHeight(1),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },
  descriptionView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: responsiveWidth(1),
    width: responsiveWidth(75),
  },
});
export default MyCarousel;
