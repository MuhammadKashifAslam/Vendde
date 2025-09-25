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
.m-signature-pad {border-color:gray;background-color: white; width: 1000%; height: 100%; box-sizing: border-box; margin: 0px; padding: 0px;} 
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
            title={(title && `Signature - ${title}`) || 'DIGITAL SIGNATURE'}
            translucent
          />

          <View style={styles.digiSignWrapper}>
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
          <View style={styles.signHorizontalWrapper}>
            <Text style={styles.signHorizontalText}>SIGN HORIZONTALLY</Text>
          </View>
          <View style={styles?.buttonView}>
            <GradientButton
              disabled={buttonEnable}
              titleStyle={styles.buttonTitle}
              style={[styles.button, !buttonEnable && styles.EnableButton]}
              title={buttonTitle || 'Save Signature'}
              onPress={saveSign}
            />
            <GradientButton
              color={['rgba(255,255,255,0.07)', 'rgba(255,255,255,0.07)']}
              title={'CLEAR'}
              onPress={resetSign}
              style={styles.button}
              titleStyle={styles.clearButton}
            />
          </View>
        </View>
      </RBSheet>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },

  digiSignWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    height: responsiveHeight(65),
    width: responsiveWidth(100),
    alignSelf: 'center',
  },

  signHorizontalWrapper: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    width: responsiveWidth(100),
    height: responsiveHeight(6),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signHorizontalText: {
    alignSelf: 'center',
    textAlign: 'center',
    color: Colors.placeholderColor,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE?.small,
  },

  EnableButton: {
    backgroundColor: Colors.primaryButton,
  },
  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },
  button: {
    width: '90%',
    backgroundColor: Colors.primaryBorderColor,
    borderColor: Colors.greyText,
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
    ...BORDERRADIUSNew,
    marginVertical: responsiveHeight(0.1),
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
    textTransform: 'capitalize',
  },
  buttonView: {
    width: responsiveWidth(100),
    backgroundColor: Colors?.blackLight,
    paddingBottom: responsiveHeight(2.5),
  },
});

export default SaveSignature;
