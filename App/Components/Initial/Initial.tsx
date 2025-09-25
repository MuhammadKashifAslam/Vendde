import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GradientButton, Separator} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  nameInitial: string;
  showInitial: string;
  onTap(): void;
  initialStyle: any;
  tapName: string;
  iconStyle: string;
  innerColor: string;
}

const Initial: React.FC<Props> = ({
  nameInitial,
  onTap,
  showInitial,
  initialStyle,
  tapName,
  iconStyle,
  seperatorStyle,
  innerColor = '#6F654C',
}) => {
  return (
    <View style={[styles.container, initialStyle]}>
      <TouchableOpacity
        style={styles?.initialTouchableStyle}
        disabled={showInitial}
        onPress={onTap}>
        {showInitial ? (
          <Text style={styles.initialTextStyle}>
            {nameInitial ? nameInitial : ''}
          </Text>
        ) : (
          <GradientButton
            onPress={onTap}
            title={tapName ? tapName : 'Initial'}
            style={[styles?.tapIcon, iconStyle]}></GradientButton>
        )}
      </TouchableOpacity>

      <Separator style={[styles.separator, seperatorStyle]} />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: responsiveHeight(4),
    alignSelf: 'flex-end',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondViewStyleInitial: {
    backgroundColor: '#6F654C',
    width: '100%',
    height: '100%',
    borderRadius: responsiveFontSize(6.6 / 2),
    justifyContent: 'center',
  },
  initialText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  initialTextStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.x7Large,
    fontFamily: Fonts.bold,
    height: responsiveHeight(5),
  },
  tapName: {
    alignSelf: 'center',
    color: Colors?.white,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },
  initialTouchableStyle: {
    height: responsiveHeight(5),
  },

  tapIcon: {
    width: responsiveFontSize(10),
    height: responsiveFontSize(5),
    alignItems: 'center',
    justifyContent: 'center',
    ...BORDERRADIUSNew,
  },

  separator: {
    backgroundColor: Colors.searchBarPlaceholder,
    width: responsiveWidth(20),
  },
});

export default Initial;
