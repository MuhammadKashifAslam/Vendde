import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity as RNTouchableOpacity,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GradientButton, TextInput} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
  PICKER_STYLE,
} from '../../Themes/Helpers';

interface Props {
  title?: string;
  onItemPressed?(item: any): void;
  options?: any;
  style?: StyleProp<ViewStyle>;
  onChangeText?(value: string): void;
  value?: string;
  selectedUnit?: string;
}

const PickerWithCheckBox: React.FC<Props> = ({
  title,
  onItemPressed,
  options,
  style,
  onChangeText,
  value,
  selectedUnit,
}) => {
  const [selectedOption, setselectedOption] = useState('');

  const onOptionPressed = (option) => {
    setselectedOption(option);
    onItemPressed(option);
  };

  useEffect(() => {
    setselectedOption(selectedUnit);
  }, [selectedUnit]);

  const getOptions = () => {
    return (
      <View style={styles.optionsWrapper}>
        <TextInput
          style={styles.textInput}
          onChangeText={onChangeText}
          keyboardType={'number-pad'}
          placeholder={'Enter'}
          placeholderTextColor={Colors.placeHolder}
          value={value}
        />
        <View style={styles.buttonWrapper}>
          {options.map((item, index) => {
            return (
              <GradientButton
                notSelectedPrimary={selectedOption === item ? false : true}
                onPress={() => onOptionPressed(item)}
                style={[
                  selectedOption === item
                    ? styles.optionsButton
                    : styles?.notSelectedButton,
                ]}
                title={item}
              />

              // <TouchableOpacity
              //   key={index}
              //   style={[
              //     styles.optionsButton,
              //     selectedOption === item ? styles.selectedOptionButton : null,
              //   ]}
              //   onPress={() => {
              //     onOptionPressed(item);
              //   }}>
              //   <Text style={styles.optionsButtonText}>{item}</Text>
              // </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      <RNTouchableOpacity style={styles.optionsView} disabled>
        {getOptions()}
      </RNTouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    width: '100%',
    marginVertical: responsiveHeight(0.2),
    marginTop: '2.5%',
  },
  titleContainer: {
    flex: 1,
    ...BORDERRADIUS,
    height: '100%',
    justifyContent: 'center',
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    textTransform: 'capitalize',
    marginLeft: responsiveWidth(2),
    marginBottom: '1%',
  },
  optionsView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(0.5),
    justifyContent: 'space-between',
    ...BORDERRADIUS,
    overflow: 'hidden',
    height: PICKER_STYLE.height,
  },
  optionsWrapper: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: responsiveHeight(0.1),
  },
  buttonWrapper: {
    flexDirection: 'row',
    overflow: 'hidden',
    ...BORDERRADIUSNew,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: responsiveWidth(40),
    ...PICKERBORDERRADIUS,
  },
  notSelectedButton: {
    width: responsiveWidth(19.9),
    alignItems: 'center',
    justifyContent: 'center',
    height: PICKER_STYLE.height,
    borderRadius: responsiveFontSize(0),
    backgroundColor: Colors?.newNotSelectedPrimary,
  },
  optionsButton: {
    width: responsiveWidth(19.9),
    alignItems: 'center',
    justifyContent: 'center',
    height: PICKER_STYLE.height,

    borderRadius: responsiveFontSize(0),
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
  selectedOptionText: {
    color: Colors.darkText,

    flex: 1,
    textAlign: 'right',
    paddingRight: '5%',
  },
  textInput: {
    width: responsiveWidth(51.3),
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts?.bold,
    color: Colors.darkText,
    backgroundColor: Colors.pickerNewColor,
    borderColor: Colors.optionsView,
    borderWidth: responsiveHeight(0.15),
    height: '99.8%',
    ...PICKERBORDERRADIUS,
  },
});

export default PickerWithCheckBox;
