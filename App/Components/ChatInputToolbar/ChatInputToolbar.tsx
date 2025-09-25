import React, {useState} from 'react';

import {
  StyleSheet,
  GestureResponderEvent,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {TextInput} from '../../Components';
import {IOS, PlaceHolders} from '../../Constants';
import {Camera, Plus, Send} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

let multiLineHeight = responsiveHeight(10);

export interface Props {
  props?: any;
  onCameraPress?(): any;
  onSend?(text: any): any;
  onDocumentUpload?(): void;
  disable?: boolean;
  isSubscribed?: boolean;
  currentChannel?: any;
}

const size = responsiveFontSize(3.5);
const ChatInputToolbar: React.FC<Props> = ({
  onCameraPress,
  onSend,
  onDocumentUpload,
  disable,
  isSubscribed,
  currentChannel,
}) => {
  const [value, setvalue] = useState('');
  const [numberOfLine, setnumberOfLine] = useState(0);
  const button = (
    Icon: JSX.IntrinsicAttributes,
    onPress: ((event: GestureResponderEvent) => void) | undefined,
    disableButton: boolean | undefined
  ) => {
    return (
      <TouchableOpacity
        style={styles.actionButton}
        onPress={onPress}
        disabled={
          currentChannel
            ? !isSubscribed && Icon === Plus
              ? false
              : disable
              ? disable
              : disableButton
            : true
        }>
        <Icon height={size} width={size} fill={Colors.white} />
      </TouchableOpacity>
    );
  };
  const onTypeMessage = (text: React.SetStateAction<string>) => {
    setvalue(text);
    currentChannel ? currentChannel?.typing() : null;
  };
  const onSendButtonPressed = () => {
    if (/\S/.test(value)) {
      onSend(value);
      setvalue('');
    }
  };
  const disableSendButton = () => {
    return /\S/.test(value) ? (currentChannel ? false : true) : true;
  };

  const isMultiLine = () => {
    return value.length > 24 || numberOfLine > 2;
  };

  return (
    <View
      style={[
        styles.container,
        isMultiLine()
          ? {
              paddingBottom: responsiveHeight(5),
              height: multiLineHeight,
            }
          : {},
      ]}>
      {button(Camera, onCameraPress)}

      {button(Plus, onDocumentUpload)}

      <View
        style={[
          styles.textInputWrapper,
          isMultiLine()
            ? {
                height: multiLineHeight,
                borderRadius: responsiveFontSize(3),
                marginTop: responsiveFontSize(2),
                paddingTop: responsiveHeight(1.5),
                paddingBottom: responsiveHeight(1),
              }
            : {},
        ]}>
        <TextInput
          autoCorrect={false}
          spellCheck={false}
          onContentSizeChange={
            (e) =>
              setnumberOfLine(
                e.nativeEvent.contentSize.height / responsiveHeight(IOS ? 2 : 3)
              ) // prints number of lines
          }
          disabled={currentChannel ? false : true}
          containerStyle={[styles.textInputContainer]}
          style={[
            !IOS ? styles.textInput : null,
            !isMultiLine() && {height: responsiveHeight(3.5)},
            styles.extraTextStyle,
          ]}
          maxLength={65336}
          placeholder={PlaceHolders?.message}
          placeholderTextColor={Colors.lightText}
          onChangeText={onTypeMessage}
          value={value}
          editable={!disable}
          multiline={true}
        />

        {button(Send, onSendButtonPressed, disableSendButton())}
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    ...ROW,
    paddingLeft: 0,
    height: responsiveHeight(7),

    alignItems: 'center',
  },

  textInputContainer: {
    flex: 1,
    paddingLeft: responsiveWidth(3),
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
  },
  extraTextStyle: {
    // lineHeight: responsiveHeight(3),
    // backgroundColor:'red',
  },
  actionButton: {
    padding: responsiveFontSize(1.5),
  },

  textInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    height: responsiveHeight(6),
    borderColor: Colors.primaryBorderColor,
    borderWidth: responsiveFontSize(0.2),
    borderRadius: responsiveFontSize(10),
  },
});
export default ChatInputToolbar;
