import React, {useRef, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {RangeSlider, TextInput} from '../../../../Components';
import {FONT_SIZE, Toast_Types} from '../../../../Constants';
import {Fonts, Colors} from '../../../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew, ROW} from '../../../../Themes/Helpers';

import {
  onNumberChange,
  onSliderNumberChange,
  getCommaSeparatedValue,
  catchError,
} from '../../../../Utilities';

const TEXT_INPUT_HEIGHT = responsiveHeight(5.5); //According to new design change to 5.5
export interface Props {
  onValueChange?(low: number, high: number): void;
  selectedRailColor?: string;
  unSelectedRailColor?: string;
  size?: number;
  labelType?: 'withoutLabels' | 'All label' | 'only Extreme';
  min?: number;
  max?: number;
  step?: number;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  topViewStyle?: StyleProp<ViewStyle>;
  disableRange?: boolean;
  label?: string;
  showBothRange?: boolean;
  textInputViewStyle?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  customText?: string;
  labelDataType?: 'Number' | 'Mileage' | 'Price';
  low?: number;
  high?: number;
  includeLastValue?: boolean;
  defaultValue?: number;
  defaultValue2?: number;
  type: 'PriceInput' | 'Default';
  disabled?: boolean;
  commaSeperatedTextInput: boolean;
  disabledTextInput?: boolean;
  isAddPlusWithMax?: boolean;
  labelStyle?: StyleProp<ViewStyle>;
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
  low,
  high,
  includeLastValue,
  containerStyle,
  topViewStyle,
  defaultValue,
  defaultValue2,
  type,
  disabled,
  commaSeperatedTextInput,
  disabledTextInput,
  isAddPlusWithMax,
  labelStyle,
}) => {
  const [value1, setvalue1] = useState(defaultValue + '' || '0');
  const [value2, setvalue2] = useState(defaultValue2 + '' || '0');
  const valueChangedBySlider = useRef(true);

  const priceInput = (
    value: string,
    setValue: {
      (value: React.SetStateAction<string>): void;
      (value: React.SetStateAction<string>): void;
      (value: React.SetStateAction<string>): void;
    },
    field: string
  ) => {
    const onChange = (text: string | number) => {
      text = text?.replace(/,/gi, '');
      //text = text?.replace(/^0+/, '');
      valueChangedBySlider.current = false;
      if (!text) {
        setvalue2('');
        if (field === 'val1') {
          onValueChange(0, value2);
        } else {
          onValueChange(value1, 0);
        }

        return;
      }

      // const parsedText = parseInt(text)
      // if (parsedText<=min) {
      //      __DEV__&&    console.log(JSON.stringify('low',null,8))
      // }

      if (field === 'val1') {
        text >= min && onValueChange(text, value2);

        onNumberChange(text, setvalue1);
      } else {
        text <= max && onValueChange(value1, text);

        onNumberChange(text, setvalue2);
      }
      onSliderNumberChange(text, setValue);
    };

    // const changeValue = (currentValue, value, setValue) => {
    //   onValueChange(currentValue, value);
    //   onNumberChange(value, setValue);
    //   //onSliderNumberChange(value, setValue);
    // };

    return (
      <View
        style={[
          styles.claimAmmount,
          textInputViewStyle,
          labelDataType === 'Price' && styles.border,
        ]}>
        {labelDataType === 'Price' ? (
          <Text style={styles.dollar}>$ </Text>
        ) : null}

        <TextInput
          disabled={disabled || disabledTextInput}
          style={[
            styles.textInput,
            textInputStyle,
            (labelDataType === 'Price' && styles.withoutBorder) ||
              styles.border,
            (disabled
              ? 0 + ''
              : commaSeperatedTextInput
              ? getCommaSeparatedValue(value)
              : value + ''
            ).length >= 7
              ? {textAlign: 'right'}
              : null,
          ]}
          type={type}
          onChangeText={onChange}
          keyboardType={'numeric'}
          numberOfLines={1}
          value={
            disabled
              ? 0 + ''
              : commaSeperatedTextInput
              ? getCommaSeparatedValue(value)
              : value + ''
          }
        />
      </View>
    );
  };

  const changeValue = (low, high) => {
    if (!disableRange) {
      if (!valueChangedBySlider.current) {
        return;
      }
      setvalue1(low);
      setvalue2(high);
      valueChangedBySlider.current = true;
    } else {
      setvalue2(low);
      setvalue1(low);
    }
  };

  const onTouchEnd = () => {
    onValueChange(value1, value2);
  };

  const onTouchStart = () => {
    valueChangedBySlider.current = true;
  };

  return (
    <View
      style={[
        styles.container,
        containerStyle,
        disabled ? {opacity: 0.5} : {},
      ]}>
      <View style={[styles.row, topViewStyle]}>
        <Text style={[styles.headingText, labelStyle]}>{label}</Text>

        {customText ? (
          <Text style={styles.headingText}> {value2 + ' ' + customText}</Text>
        ) : (
          <View style={styles.priceWrapper}>
            {showBothRange ? (
              <>
                {priceInput(value1, setvalue1, 'val1')}
                <View style={styles?.horizentalLine} />
                {priceInput(value2, setvalue2, 'val2')}
              </>
            ) : (
              priceInput(value2, setvalue1, 'val2')
            )}
          </View>
        )}
      </View>

      <RangeSlider
        disabled={disabled}
        disableRange={disableRange}
        style={[style, styles.rangeSlider]}
        max={max}
        min={min}
        onTouchEnd={onTouchEnd}
        {...(isAddPlusWithMax ? {isAddPlusWithMax: true} : null)}
        onTouchStart={onTouchStart}
        {...(includeLastValue ? {includeLastValue: includeLastValue} : null)}
        {...(step ? {step: step} : null)}
        // {...(low ? {low: low} : value1)}
        // {...(high ? {high: high} : value2)}
        selectedRailColor={selectedRailColor}
        unSelectedRailColor={unSelectedRailColor}
        low={low ? low : parseInt(value1)}
        high={high ? high : parseInt(value2)}
        labelDataType={labelDataType}
        labelType={labelType}
        size={size}
        onValueChange={changeValue}
      />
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
    paddingTop: '5%',
  },
  rangeSlider: {zIndex: 2},
  row: {
    ...ROW,
    paddingHorizontal: '2%',
    width: '96%',
    alignSelf: 'center',
  },

  headingText: {
    color: Colors?.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    paddingVertical: '4%',
    textTransform: 'capitalize',
  },
  claimAmmount: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: Colors?.skeletonHighlight,
    zIndex: 1,
    ...BORDERRADIUSNew,
    backgroundColor: Colors.primary,
  },
  dollar: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.bold,
    paddingLeft: responsiveWidth(1),
  },
  textInput: {
    fontSize: FONT_SIZE.small,
    color: Colors.white,
    fontFamily: Fonts.bold,
    textAlign: 'center',
    width: responsiveWidth(20),
    paddingRight: responsiveWidth(3),
    height: TEXT_INPUT_HEIGHT,
  },
  border: {
    // height: TEXT_INPUT_HEIGHT,
    paddingVertical: responsiveHeight(0.2),
    ...BORDERRADIUSNew,
    width: responsiveWidth(27),
    paddingHorizontal: '5%',
    // backgroundColor: Colors.primaryLight,shahzeb
  },
  withoutBorder: {
    height: TEXT_INPUT_HEIGHT,
    borderColor: Colors.optionsView,
    ...BORDERRADIUSNew,
    paddingHorizontal: '5%',
  },
  slider: {
    paddingHorizontal: '10%',
  },

  priceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '66%',
    justifyContent: 'flex-end',
    paddingRight: responsiveWidth(1),
  },
  horizentalLine: {
    height: responsiveHeight(0.15),
    backgroundColor: Colors?.white,
    marginHorizontal: responsiveWidth(1),
    width: responsiveWidth(2),
  },
});

export default PriceRange;
