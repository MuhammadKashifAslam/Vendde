import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';
import MiddleText from '../MiddleText/MiddleText';
export interface Props {
  Heading: any;
  summary: any;
}

const TextWithHeading = ({Heading, summary}) => {
  return (
    <View style={styles.mainView}>
      <MiddleText text={Heading} isBold left style={styles.middleTextStyle} />
      <Text style={styles.summaryText}>{summary}</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  summaryText: {
    color: Colors?.lightText,
    textAlign: 'justify',
    fontSize: FONT_SIZE.small,
    bottom: responsiveHeight(1.5),
    lineHeight: responsiveHeight(2.3),
  },
  mainView: {
    justifyContent: 'flex-start',
    marginTop: responsiveHeight(2),
  },
  middleTextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.large,
  },
});

export default TextWithHeading;
