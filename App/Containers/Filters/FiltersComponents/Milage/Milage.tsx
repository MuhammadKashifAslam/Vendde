import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';

import {
  responsiveHeight,
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import PriceRange from '../Price/PriceRange';

import {BORDERRADIUS, ROW, styleGlobels} from '../../../../Themes/Helpers';

import {Fonts, Colors} from '../../../../Themes';

export interface Props {
  onChange(low: any, high: any): void;
  defaultMilageFirst: any;
  defaultMilageSecond: any;
  minMaxMilage: any;
}

const Milage: React.FC<Props> = ({
  onChange,
  defaultMilageFirst,
  defaultMilageSecond,
  minMaxMilage,
}) => {
  return (
    <View style={styleGlobels?.container}>
      <PriceRange
        defaultValue={defaultMilageFirst}
        defaultValue2={defaultMilageSecond}
        disableRange={false}
        showBothRange
        // style={styles.slider}
        label={'Range'}
        labelDataType={'Mileage'}
        commaSeperatedTextInput={true}
        min={minMaxMilage?.minimumMilage ? minMaxMilage?.minimumMilage : 1}
        max={
          minMaxMilage?.maximumMilage ? minMaxMilage?.maximumMilage : 1600000
        }
        includeLastValue
        step={1}
        labelType={'only Extreme'}
        size={responsiveFontSize(2)}
        onValueChange={onChange}
        unSelectedRailColor={Colors?.blackLight}
        // textInputViewStyle={styles.textInputViewStyle}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: Colors.primary,

    justifyContent: 'space-between',
  },
  textInputViewStyle: {
    width: responsiveWidth(26),
  },
  buttonWrapper: {
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors?.skeletonHighlight,
    flexDirection: 'row',
    width: '90%',
    alignSelf: 'center',
    margin: responsiveFontSize(2),
    borderRadius: responsiveFontSize(5),
    overflow: 'hidden',
  },
  information: {
    fontSize: responsiveFontSize(1.6),
    color: 'white',
    width: '100%',
    paddingHorizontal: '10%',
  },
  button: {
    backgroundColor: Colors?.black,
    width: '50%',
    height: responsiveHeight(6),
  },
  selectedButton: {
    backgroundColor: '#111014',
    borderRightWidth: responsiveFontSize(0.2),
    borderLeftColor: responsiveFontSize(0.2),
    borderColor: Colors?.skeletonHighlight,
    borderRadius: responsiveFontSize(5),
  },
  row: {
    ...ROW,
    paddingHorizontal: '10%',
  },
  headingText: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.6),
    paddingVertical: '4%',
    textTransform: 'uppercase',
  },

  claimAmmount: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors?.skeletonHighlight,
    paddingHorizontal: '2%',
    ...BORDERRADIUS,
  },
  dollar: {
    color: 'white',
  },
  textInput: {
    fontSize: responsiveFontSize(1.3),
    color: Colors?.primaryButton,
  },
  slider: {
    paddingHorizontal: '10%',
  },
  priceRangeWrapper: {
    flex: 1,
  },
});

export default Milage;
