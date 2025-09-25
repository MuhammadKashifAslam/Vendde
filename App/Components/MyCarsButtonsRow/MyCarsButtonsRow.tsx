import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, GradientButton} from '../';
import {FONT_SIZE, SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  data?: any;
  type?: string;
  style?: StyleProp<ViewStyle>;
  newDesign?: boolean;
}

const MyCarsButtonsRow: React.FC<Props> = ({data, type, style, newDesign}) => {
  const renderItem = ({item, index}) => {
    return item?.title ? (
      newDesign ? (
        <GradientButton
          disabled={item?.disable}
          onPress={item?.onPress}
          title={item?.title}
          style={[
            type === 'vertical'
              ? styles.newsearchButtonVertical
              : styles.newsearchButton,
            type === 'vertical' || {width: responsiveWidth(95) / data?.length},
            item?.disable && styles.disabledButtonOpacity,
            item?.selected && styles.selectedButton,
            item.style,
          ]}
          // linearButtonStyle={
          //   type === 'vertical'
          //     ? {width: responsiveWidth(90), padding: responsiveFontSize(5)}
          //     : null
          // }
          titleStyle={
            type === 'vertical'
              ? styles.newsearchButtonTitleVertical
              : styles.newsearchButtonTitle
          }
          color={
            item?.selected
              ? Colors.primaryGradient
              : item?.disable
              ? ['rgba(255, 255, 255, 0.01)', 'rgba(255, 255, 255, 0.01)']
              : ['rgba(255, 255, 255, 0.06)', 'rgba(255, 255, 255, 0.06)']
          }
        />
      ) : (
        <Button
          disabled={item?.disable}
          onPress={item?.onPress}
          title={item?.title}
          style={[
            type === 'vertical'
              ? styles.searchButtonVertical
              : styles.searchButton,
            // type === 'vertical'
            //   ? item?.selected && styles.additionalButtonColorVertical
            //   : item?.selected && styles.additionalButtonColor,
            type === 'vertical' || {width: responsiveWidth(100) / data?.length},
            item?.disable && styles.disabledButtonOpacity,
            item?.selected && styles.selectedButton,
            item.style,
          ]}
          titleStyle={
            type === 'vertical'
              ? styles.searchButtonTitleVertical
              : styles.searchButtonTitle
          }
          color={item?.color}
        />
      )
    ) : null;
  };
  return (
    <View
      style={[
        newDesign ? styles.newbuttonsContainer : styles.buttonsContainer,
        style,
        {
          flexDirection: type === 'vertical' ? 'column' : 'row',
        },
      ]}>
      {data
        ? data.map((item, index) => {
            return item?.title && renderItem({item, index});
          })
        : null}
    </View>
  );
};

const styles = StyleSheet.create({
  buttonsContainer: {
    //flexDirection: 'row'
    marginTop: responsiveHeight(1),
  },
  newbuttonsContainer: {
    //flexDirection: 'row'
    marginTop: responsiveHeight(1),
    alignSelf: 'center',
    // backgroundColor: 'blue',
  },
  newsearchButton: {
    borderWidth: 0.2,
    // backgroundColor: Colors.primaryButtonDark,
    height: SIZE.small2,
    borderRadius: responsiveFontSize(1.5),
    marginHorizontal: responsiveWidth(0.5),
    // opacity: 0.5,
  },
  additionalButtonColor: {backgroundColor: Colors.lightOrange},

  searchButton: {
    borderWidth: 0.2,
    // backgroundColor: Colors.primaryButtonDark,
    height: SIZE.small1,
    borderRadius: responsiveFontSize(0),
  },
  searchButtonTitle: {
    color: Colors.white,
    // fontSize: responsiveHeight(1.8),
    fontSize: FONT_SIZE.extraSmall,
    fontFamily: Fonts.regular,
    paddingHorizontal: responsiveFontSize(1),
  },
  newsearchButtonTitle: {
    color: Colors.white,
    // fontSize: responsiveHeight(1.8),
    fontSize: FONT_SIZE.ls,
    fontFamily: Fonts.regular,
    paddingHorizontal: responsiveFontSize(1),
  },
  searchButtonVertical: {
    width: '100%',
    // backgroundColor: Colors.primaryButtonDark,
    borderTopWidth: 1,
    paddingHorizontal: responsiveFontSize(1),
    // marginHorizontal: responsiveHeight(2),
  },
  newsearchButtonVertical: {
    width: responsiveWidth(90),
    // borderTopWidth: 1,
    // paddingHorizontal: responsiveFontSize(1),
    padding: responsiveFontSize(2),
    marginVertical: responsiveHeight(0.5),
  },
  // additionalButtonColorVertical: {backgroundColor: Colors.primaryButton},
  searchButtonTitleVertical: {
    color: 'white',
    // fontFamily: Fonts.bold,
  },
  newsearchButtonTitleVertical: {
    color: 'white',

    fontSize: FONT_SIZE.ls,
    // fontFamily: Fonts.bold,
  },
  // selectedButton: {backgroundColor: Colors.primaryButton},
  disabledButtonOpacity: {opacity: 0.4, backgroundColor: Colors.gray},
});

export default MyCarsButtonsRow;
