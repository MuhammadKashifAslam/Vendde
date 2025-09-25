import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {Fonts, Colors} from '../../../../Themes';

import {BORDERRADIUS, BORDERRADIUSNew, ROW} from '../../../../Themes/Helpers';
import PriceRange from '../Price/PriceRange';

export interface Props {
  onChange(low: any, high: any): void;
  defaultSecondValue: any;
  defaultFirstValue: any;
  minMaxYear: any;
}

const Year: React.FC<Props> = ({
  onChange,
  defaultSecondValue,
  defaultFirstValue,
  minMaxYear,
}) => {
  return (
    <View style={styles.container}>
      <PriceRange
        defaultValue={defaultFirstValue}
        defaultValue2={defaultSecondValue}
        disableRange={false}
        showBothRange
        // style={styles.slider}
        label={'Year'}
        min={minMaxYear?.minimumYear}
        max={minMaxYear?.maximumYear}
        labelDataType={'Number'}
        labelType={'only Extreme'}
        includeLastValue
        size={responsiveFontSize(2)}
        onValueChange={onChange}
        unSelectedRailColor={Colors?.blackLight}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '96%',
    alignSelf: 'center',
    backgroundColor: Colors.garageRow,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    ...BORDERRADIUSNew,
    marginBottom: responsiveFontSize(0.2),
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
    color: Colors?.white,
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
    color: Colors?.white,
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
    color: Colors?.white,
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

export default Year;
