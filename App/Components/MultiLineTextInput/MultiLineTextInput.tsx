import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {capitalizeFirstLertter} from '../../Utilities';
import TextInput from '../TextInputCustom/TextInput';

export interface Props extends TextInputProps {
  value: string;
  onChangeText?(text: string): void;
  heading?: string;
  placeHolderText?: string;
  showLength?: boolean;
  maxLength?: number;
  style?: StyleProp<ViewStyle>;
  containerStyle?: any;
  headingStyle?: StyleProp<TextStyle>;
  textInputStyle?: StyleProp<TextStyle>;
  lengthTextStyle?: StyleProp<TextStyle>;
  editable?: boolean;
  optional?: boolean;
  placeholderTextColor?: string;
  onBlur?: any;
  titleStyle?: StyleProp<TextStyle>;
}

const MultiLineTextInput: React.FC<Props> = ({
  value,
  onChangeText,
  containerStyle,
  heading,
  placeHolderText,
  showLength,
  onBlur,
  maxLength,
  style,
  headingStyle,
  textInputStyle,
  lengthTextStyle,
  editable,
  optional,
  placeholderTextColor,
  titleStyle,
  ...restProps
}) => {
  const [textLength, settextLength] = useState(0);
  const [val, setVal] = useState(value);
  useEffect(() => {
    if (!value) {
      setVal('');
      settextLength(0);
    } else {
      setVal(value);
      settextLength(value?.length);
    }
  }, [value]);
  return (
    <View style={[styles.container, style]}>
      {/* {heading ? (
        <Text style={[styles.heading, headingStyle]}>
          {capitalizeFirstLertter(heading)}
          {optional ? <Text style={styles.optional}> Optional</Text> : ''}
        </Text>
      ) : null} */}

      <View style={[styles.textInputContainer, containerStyle]}>
        {editable ? (
          <TextInput
            {...restProps}
            title={heading}
            maxLength={maxLength}
            onBlur={() => onBlur && onBlur(val)}
            editable={editable}
            containerStyle={[styles.textInputContainer, containerStyle]}
            returnKeyType={'default'}
            style={[styles.orderMessage, textInputStyle]}
            placeholder={placeHolderText}
            placeholderTextColor={placeholderTextColor || Colors.placeHolder}
            multiline={true}
            titleStyle={titleStyle && titleStyle}
            {...(maxLength
              ? {
                  maxLength: maxLength,
                }
              : null)}
            numberOfLines={5}
            value={val}
            onChangeText={async (text) => {
              setVal(text);
              if (maxLength) {
                if (text.length < maxLength + 1) {
                  settextLength(text.length);
                  onChangeText(text);
                }
                return;
              }
              settextLength(text.length);
              onChangeText(text);
            }}
          />
        ) : (
          <Text style={[styles.orderMessage, textInputStyle]}>{value}</Text>
        )}

        {showLength ? (
          !editable ? null : (
            <Text
              style={[
                styles.orderMessageTextLength,
                textLength === maxLength && styles.maxLength,
                lengthTextStyle,
              ]}>
              {textLength ? textLength : 0}/{maxLength}
            </Text>
          )
        ) : null}
      </View>
    </View>
  );
};

MultiLineTextInput.defaultProps = {
  value: '',
  onChangeText: () => {},
  showLength: true,
  maxLength: 5000,
  style: {},
  headingStyle: {},
  textInputStyle: {},
  lengthTextStyle: {},
  editable: true,
};

const styles = StyleSheet.create({
  container: {width: '100%'},
  heading: {
    alignSelf: 'flex-start',

    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.small,
    color: Colors.darkText,
  },
  optional: {color: '#696969'},
  textInputContainer: {
    width: '100%',
    paddingVertical: '1%',
    minHeight: responsiveHeight(30),
  },
  orderMessage: {
    paddingLeft: responsiveWidth(3),
    paddingTop: '3%',
    paddingBottom: '4%',
    textAlignVertical: 'top',
    flex: 1,
    borderColor: 'grey',
    borderWidth: 0.5,
    ...BORDERRADIUS,
    backgroundColor: 'transparent',
    fontSize: FONT_SIZE.medium,
    width: '100%',
  },
  maxLength: {color: '#fc4445'},

  orderMessageTextLength: {
    fontSize: FONT_SIZE.extraSmall,
    alignSelf: 'flex-end',
    marginRight: '2%',
    color: Colors.darkText,
  },
});

export default MultiLineTextInput;
