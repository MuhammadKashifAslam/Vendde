import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  title?: string;
  titleLength?: string;
  headerStyle?: any;
  secondTitle?: any;
  titleStyle?: any;
  newDesign?: any;
  secondTitleStyle?: any;
}

const AggrementCardHeader: React.FC<Props> = ({
  title,
  titleLength,
  headerStyle,
  secondTitle,
  titleStyle,
  newDesign,
  secondTitleStyle,
}) => {
  return (
    <View style={[styles.container, headerStyle]}>
      <View style={styles?.mainView}>
        {title ? (
          <Text
            style={[
              styles.titleHeader,
              titleStyle,
              title === 'Terms of Listing' && styles?.termOfListing,
            ]}>
            {title}
          </Text>
        ) : null}

        {titleLength === '2' && (
          <Text style={[styles.titleHeader, titleStyle, secondTitleStyle]}>
            {secondTitle}
          </Text>
        )}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(94),
    justifyContent: 'center',
    alignItems: 'flex-start',
    alignSelf: 'center',
    paddingTop: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(3),
  },
  titleHeader: {
    // fontWeight: ,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x3Large,
    color: Colors.white,
  },
  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  termOfListing: {},
});

export default AggrementCardHeader;
