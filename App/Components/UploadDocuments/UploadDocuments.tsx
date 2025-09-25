import React, {useState} from 'react';
import {
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, GradientButton, TakeDocumentsPictures} from '../../Components';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import UploadLicence from '../UploadLicence/UploadLicence';
import {Flow_Type, FONT_SIZE} from '../../Constants';
export interface Props {
  onContinue?: any;
  documentsList?: any;
  setdocumentsList?: any;
  style?: StyleProp<ViewStyle>;
  onResponseBackFromLicense?(): void;
  disabled?: boolean;
}

const UploadDocuments: React.FC<Props> = ({
  onContinue,
  setdocumentsList,
  documentsList,
  style,
  disabled,
  onResponseBackFromLicense,
}) => {
  const [allimagesUpload, setallimagesUpload] = useState(false);

  const AllImageUpload = () => {
    setallimagesUpload(!allimagesUpload);
  };
  return (
    <ScrollView style={styles.container} contentContainerStyle={style}>
      {/* <Text style={styles.confirmTradeText}>
        If not already done, please upload all relevant documents to proceed to
        delivery.
      </Text> */}

      <UploadLicence
        withStatus
        flowType={Flow_Type.funnel}
        title={'*Driver’s Licence'}
        type={'WithoutScanner'}
        style={styles.uploadLicense}
        {...(onResponseBackFromLicense
          ? {responseBack: onResponseBackFromLicense}
          : null)}
      />
      <TakeDocumentsPictures
        backgroundColor={Colors?.darkBlack}
        documentsList={documentsList}
        setdocumentsList={setdocumentsList}
        disabled={disabled}
        allImageUpload={AllImageUpload}
      />
      <View style={styles.buttonWrapper}>
        <GradientButton
          disabled={allimagesUpload ? false : true}
          titleStyle={styles.buttonTitle}
          style={styles.button}
          title={'CONTINUE'}
          onPress={onContinue}
        />
      </View>
    </ScrollView>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    marginBottom: '5%',
  },

  DriverLincenseTextStyle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginLeft: 18,
  },
  uploadLicense: {
    width: '90%',
    marginTop: 0,
  },
  buttonWrapper: {paddingVertical: '10%', paddingHorizontal: '5%'},
  informationcircleIcon: {
    marginLeft: responsiveWidth(4),
    marginTop: '1%',
    borderColor: Colors.greyText,
    height: responsiveFontSize(2),
    width: responsiveFontSize(2),
  },
  buttonTitle: {
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(2),
    color: Colors.white,
  },
  checkBox: {
    width: '90%',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: '5%',
  },
  DriverLicenseView: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TextAndIconstyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '2%',
  },
  button: {
    marginTop: '5%',
    backgroundColor: Colors.primaryButton,
    width: responsiveWidth(90),
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },
  submitButton: {
    marginTop: '5%',
    ...BORDERRADIUSNew,
  },
  // confirmationText: {justifyContent: 'center'},
  confirmTradeText: {
    paddingHorizontal: '5%',
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
    paddingTop: responsiveHeight(4),
  },
});

export default UploadDocuments;
