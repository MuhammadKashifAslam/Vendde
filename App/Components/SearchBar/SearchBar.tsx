import React from 'react';
//eslint-disable-next-line
import {StyleSheet, View, ViewStyle, StyleProp, TextStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Searchw} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import TextInput from '../TextInputCustom/TextInput';

export interface Props {
  style?: StyleProp<ViewStyle>;
  placeholder: string;
  placeholderTextColor?: string;
  onChangeText(text: string): void;
  searchIconColor?: string;
  contentContainerStyle?: StyleProp<ViewStyle>;
  textInputContainer?: StyleProp<ViewStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  value: any;
  withIcon?: boolean;
  setFocus?: any;
  IconHeight?: StyleProp<ViewStyle>;
  IconWidth?: StyleProp<ViewStyle>;
}

const SearchBar: React.FC<Props> = ({
  style,
  placeholder,
  placeholderTextColor,
  onChangeText,
  textInputStyle,
  value,
  textInputContainer,
  withIcon,
  setFocus,
  searchIconColor,
  IconHeight,
  IconWidth,
}) => {
  return (
    <View style={[styles.textInputContainer, style]}>
      {withIcon ? (
        <Searchw
          height={IconHeight ? IconHeight : FONT_SIZE.x2Large}
          width={IconWidth ? IconWidth : FONT_SIZE.x2Large}
          fill={searchIconColor ? searchIconColor : Colors.white}
        />
      ) : null}
      <TextInput
        onFocus={setFocus && setFocus}
        onBlur={setFocus && false}
        placeholder={placeholder}
        containerStyle={(styles.textInputContainer, textInputContainer)}
        placeholderTextColor={placeholderTextColor}
        onChangeText={onChangeText}
        style={[
          styles.textInput,
          textInputStyle,
          withIcon && styles.paddingLeft,
        ]}
        value={value}
      />
    </View>
  );
};

SearchBar.defaultProps = {
  style: {},
  placeholder: 'Enter Text',
  placeholderTextColor: Colors.lightText,
  onChangeText: () => {},
  contentContainerStyle: {},
  textInputStyle: {},
  searchIconColor: Colors.lightText,
};

const styles = StyleSheet.create({
  textInputContainer: {
    justifyContent: 'space-between',
    paddingHorizontal: '2%',
    flexDirection: 'row',
    width: '98%',
    alignItems: 'center',
    alignSelf: 'center',
    height: responsiveFontSize(6),
    ...BORDERRADIUS,
    marginTop: '5%',
    marginBottom: '2%',
    backgroundColor: Colors?.black,
  },

  textInput: {
    color: Colors.lightText,
    fontFamily: Fonts.light,
    padding: 0,
    fontSize: FONT_SIZE?.small,
    flex: 1,
    borderRadius: 5,
    margin: 0,
    paddingLeft: responsiveWidth(1),
  },
  paddingLeft: {
    marginLeft: '3%',
  },
});

export default SearchBar;
