import React, {useEffect} from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SelectDropdown from 'react-native-select-dropdown';
import {FONT_SIZE, IOS} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import ArrowButton from '../ArrowButton/ArrowButton';
export interface Props {
  headingStyle?: any;
  style?: any;
  buttonTextStyle?: any;
  value?: any;
  options?: any;
  onOptionSelect?: any;
  title?: any;
  disabled?: any;
  containerStyle?: StyleProp<ViewStyle>;
  rowStyle?: StyleProp<ViewStyle>;
  titleContainerStyle?: StyleProp<ViewStyle>;
  dropDownViewStyle?: StyleProp<ViewStyle>;
  type?: any;
}
const Picker: React.FC<Props> = ({
  headingStyle,
  style,
  buttonTextStyle,
  value,
  options,
  onOptionSelect,
  title,
  disabled,
  rowStyle,
  containerStyle,
  titleContainerStyle,
  dropDownViewStyle,
  type,
}) => {
  let buttonStyle =
    style && Object.keys(style)[0] === '0' ? {...style[0]} : style;
  let textStyle =
    buttonTextStyle && Object.keys(buttonTextStyle)[0] === '0'
      ? {...buttonTextStyle[0]}
      : buttonTextStyle;
  let dropDownViewStyleLocal =
    dropDownViewStyle && Object.keys(dropDownViewStyle)[0] === '0'
      ? {...dropDownViewStyle[0]}
      : dropDownViewStyle;

  return (
    <View
      style={[
        {...(type === 'pipeline' ? styles.containerPre : styles.container)},

        // {opacity: disabled ? 0.7 : 1},
        containerStyle,
      ]}>
      {title ? (
        <View style={[styles.titleContainer, titleContainerStyle]}>
          <Text
            style={[
              {...(type === 'pipeline' ? styles.textPre : styles.title)},
              headingStyle,
            ]}>
            {title}
          </Text>
        </View>
      ) : null}
      <SelectDropdown
        disabled={disabled}
        data={options}
        onSelect={(selectedItem) => {
          onOptionSelect(selectedItem);
        }}
        defaultValue={value}
        defaultButtonText={value ? value : ' '}
        buttonStyle={{
          ...(type === 'pipeline' ? styles.buttonPre : styles.button),
          ...buttonStyle,
          opacity: disabled ? 0.7 : 1,
        }}
        buttonTextStyle={{...styles.buttonText, ...textStyle}}
        disableAutoScroll={true}
        buttonTextAfterSelection={(selectedItem, index) => {
          return selectedItem.name ? selectedItem?.name : selectedItem; //TODO:chamge it to value it is not working in addresses field settings
        }}
        renderDropdownIcon={() => (
          <ArrowButton color={Colors.white} type={'down'} />
        )}
        dropdownStyle={{...styles.dropDownView, ...dropDownViewStyleLocal}}
        rowStyle={[styles.rowStyle, rowStyle]}
        rowTextStyle={styles.rowTextStyle}
        dropdownOverlayColor={'transparent'}
        rowTextForSelection={(item, index) => {
          return item.name ? item.name : item;
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(90),
    marginTop: responsiveHeight(1),
    alignSelf: 'center',
  },
  containerPre: {
    flexDirection: 'row',
  },
  button: {
    ...BORDERRADIUSNew,
    alignSelf: 'flex-start',
    backgroundColor: '#59585D',
    flex: 1,
    width: responsiveWidth(90),
    height: responsiveHeight(5),
  },
  buttonPre: {
    ...BORDERRADIUS,
    alignSelf: 'flex-start',
    backgroundColor: Colors.optionsView,
    flex: 1,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  titleContainer: {},
  titleContainerPre: {
    ...BORDERRADIUS,
    justifyContent: 'center',
    flex: 1,
    padding: responsiveFontSize(1),
    backgroundColor: Colors.primaryBorderColor,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  dropDownView: {
    marginTop: IOS ? 0 : responsiveHeight(-4),
    backgroundColor: Colors.primary,
  },
  title: {
    color: Colors.darkText,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    paddingVertical: responsiveHeight(0.8),
  },
  textPre: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
  },
  icon: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  buttonText: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
  },
  rowStyle: {
    borderColor: Colors.primaryBorderColor,
    height: responsiveHeight(5),

    flex: 1,
  },
  rowTextStyle: {
    color: Colors.white,
    textAlign: 'left',
    paddingLeft: responsiveWidth(4),
    fontSize: FONT_SIZE.medium,
  },
});

export default Picker;
//Don't remove this line /// For Picker Library ,{ color: item.name === buttonTextAfterSelection(selectedItem, index) ? '#8A55D3' : 'white' }
