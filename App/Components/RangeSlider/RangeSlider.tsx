import React, {useCallback} from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RngSlider from 'rn-range-slider';
import {Fonts, Colors} from '../../Themes';

import {getCommaSeparatedValue} from '../../Utilities';
import Notch from './itsComponents/Notch';
import Rail from './itsComponents/Rail';
import Thumb from './itsComponents/Thumb';

export interface Props {
  selectedRailColor?: string;
  unSelectedRailColor?: string;
  size?: number;
  labelType?: 'withoutLabels' | 'All label' | 'only Extreme' | 'Strings';
  min?: number;
  max?: number;
  step?: number;
  style?: StyleProp<ViewStyle>;
  disableRange?: boolean;
  onValueChange?(low: number, high: number): void;
  labelDataType?: 'Number' | 'Mileage' | 'Price';
  low?: number;
  high?: number;
  includeLastValue?: boolean;
  linearGradient?: boolean;
  disabled?: boolean;
  stringLabels?: any;
  onTouchEnd?(): void;
  onTouchStart?(): void;
  isAddPlusWithMax?: boolean;
}
const RangeSlider: React.FC<Props> = ({
  selectedRailColor,
  unSelectedRailColor,
  size,
  labelType,
  disableRange,
  min,
  max,
  step,
  style,
  low,
  high,
  stringLabels,
  includeLastValue,
  onValueChange,
  labelDataType,
  linearGradient,
  onTouchEnd,
  onTouchStart,
  disabled,
  isAddPlusWithMax,
}) => {
  const renderThumb = useCallback(
    () => (
      <Thumb
        color={selectedRailColor}
        linearGradient={linearGradient}
        size={size}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const renderRail = useCallback(
    () => (
      <Rail color={unSelectedRailColor || Colors.optionsView} size={size} />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const renderRailSelected = useCallback(
    () => (
      <Rail
        linearGradient={linearGradient}
        color={selectedRailColor || Colors.primaryButton}
        selected
        size={size}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const renderLabel = useCallback(() => <></>, []);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const renderNotch = useCallback(() => <Notch size={size} />, []);
  const handleValueChange = useCallback((low, high) => {
    onValueChange(low, high);
  }, []);

  const getValue = (val: any) => {
    let number = getCommaSeparatedValue(val);
    if (number) {
      return number;
    } else {
      return 0;
    }
  };

  return (
    <View style={[styles.rangeSliderWrapper, style]}>
      <View onTouchEnd={onTouchEnd} onTouchStart={onTouchStart}>
        <RngSlider
          disabled={disabled}
          style={[styles.slider]}
          min={min}
          {...(low ? {low: low} : null)}
          {...(high ? {high: high} : null)}
          max={includeLastValue ? max : max - 1}
          step={step}
          floatingLabel
          disableRange={disableRange}
          renderThumb={renderThumb}
          renderRail={renderRail}
          renderRailSelected={renderRailSelected}
          renderLabel={renderLabel}
          renderNotch={renderNotch}
          onValueChanged={handleValueChange}
        />
      </View>
      {labelType === 'All label' ? (
        <View style={styles.textWrapper}>
          {new Array(max).fill(0).map((item, index) => (
            <Text style={styles.bottomNumber}>{index + 1}</Text>
          ))}
        </View>
      ) : labelType === 'only Extreme' ? (
        <View style={styles.textWrapper}>
          <Text style={styles.bottomNumber}>
            {labelDataType === 'Price'
              ? '$ ' + getValue(min)
              : labelDataType === 'Mileage'
              ? getValue(min)
              : min}
          </Text>
          <Text style={styles.bottomNumber}>
            {labelDataType === 'Price'
              ? '$ ' + getValue(max)
              : labelDataType === 'Mileage'
              ? getValue(max)
              : isAddPlusWithMax
              ? getCommaSeparatedValue(max) + '+'
              : max}
          </Text>
        </View>
      ) : labelType === 'Strings' ? (
        <View style={styles.textWrapper}>
          {stringLabels.map((item: any) => (
            <Text style={styles.bottomLabel}>{item}</Text>
          ))}
        </View>
      ) : null}
    </View>
  );
};

RangeSlider.defaultProps = {
  size: responsiveFontSize(3),
  min: 0,
  step: 1,
  max: 6,

  labelType: 'All label',
};

let styles = StyleSheet.create({
  slider: {
    width: '100%',
    alignSelf: 'center',
  },
  textWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '96%',
    alignSelf: 'center',
    paddingHorizontal: responsiveFontSize(1),
    justifyContent: 'space-between',
  },
  bottomNumber: {
    color: 'white',
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.regular,
  },
  bottomLabel: {
    color: 'white',
    textTransform: 'uppercase',
    fontFamily: Fonts.light,
    fontSize: responsiveFontSize(1.5),
  },
  rangeSliderWrapper: {
    paddingVertical: '8%',
    overflow: 'hidden',
    width: '96%',
    alignSelf: 'center',
  },
});

const MemodFuncComponent = React.memo(RangeSlider);
export default MemodFuncComponent;
