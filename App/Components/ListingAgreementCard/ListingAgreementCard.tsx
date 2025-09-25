import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {AggrementCardHeader, Initial} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  text?: string;
  title?: string;
  initial?: string;
  onTap?(): void;
  showInitial?: any;
  newDesign?: any;
  from?: any;
  style?: any;
  textStyles?: any;
}

const ListingAgreementCard: React.FC<Props> = ({
  text,
  title,
  initial,
  onTap,
  showInitial,
  newDesign,
  from,
  textStyles,
  style,
}) => {
  return newDesign ? (
    <View style={styles.newDesignContainer}>
      <AggrementCardHeader titleStyle={styles.title} title={title} newDesign />

      <Text style={[styles.textStyle, styles?.titleStyleAggrement]}>
        {text}
      </Text>
    </View>
  ) : (
    <View style={[styles.container, style]}>
      {!style && (
        <AggrementCardHeader titleStyle={styles.title} title={title} />
      )}

      <View style={styles.contentWrapper}>
        <Text style={[styles.textStyle, textStyles]}>{text}</Text>
        <Initial
          nameInitial={initial}
          onTap={onTap}
          showInitial={showInitial}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    marginHorizontal: responsiveFontSize(1),
    marginBottom: responsiveFontSize(3),

    ...BORDERRADIUSNew,
  },
  newDesignContainer: {
    width: responsiveWidth(94),
    backgroundColor: Colors.transparent,
    borderRadius: responsiveFontSize(0.5),
    paddingHorizontal: responsiveFontSize(3),
    alignSelf: 'center',

    marginBottom: responsiveFontSize(1),
  },
  title: {
    fontSize: FONT_SIZE.x2Large,
    textTransform: 'capitalize',
  },
  contentWrapper: {
    paddingHorizontal: responsiveFontSize(2),
    paddingBottom: responsiveHeight(0.5),
  },

  textStyle: {
    width: responsiveWidth(94),
    alignSelf: 'center',
    color: Colors.white,
    paddingHorizontal: responsiveWidth(3),
    paddingTop: responsiveHeight(2),
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    lineHeight: responsiveFontSize(2),
  },
  titleStyleAggrement: {
    paddingTop: responsiveHeight(3),
  },
});

export default ListingAgreementCard;
