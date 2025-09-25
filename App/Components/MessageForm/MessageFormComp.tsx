import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GradientButton, MultiLineTextInput} from '../../Components';
import {FONT_SIZE, PlaceHolders} from '../../Constants';
import {Phone} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
export interface Props {
  items: any;
  Message: any;
  iswrite: any;
  value: any;
  onCallMuver(): void;
  onSend(): void;
  MsgWrite: any;
  from?: any;
  TextInputStyle: StyleProp<ViewStyle>;
}

const Message = ({
  Message,
  value,
  onCallMuver,
  onSend,
  MsgWrite,
  from,
  TextInputStyle,
}) => {
  const onMessageWrite = (text) => {
    Message(text);
    if (text === '') {
      Message(null);
    }
  };

  const onSendMsg = () => {
    value = '';
    onSend();
  };
  return (
    <View>
      <MultiLineTextInput
        value={MsgWrite === null ? '' : value}
        textInputStyle={[styles.multiLineTextInput, TextInputStyle]}
        style={styles.vehicleStory}
        showLength={true}
        placeHolderText={PlaceHolders?.message}
        onChangeText={onMessageWrite}
        placeholderTextColor={Colors.placeHolder}
        containerStyle={styles?.containerStyle}
      />
      {from === ROUTE?.VALUESTEP1SCREEN ? (
        <GradientButton
          onPress={onSend}
          disabled={MsgWrite === null ? true : false}
          title={'SEND'}
          style={[
            styles.sendButtonStyle,
            MsgWrite !== null && styles.Colorfulbutton,
          ]}></GradientButton>
      ) : (
        <View style={styles.button_wrapper}>
          <TouchableOpacity
            style={[styles.button, styles.Colorfulbutton]}
            onPress={onCallMuver}>
            <View style={styles.EditImage}>
              <Phone
                height={FONT_SIZE.x4Large}
                width={FONT_SIZE.x4Large}
                fill={Colors.white}
              />
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={onSendMsg}
            disabled={MsgWrite === null ? true : false}
            style={[styles.button, MsgWrite !== null && styles.Colorfulbutton]}>
            <Text
              style={[
                styles.buttonTitle,
                MsgWrite !== null && styles.buttonTitleActive,
              ]}>
              SEND
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  vehicleStory: {
    alignItems: 'flex-start',
    paddingBottom: responsiveFontSize(2),
    paddingTop: responsiveFontSize(2),
  },
  multiLineTextInput: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primaryBorderColor,
    borderWidth: 0,
    width: '95%',
    alignSelf: 'center',
  },

  button: {
    backgroundColor: Colors?.primaryLight,
    width: '49%',
    borderRadius: 3,
    color: Colors.white,
    height: responsiveFontSize(9),
    textAlign: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    marginLeft: responsiveWidth(0.4),
  },
  sendButtonStyle: {
    backgroundColor: Colors?.newNotSelectedPrimary,
    width: responsiveWidth(85),
    borderRadius: 3,
    color: Colors.white,
    height: responsiveFontSize(6),
    textAlign: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    alignSelf: 'center',
    bottom: responsiveFontSize(1),
  },
  Colorfulbutton: {
    ...BORDERRADIUS,
    color: Colors.white,
    width: responsiveWidth(85),
    justifyContent: 'center',
    textAlign: 'center',
    height: responsiveFontSize(6),
    alignItems: 'center',
    borderColor: Colors?.greyText,
    bottom: responsiveFontSize(1),
  },

  buttonTitle: {
    textTransform: 'uppercase',
    color: Colors?.dimWhite,
    alignSelf: 'center',
    justifyContent: 'center',
    fontSize: responsiveFontSize(1.5),
    fontFamily: Fonts.bold,
  },
  buttonTitleActive: {
    textTransform: 'uppercase',
    color: 'white',
    fontSize: responsiveFontSize(1.5),
    justifyContent: 'center',
    fontFamily: Fonts.bold,
  },
  button_wrapper: {
    flexDirection: 'row',
    width: '80%',
    alignSelf: 'center',
    justifyContent: 'center',
    bottom: responsiveFontSize(2),
  },
  EditImage: {
    width: responsiveWidth(6),
    height: responsiveFontSize(7),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  containerStyle: {
    minHeight: responsiveFontSize(25),
  },
});

export default Message;
