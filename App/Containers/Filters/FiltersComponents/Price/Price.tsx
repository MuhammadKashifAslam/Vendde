import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew, ROW} from '../../../../Themes/Helpers';
import PriceRange from './PriceRange';

export interface Props {
  onPriceChange?(): void;
  onMonthlyPaymentChange?(): void;
  defaultValue: any;
  defaultValue2: any;
  VehicleMaxMonthlyPayment: any;
  paymentDefaultValue: any;
  minMaxPrice: any;
}

const Price: React.FC<Props> = ({
  onPriceChange,
  onMonthlyPaymentChange,
  defaultValue,
  defaultValue2,
  VehicleMaxMonthlyPayment,
  paymentDefaultValue,
  minMaxPrice,
}) => {
  return (
    <View style={styles.container}>
      <PriceRange
        defaultValue={defaultValue}
        defaultValue2={defaultValue2}
        disableRange={false}
        showBothRange
        label={'Price Range'}
        labelDataType={'Price'}
        min={minMaxPrice?.minimumPrice}
        commaSeperatedTextInput
        max={minMaxPrice?.maximumPrice}
        labelType={'only Extreme'}
        includeLastValue
        size={responsiveFontSize(2)}
        onValueChange={onPriceChange}
        unSelectedRailColor={Colors?.blackLight}
      />

      <PriceRange
        defaultValue={paymentDefaultValue}
        // style={styles.slider}
        commaSeperatedTextInput
        label={'Monthly payment'}
        max={VehicleMaxMonthlyPayment ? VehicleMaxMonthlyPayment : 2000}
        includeLastValue
        labelDataType={'Price'}
        labelType={'only Extreme'}
        size={responsiveFontSize(2)}
        onValueChange={onMonthlyPaymentChange}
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
    //oldPrice component height
    // height: responsiveHeight(55),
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
    backgroundColor: Colors.primary,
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
    width: responsiveWidth(90),
    paddingRight: '10%',
    paddingLeft: '5%',
  },
  priceRangeWrapper: {
    flex: 1,
  },
});

export default Price;
