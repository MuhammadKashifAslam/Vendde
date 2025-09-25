import React, {useEffect, useRef, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, Standards} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {onNumberChange} from '../../Utilities';
import TextInput from '../TextInputCustom/TextInput';
import MiddleText from '../MiddleText/MiddleText';

export interface Props {
  style?: StyleProp<ViewStyle>;
  onMilageChange(milage: any): void;
  onMilageUnitChange(milageUnit: any): void;
  disabled?: boolean;
  defaultMileage: number | string;
  defaultMileageUnit: string;
}

const MilagePicker: React.FC<Props> = ({
  style,
  onMilageChange,
  onMilageUnitChange,
  disabled,
  defaultMileage,
  defaultMileageUnit,
}) => {
  const [milage, setmilage] = useState('');
  const [selectedOption, setselectedOption] = useState('KMS');
  const onChangeMilage = (text:any) => {
    let m = onNumberChange(text, setmilage, Standards.milage);
    onMilageChange(m);
  };
  const options = useRef(['KMS', 'MI']);
  const onOptionPressed = (option:any) => {
    setselectedOption(option);
    onMilageUnitChange(option);
  };

  useEffect(() => {
    if (defaultMileage) {
      setmilage(defaultMileage + '');
    } else {
      setmilage(milage || '');
    }

    if (defaultMileageUnit) {
      setselectedOption(defaultMileageUnit);
    } else {
      setselectedOption(selectedOption);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultMileage, defaultMileageUnit]);

  return (
    <View style={[style]}>
      <MiddleText
        style={styles.title}
        text={'Current Mileage'}
        left
        size={1.77}
        isBold
      />
      <View style={styles.container}>
        <TextInput
          editable={!disabled}
          containerStyle={styles.textInputContainer}
          style={styles.textInput}
          onChangeText={onChangeMilage}
          keyboardType={'number-pad'}
          placeholder={'Current Mileage'}
          placeholderTextColor={Colors.placeHolder}
          value={milage}
        />
        <View style={styles.buttonWrapper}>
          {options.current.map((item, index) => {
            return (
              <TouchableOpacity
                disabled={disabled}
                key={index}
                style={[
                  styles.optionsButton,

                  selectedOption === item ? styles.selectedOptionButton : null,
                ]}
                onPress={() => {
                  onOptionPressed(item);
                }}>
                <Text style={styles.optionsButtonText}>{item}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    overflow: 'hidden',
    height: responsiveHeight(6),
  },

  buttonWrapper: {
    flexDirection: 'row',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: responsiveWidth(40),
    height: '100%',
    marginLeft: responsiveWidth(0.5),
  },
  optionsButton: {
    width: responsiveWidth(19.9),
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    backgroundColor: Colors.optionsView,
  },

  optionsButtonText: {
    color: Colors.darkText,
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },

  selectedOptionButton: {
    backgroundColor: Colors.primaryButton,
  },

  textInputContainer: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.optionsView,
    borderWidth: StyleSheet.hairlineWidth,

    flex: 1,
    ...BORDERRADIUS,
  },
  textInput: {
    fontSize: FONT_SIZE.small,
    color: Colors.darkText,
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.optionsView,
    borderWidth: StyleSheet.hairlineWidth,
    height: '99.8%',
    flex: 1,
    ...BORDERRADIUS,
  },
  title: {
    marginVertical: '3%',
  },
});

export default MilagePicker;
