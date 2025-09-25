import React, {forwardRef} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import TextInputMask from 'react-native-text-input-mask';
import {FONT_SIZE, SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {
  addDollar,
  addPercentage,
  capitalizeFirstLertter,
} from '../../Utilities';

//import {Ionicons} from '../../constants/icons';

export interface Props extends TextInputProps {
  style?: StyleProp<ViewStyle>;
  lableTextStyle?: StyleProp<TextStyle>;
  mask?: string;
  value?: string;
  onChangeText?(text: any): void;
  onChangeTextWithoutFormat?(text: any): void;
  ref?: any;
  onPressIn?: any;
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  placeholder?: string;
  maxLength?: number;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  type?: 'PriceInput' | 'PercentageInput' | 'Default';
  onSubmitEditing?(): void;
  multiline?: boolean;
  isCarFaxCapital?: any;
  placeholderTextColor?: string;
}

const TextInput = forwardRef<RNTextInput, Props>(
  (
    {
      style,
      editable,
      mask,
      onChangeText,
      onChangeTextWithoutFormat,
      onPressIn,
      value,
      title,
      disabled,
      titleStyle,
      containerStyle,
      placeholder,
      maxLength,
      autoCapitalize,
      type,
      onSubmitEditing,
      multiline,
      isCarFaxCapital,
      placeholderTextColor,
      ...restProps
    },
    ref
  ) => {
    const titleComponent = () => {
      return title ? (
        <Text style={[styles.title, titleStyle]}>
          {isCarFaxCapital ? title : capitalizeFirstLertter(title)}
        </Text>
      ) : null;
    };
    const textChange = (formatted, extracted) => {
      onChangeTextWithoutFormat ? onChangeTextWithoutFormat(extracted) : null;
      onChangeText(formatted);
    };

    const getDisabledStyle = (isText) => {
      let disableStyle = {};

      if (Array.isArray(style)) {
        disableStyle = StyleSheet.flatten(style);
      } else {
        disableStyle = style;
      }

      if (isText) {
        let textStyle = {};

        textStyle.fontSize = disableStyle?.fontSize;
        textStyle.fontFamily = disableStyle?.fontFamily;
        textStyle.color = placeholderTextColor || disableStyle?.color;
        textStyle.textTransform = disableStyle?.textTransform;

        return textStyle;
      }

      if (disableStyle?.height) {
        delete disableStyle.height;
      }

      return disableStyle;
    };

    return mask ? (
      <View style={[containerStyle]}>
        {titleComponent()}
        <TextInputMask
          style={[styles.textInput, style]}
          {...restProps}
          onPressIn={onPressIn}
          maxLength={maxLength}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          editable={editable}
          onChangeText={textChange}
          {...(mask ? {mask} : null)}
        />
      </View>
    ) : (
      <View style={[containerStyle]}>
        {titleComponent()}
        {disabled ? (
          <View
            style={[
              styles.textInput,
              getDisabledStyle(),
              styles.disableTextInput,
              style,
            ]}>
            <Text style={[getDisabledStyle(1), styles.disableText]}>
              {type === 'PriceInput'
                ? addDollar(value || placeholder)
                : type === 'PercentageInput'
                ? addPercentage(value || placeholder)
                : value || placeholder}
            </Text>
          </View>
        ) : (
          <RNTextInput
            style={[styles.textInput, style]}
            {...restProps}
            placeholder={placeholder}
            value={
              type === 'PriceInput'
                ? addDollar(value)
                : type === 'PercentageInput'
                ? addPercentage(value)
                : value
            }
            autoCapitalize={autoCapitalize}
            onChangeText={onChangeText}
            editable={editable}
            maxLength={maxLength}
            placeholderTextColor={placeholderTextColor}
            multiline={multiline}
            {...{ref}}
            {...{onSubmitEditing}}
          />
        )}
      </View>
    );
  }
);
TextInput.defaultProps = {
  placeholderTextColor: Colors.darkText,
  returnKeyType: 'done',
  ref: null,
  maxLength: 70,
  autoCapitalize: 'sentences',
};

const styles = StyleSheet.create({
  textInput: {
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.7),
    color: Colors.darkText,
    height: SIZE.medium,
    paddingHorizontal: '4%',
  },
  placeholderText: {
    color: Colors.placeHolder,
  },
  disableTextInput: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  disableText: {
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    color: Colors.darkText,
    paddingVertical: responsiveHeight(0.8),
  },
});

export default TextInput;
