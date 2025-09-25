import React, {forwardRef, useRef, useState} from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import RNFS from 'react-native-fs';
import ImageResizer from 'react-native-image-resizer';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import SignatureScreen, {SignatureViewRef} from 'react-native-signature-canvas';
import {Button, GradientButton, Header, Loader} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';

const HEIGHT = responsiveHeight(70);
let image =
  'https://venddeappbucket.s3.amazonaws.com/ED16F5C08BE94800BB41440C726E658B.PNG';

const webStyle = `
.m-signature-pad {border-color:gray;background-color: white; width: 100%; height: 100%; box-sizing: border-box; margin: 0px; padding: 0px;} 
              .m-signature-pad--body {border: none; background-color: white; width: 100%; height: 100%; box-sizing: border-box; margin: 0px; padding: 0px;}
              .m-signature-pad--footer {display: none; margin: 0px; background-color: white;}
              .m-loading-page {
                background-color : white
            }
              body,html {
                background-color: rgba(0, 0, 0, 0.07);
              width: 100%; height: 100%; box-sizing: border-box; margin: 0px; padding: 0px;}
              `;

export interface digiSignature {
  style?: StyleProp<ViewStyle>;

  onSubmitEditing?: void;
  onSaveSign?(uri: string): void;
  onclose?(): void;
  title?: any;
  backgroundColor?: any;
  buttonTitle?: any;
  rbSheetStyleContainer?: StyleProp<ViewStyle>;
  draggableIcon?: StyleProp<ViewStyle>;
  loading?: boolean;
}

const SaveSignature = forwardRef<RBSheet, digiSignature>(
  (
    {
      onSaveSign,
      onclose,
      title,
      backgroundColor,
      buttonTitle,
      rbSheetStyleContainer,
      draggableIcon,
      loading,
    },
    ref
  ) => {
    const [buttonEnable, setbuttonEnable] = useState(true);

    const sign = useRef<SignatureViewRef>();
    const saveSign = () => {
      sign?.current?.readSignature();
    };

    const resetSign = () => {
      setbuttonEnable(true);
      sign?.current?.clearSignature();
    };

    const _onSaveEvent = (result) => {
      let path = RNFS.CachesDirectoryPath + 'signature.png';

      // write the file
      RNFS.writeFile(
        path,
        result?.replace('data:image/png;base64,', ''),
        'base64'
      ).then(async (success) => {
        ImageResizer.createResizedImage(path, 1000, 1000, 'PNG', 100, 270).then(
          (response) => {
            resetSign();
            onSaveSign(response.uri);
          }
        );
      });
    };

    const onBegin = () => {
      setbuttonEnable(false);
    };

    return (
      <RBSheet
        ref={ref}
        height={responsiveHeight(100)}
        closeOnPressMask={true}
        openDuration={300}
        dragFromTopOnly
        closeDuration={300}
        customStyles={{
          wrapper: styles.wrapper,
          container: rbSheetStyleContainer,
          draggableIcon: draggableIcon,
        }}>
        <View
          style={[
            styles.container,
            backgroundColor && {backgroundColor: backgroundColor},
          ]}>
          <Header
            style={[backgroundColor && {backgroundColor: backgroundColor}]}
            onBackPress={onclose}
            title={(title && `SIGNATURE - ${title}`) || 'DIGITAL SIGNATURE'}
            translucent
          />

          <Button
            title={'CLEAR'}
            onPress={resetSign}
            style={styles.buttonStyle}
            titleStyle={styles.clearButton}
          />

          <View style={styles.digiSignWrapper}>
            <View style={styles.signHorizontalWrapper}>
              <Text style={styles.signHorizontalText}>SIGN HORIZONTALLY</Text>
            </View>

            {loading ? (
              <View style={styles.signaturePad}>
                <Loader
                  style={styles.signatureLoader}
                  loading={loading}
                  type={'positionAbsolute'}
                  fullScreen
                />
              </View>
            ) : (
              <SignatureScreen
                clearText=""
                confirmText=""
                descriptionText=""
                autoClear
                onBegin={onBegin}
                onOK={_onSaveEvent}
                ref={sign}
                webStyle={webStyle}
                // penColor={'white'}
                penColor={Colors.signature}
              />
            )}
          </View>

          <GradientButton
            disabled={buttonEnable}
            titleStyle={styles.buttonTitle}
            style={[styles.button, !buttonEnable && styles.EnableButton]}
            title={buttonTitle || 'Save Signature'}
            onPress={saveSign}
          />
        </View>
      </RBSheet>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  digiSignWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: responsiveHeight(70),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },

  signHorizontalWrapper: {
    backgroundColor: Colors.dimWhite,
    width: responsiveWidth(10),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signHorizontalText: {
    width: responsiveWidth(70),
    alignSelf: 'center',
    textAlign: 'center',
    color: Colors.white,
    fontFamily: Fonts.bold,
    transform: [{rotateZ: '90deg'}],
    fontSize: FONT_SIZE.medium,
  },

  EnableButton: {
    backgroundColor: Colors.primaryButton,
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },
  button: {
    width: '85%',
    backgroundColor: Colors.primaryBorderColor,
    borderColor: Colors.greyText,
    alignSelf: 'center',
    bottom: responsiveHeight(5),
    ...BORDERRADIUSNew,
    height: responsiveHeight(6),
    marginVertical: responsiveHeight(0.1),
    marginTop: '15%',
  },

  signatures: {
    height: HEIGHT,
    width: '100%',
    alignSelf: 'center',
  },
  signaturePad: {
    flex: 1,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signatureLoader: {
    backgroundColor: Colors.transparent,
  },

  buttonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingHorizontal: '5%',
    backgroundColor: 'transparent',
    height: responsiveHeight(4),
  },
  buttonTitle: {
    fontFamily: Fonts?.bold,
    fontSize: responsiveFontSize(2),
    color: Colors.white,
  },
  clearButton: {
    color: Colors.lightText,
    fontFamily: Fonts.bold,
  },
});

export default SaveSignature;
