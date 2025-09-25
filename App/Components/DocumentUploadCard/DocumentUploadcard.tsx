import React, {ReactElement, useEffect} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
// import {Image} from '../';
import {Upload} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {ImageBackground} from '../../Components';

export interface Props {
  item: any;
  backUpload?: boolean;
  onPress?(item: any): void;
  index?: number;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
  type?: any;
  hideTitle?: boolean;
  disabled?: boolean;
  smallDocument?: boolean;
  headerRightComponent?(): ReactElement;
}

const DocumentsUpload: React.FC<Props> = ({
  item,
  backUpload,
  onPress,
  index,
  backgroundColor,
  style,
  type,
  hideTitle,
  disabled,
  smallDocument,
  headerRightComponent,
}) => {
  const onUploadBack = () => {
    onPress(1);
  };

  const onUploadPress = () => {
    onPress();
  };

  return (
    <View style={[styles.container, style]}>
      {type === 'Settings' || hideTitle ? null : (
        <View style={styles.titleWrapper}>
          <Text style={styles.DriverLincenseTextStyle}>{item?.title}</Text>

          {headerRightComponent && headerRightComponent()}

          {/* <Image
            style={styles.informationcircleIcon}
            resizeMethod={'scale'}
            resizeMode={'stretch'}
            source={images.info}
          /> */}
        </View>
      )}
      <ImageBackground
        style={[
          styles.carView,
          smallDocument && styles.smallDocumentView,
          backgroundColor && {backgroundColor: backgroundColor},
        ]}
        resizeMethod={'scale'}
        placeHolderType={'None'}
        loaderType={'ActivityIndicator'}
        resizeMode={'stretch'}
        imageStyle={styles.carViewImage}
        source={
          item?.image
            ? {
                uri: item?.image
                  ? //  item?.imageType === 1
                    //     ? item?.image
                    //     :
                    item?.image?.uri || item?.image?.imagePath
                  : item?.placeHolder,
              }
            : item?.placeHolder
        }>
        {type === 'Settings' || disabled ? null : (
          <View style={styles.detailsView}>
            <TouchableOpacity
              style={styles.upLoadButton}
              onPress={onUploadPress}>
              <Upload
                height={responsiveFontSize(3)}
                width={responsiveFontSize(3)}
                fill={Colors.white}
              />
            </TouchableOpacity>

            {/* {item?.backUpload === true ? (
            <TouchableOpacity
              style={styles.upLoadButton}
              onPress={onUploadBack}>
              <Text style={styles.uploadTextStyle}>+ upload back</Text>
            </TouchableOpacity>
          ) : null} */}
          </View>
        )}
      </ImageBackground>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    marginBottom: '5%',
    width: '100%',
  },
  DriverLincenseTextStyle: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },

  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  informationcircleIcon: {
    marginLeft: responsiveWidth(4),
    marginTop: '2%',
    borderColor: Colors?.greyText,
    height: responsiveFontSize(2),
    width: responsiveFontSize(2),
  },
  carViewImage: {
    width: '100%',
    borderTopRightRadius: 5,
    borderTopLeftRadius: 5,
  },

  carView: {
    height: responsiveHeight(29.5),
    width: '100%',

    alignSelf: 'center',

    // ...(IOS ? {marginTop: '3%'} : {marginTop: '3%'}),

    alignItems: 'center',
    justifyContent: 'flex-end',

    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors?.optionsView,
    ...BORDERRADIUS,
    overflow: 'hidden',
  },
  smallDocumentView: {
    height: responsiveHeight(18),
  },
  detailsView: {
    alignSelf: 'center',
    width: '100%',
    zIndex: 10,
    justifyContent: 'center',
  },
  uploadTextStyle: {
    color: 'white',
    marginVertical: '4%',
    marginLeft: '4%',
    borderColor: Colors?.lightText,
    fontFamily: Fonts.light,
  },

  personImageView: {
    height: responsiveFontSize(7),
    width: responsiveFontSize(7),
    bottom: -responsiveFontSize(1),
    right: responsiveFontSize(2),
    borderRadius: responsiveFontSize(7) / 2,
    overflow: 'hidden',
  },

  personImage: {
    height: '100%',
    width: '100%',
  },
  upLoadButton: {
    justifyContent: 'center',
    backgroundColor: Colors?.primaryBorderColor,
    marginTop: StyleSheet.hairlineWidth,
    paddingVertical: '3%',

    alignItems: 'center',
  },
});

export default DocumentsUpload;
