import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

interface Props {
  Icon: any;
  title: any;
}

const VenddorDescription: React.FC<Props> = ({Icon, title}) => {
  return (
    <View style={styles.container}>
      <Icon height={responsiveHeight(4.5)} width={responsiveWidth(4.7)} />
      <Text style={styles?.textstyle}>{title}</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.transparent,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  textstyle: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts?.regular,
    color: Colors?.white,
    paddingLeft: responsiveWidth(5),
  },
});

export default VenddorDescription;
