import React from 'react';
import {StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {UploadLicence, Image} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';
export interface Props {
  item: any;
  vehicle: any;
  onPressDocument?(image): void;
  getAllDocuments?: any;
  showPDF?(): void;
}

const DocumentsUploadDesign: React.FC<Props> = ({
  item,
  vehicle,
  onPressDocument,
  getAllDocuments,
  showPDF,
}) => {
  const onPressImage = () => {
    onPressDocument
      ? onPressDocument(item?.image ? item?.image : item?.placeHolder)
      : onPressDocument;
  };

  return (
    <View>
      {item?.showPdf ? (
        item?.showPdf === true ? (
          <TouchableOpacity
            onPress={showPDF}
            // disabled={onPressDocument && item?.image ? false : true}
          >
            <Image
              loaderType="ActivityIndicator"
              style={styles.pdfImage}
              source={{
                uri: item?.image,
              }}
              resizeMode={'stretch'}
            />
          </TouchableOpacity>
        ) : null
      ) : item?.isLicense ? (
        <UploadLicence
          item={vehicle?.garageItem ? vehicle?.garageItem : vehicle}
          fullItem={vehicle}
          hideHeading
          smallDocument
          containerStyle={styles.documentUploadContainerStyle}
          type={'WithoutScanner'}
          disabled={true}
          style={styles.documentUploadStyle}
          onPressDocument={onPressDocument}
        />
      ) : (
        <TouchableOpacity
          onPress={onPressImage}
          disabled={onPressDocument && item?.image ? false : true}>
          <Image
            loaderType="ActivityIndicator"
            style={styles.licenceImage}
            source={item?.image ? item?.image : item?.placeHolder}
            resizeMode={'stretch'}
          />
        </TouchableOpacity>
      )}

      <Text style={styles?.titleWrapper}>{item?.title}</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  titleWrapper: {
    color: Colors?.white,
    textAlign: 'center',
    fontSize: FONT_SIZE.medium,
  },
  licenceImage: {
    width: responsiveWidth(42),
    height: responsiveHeight(18),
    margin: responsiveWidth(4),
  },
  pdfImage: {
    width: responsiveWidth(40),
    height: responsiveHeight(18),
    margin: responsiveWidth(4),
    borderRadius: responsiveFontSize(2),
    // backgroundColor: 'red',
  },

  documentUploadContainerStyle: {
    width: responsiveWidth(42),
    height: responsiveHeight(18),
    //if you change height of component also do that for documentUploadCard where we are using smallDocumentLogic
    margin: responsiveWidth(4),
    alignItems: 'center',
    justifyContent: 'center',
  },
  documentUploadStyle: {
    height: '100%',
    width: '100%',
  },
});

export default DocumentsUploadDesign;
