import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {linearGradientColorsList} from '../../Utilities';

export interface Props {
  item: any;
  onPress?(item: any): void;
}

const VenddeAssurancesCard: React.FC<Props> = ({item, onPress}) => {
  let Icon = item?.icon;

  const onItemPress = () => {
    onPress(item);
  };
  return (
    <TouchableOpacity style={styles.container} onPress={onItemPress}>
      <LinearGradient
        colors={[
          linearGradientColorsList.lightBlue,
          linearGradientColorsList.lightBrown,
        ]}
        start={{x: 0.5, y: 0}}
        end={{x: 0.5, y: 1}}
        style={styles.wrapper}>
        <Icon
          height={responsiveHeight(14)}
          width={responsiveHeight(14)}
          fill={Colors.white}
        />
      </LinearGradient>
      <LinearGradient
        colors={[
          linearGradientColorsList.lightGrey,
          linearGradientColorsList.darkGray,
        ]}
        start={{x: 0.5, y: 0}}
        end={{x: 0.5, y: 1}}
        style={styles.lowerWrapper}>
        <Text style={[styles.title]}>{item?.title}</Text>
        <Text style={styles.subsub_title}>{item?.description}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: responsiveHeight(47),
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    alignSelf: 'center',
    marginTop: responsiveFontSize(2),
  },
  sub_title: {
    color: Colors.white,
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.bold,
    marginTop: '1%',
  },
  subsub_title: {
    color: Colors.lightText,
    fontSize: FONT_SIZE.ms,
    marginTop: responsiveFontSize(3),
    textAlign: 'center',
    lineHeight: responsiveFontSize(2.5),

    width: responsiveWidth(66),
  },
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',

    borderTopRightRadius: 5,
    borderTopLeftRadius: 5,
    height: '50%',

    width: '98%',
  },
  lowerWrapper: {
    alignItems: 'center',

    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
    height: '50%',

    paddingVertical: '2%',
    width: '98%',
  },
});

export default VenddeAssurancesCard;
