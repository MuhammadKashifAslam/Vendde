import React, {useState, useEffect, useRef} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  ViewStyle,
  StyleProp,
  TextStyle,
} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {RangeSlider} from '../../../../Components';
import {Fonts, Colors} from '../../../../Themes';
import {BORDERRADIUS, ROW} from '../../../../Themes/Helpers';

export interface Props {
  onValueChange(low: any, high: any): void;
  selectedRailColor: string;
  unSelectedRailColor: string;
  size: number;
  labelType: 'withoutLabels' | 'All label' | 'only Extreme';
  min: number;
  max: number;
  step: number;
  style: StyleProp<ViewStyle>;
  disableRange: boolean;
  label: string;
  showBothRange: boolean;
  textInputViewStyle: StyleProp<ViewStyle>;
  textInputStyle: StyleProp<TextStyle>;
  customText: string;
  labelDataType: 'Number' | 'Mileage' | 'Price' | 'Month';
  includeLastValue: boolean;
}

const PriceRange: React.FC<Props> = ({
  onValueChange,
  selectedRailColor,
  unSelectedRailColor,
  size,
  labelType,
  min,
  max,
  step,
  style,
  disableRange,
  label,
  showBothRange,
  textInputViewStyle,
  textInputStyle,
  customText,
  labelDataType,
  includeLastValue,
}) => {
  const [value1, setvalue1] = useState(min + '' || '0');
  const [value2, setvalue2] = useState('');

  const firstTime = useRef(true);

  useEffect(() => {
    if (firstTime.current) {
      firstTime.current = false;
    } else {
      onValueChange(value1, value2);
    }
  }, [value1, value2]);
  const changeValue = (low, high) => {
    if (!disableRange) {
      setvalue1(low);
      setvalue2(high);
    } else {
      setvalue2(low);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headingText}>{label}</Text>

      <RangeSlider
        disableRange={true}
        style={style}
        max={max}
        min={min}
        {...(includeLastValue ? {includeLastValue: includeLastValue} : null)}
        {...(step ? {step: step} : null)}
        labelDataType={labelDataType}
        labelType={labelType}
        size={size}
        onValueChange={changeValue}
      />
      <View style={{alignItems: 'center'}}>
        <Text style={styles.dollar}>
          {labelDataType === 'Month' ? value1 + ' months' : `$ ${value1}`}
        </Text>
      </View>
    </View>
  );
};

PriceRange.defaultProps = {
  disableRange: true,
  min: 0,
  max: 5,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    marginTop: '5%',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors?.skeletonHighlight,

    ...BORDERRADIUS,
  },
  dollar: {
    color: Colors?.white,

    fontSize: responsiveFontSize(3),
  },
  textInput: {
    fontSize: responsiveFontSize(1.3),
    color: Colors?.primaryButton,
    width: responsiveWidth(15),
    textAlign: 'right',
    paddingRight: responsiveWidth(2),
  },
  slider: {
    paddingHorizontal: '10%',
  },
  priceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
});

export default PriceRange;
