import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

interface Props {
  icons?: any;
  text?: any;
  subTitle?: any;
}

const CalenderTextWithIcon: React.FC<Props> = ({
  icons: Icon,
  text,
  subTitle,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles?.iconsStyleView}>
        <Icon height={responsiveFontSize(3)} width={responsiveFontSize(3)} />
      </View>

      <View style={styles?.textStyle}>
        <Text style={styles?.calenderText}>{text}</Text>
        <Text style={styles?.subTitleStyle}>{subTitle}</Text>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(1),
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: responsiveHeight(10),
    backgroundColor: 'rgba(82, 82, 82, 0.5)',
    ...BORDERRADIUS,
  },

  calenderText: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    color: Colors?.white,
  },
  subTitleStyle: {
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    color: Colors?.halfWhite,
  },
  iconsStyleView: {
    flex: 1,
    alignItems: 'center',
  },
  textStyle: {
    flexDirection: 'column',
    flex: 2.8,
    justifyContent: 'center',
  },
});

export default CalenderTextWithIcon;
