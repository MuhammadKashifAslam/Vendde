import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '..';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {CloseEye, ErrorOutLine, Eye} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

export default function InputField({
  value,
  editable,
  multiline,
  maxLength,
  placeholder,
  onChangeText,
  keyboardType,
  blurOnSubmit,
  returnKeyType,
  containerStyle,
  onSubmitEditing,
  secureTextEntry,
  customInputStyle,
  selectTextOnFocus,
  placeholderTextColor,
  type,
  error,
  success,
  placeholderTextSize,
  title,
  mask,
  validationContainerStyle,
  titleStyle,
}) {
  const [Showpassword, setShowpassword] = useState(true);

  const titleComponent = () => {
    return title ? (
      <Text style={[styles.title, titleStyle]}>{title}</Text>
    ) : null;
  };

  return type === 'validation' ? (
    <View>
      <View style={[(styles.container, containerStyle)]}>
        {titleComponent()}
        <View
          style={[
            styles.containerStyle,
            styles.validationContainerStyle,
            validationContainerStyle,
          ]}>
          <TextInput
            placeholderTextColor={
              placeholderTextColor ? placeholderTextColor : '#8B8B8B'
            }
            containerStyle={styles.textInputContainerStyle}
            style={[styles.inputStyle, customInputStyle]}
            selectTextOnFocus={selectTextOnFocus}
            underlineColorAndroid={'transparent'}
            onSubmitEditing={onSubmitEditing}
            secureTextEntry={secureTextEntry ? Showpassword : secureTextEntry}
            returnKeyType={returnKeyType}
            keyboardType={keyboardType}
            blurOnSubmit={blurOnSubmit}
            onChangeText={onChangeText}
            placeholder={placeholder}
            maxLength={maxLength}
            editable={editable}
            value={value}
            multiline={multiline}
          />

          {secureTextEntry && value ? (
            <TouchableOpacity onPress={() => setShowpassword((p) => !p)}>
              {Showpassword ? (
                // <Text style={{color: '#B8A0FC', marginRight: '1%'}}>Show</Text>
                <View style={{marginRight: '1%'}}>
                  <Eye width={ICON_SIZE.sm} height={ICON_SIZE.sm} />
                </View>
              ) : (
                <View style={{marginRight: '1%'}}>
                  <CloseEye
                    width={ICON_SIZE.sm}
                    height={ICON_SIZE.sm}
                    color={'#bababa'}
                  />
                </View>
              )}
            </TouchableOpacity>
          ) : null}
          {error && !value ? (
            <ErrorOutLine width={ICON_SIZE.sm} height={ICON_SIZE.sm} />
          ) : // <Success width={20} height={20} />
          null}
          {/* {success ? <Success width={20} height={20} /> : null} */}
        </View>
      </View>
      {error ? (
        <Text
          style={{
            color: '#FF4E4E',
            marginBottom: '3%',
            marginLeft: '3%',
            fontSize: 13,
          }}>
          {error}
        </Text>
      ) : null}
    </View>
  ) : (
    <View style={(styles.container, containerStyle)}>
      <View style={[styles.containerStyle]}>
        <TextInput
          placeholderTextColor={
            placeholderTextColor ? placeholderTextColor : '#8B8B8B'
          }
          style={[styles.inputStyle, customInputStyle, placeholderTextSize]}
          selectTextOnFocus={selectTextOnFocus}
          underlineColorAndroid={'transparent'}
          onSubmitEditing={onSubmitEditing}
          secureTextEntry={secureTextEntry}
          returnKeyType={returnKeyType}
          keyboardType={keyboardType}
          blurOnSubmit={blurOnSubmit}
          onChangeText={onChangeText}
          placeholder={placeholder}
          maxLength={maxLength}
          editable={editable}
          value={value}
          multiline={multiline}
          // {...(mask ? {mask} : null)}
          mask={mask}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
    color: Colors.darkText,
    paddingVertical: responsiveHeight(0.8),
  },
  containerStyle: {
    paddingVertical: 0,
    paddingRight: 13,
    // marginBottom: 8,
    // height: 40,
    borderRadius: 0,
  },

  textInputContainerStyle: {
    flex: 1,
  },
  inputStyle: {
    flex: 1,
    color: Colors.white,
    width: responsiveWidth(80),
  },

  errorContainerStyle: {
    // flex: 1,
  },
  errorTextStyle: {
    position: 'absolute',
    top: 6,
    right: 6,
    textAlign: 'right',
    color: '#fff',
    fontSize: 12,
    fontWeight: '400',
  },
  imageStyle: {
    height: '40%',
  },
  validationContainerStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_style: {
    color: '#B8A0FC',
    position: 'absolute',
    bottom: 30,
    right: 15,
  },
});
