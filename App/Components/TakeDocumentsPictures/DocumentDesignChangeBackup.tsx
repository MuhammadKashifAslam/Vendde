import React from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
// import {Image} from '../';
import {Upload} from '../../Images/SVGIcons/SvgIcons';
import {ILicense} from '../../Models/ILicense';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import ImageBackground from '../ImageBackground/ImageBackground';

const Border_Radius = BORDERRADIUS.borderRadius + responsiveFontSize(0.3);

export interface Props {
  item: ILicense;
  backUpload?: boolean;
  onPress?(item: any): void;
  index?: number;

  style?: StyleProp<ViewStyle>;
  type?: any;
  hideTitle?: boolean;
  disabled?: boolean;
  smallDocument?: boolean;
  hideInfoIcon?: any;
}

let EssentialColor = [
  'rgba(26, 67, 69, 0.3)',
  'rgba(26, 67, 69, 0.8)',
  'rgba(26, 67, 69, 1)',
];

let RecommendedColor = [
  'rgba(77, 64, 41, 0.3)',
  'rgba(77, 64, 41, 0.8)',
  'rgba(77, 64, 41, 1)',
];

let ApplicableColor = [
  'rgba(195, 36, 36, 0.1)',
  'rgba(195, 36, 36, 0.4)',
  'rgba(195, 36, 36, 0.5)',
];

const DocumentsUpload: React.FC<Props> = ({
  item,
  onPress,
  style,
  hideTitle,
  disabled,
  smallDocument,
  hideInfoIcon,
}) => {
  const onUploadBack = () => {
    onPress(1);
  };

  const onUploadPress = () => {
    onPress();
  };

  return (
    <View
      style={[
        styles.container,
        // item?.notApplicable
        //   ? styles.notApplicable
        //   : item.isMandatory
        //   ? styles.essential
        //   : styles.recommended,
        style,
      ]}>
      {/* <LinearGradient
        colors={
          item?.notApplicable
            ? ApplicableColor
            : item.isMandatory
            ? EssentialColor
            : RecommendedColor
        }
        style={styles.statusView}> */}

      {/* </LinearGradient> */}
      {hideTitle ? null : (
        <View style={[styles.titleWrapper]}>
          <Text style={styles.DriverLincenseTextStyle}>{item?.title}</Text>
          {hideInfoIcon ? (
            <Text />
          ) : (
            <Image
              style={styles.informationcircleIcon}
              resizeMethod={'scale'}
              resizeMode={'stretch'}
              source={Images.info}
            />
          )}
        </View>
      )}
      <ImageBackground
        showAlert
        loaderType={'ActivityIndicator'}
        placeHolderType={'None'}
        style={[styles.documentView, smallDocument && styles.smallDocumentView]}
        imageStyle={styles.documentViewImage}
        source={{
          uri: item?.image ? item?.image?.uri || item?.image?.imagePath : '',
        }}>
        {disabled ? null : (
          <TouchableOpacity
            style={[
              styles.upLoadButton,
              item?.image?.uri && styles.uploadButtonTransparent,
            ]}
            onPress={onUploadPress}>
            <Upload
              height={item?.image?.uri ? ICON_SIZE.s : ICON_SIZE.l}
              width={item?.image?.uri ? ICON_SIZE.s : ICON_SIZE.l}
              fill={Colors.white}
            />
          </TouchableOpacity>
        )}
      </ImageBackground>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  statusView: {
    alignSelf: 'flex-end',
    width: '65%',
    height: responsiveHeight(5.6),
    top: -responsiveHeight(5.6),
    alignItems: 'center',
    position: 'absolute',
  },
  statusWrapper: {
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    width: '100%',
    height: '100%',

    borderTopLeftRadius: BORDERRADIUS.borderRadius,
    borderTopRightRadius: BORDERRADIUS.borderRadius,
    borderBottomWidth: 0,
  },
  status: {
    color: Colors.white,
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.small,
  },

  container: {
    marginTop: responsiveHeight(4),
    width: '100%',
    backgroundColor: 'rgba(56,56,56,0.2)',

    overFlow: 'hidden',
    ...BORDERRADIUSNew,
    borderTopRightRadius: 0,
  },
  DriverLincenseTextStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },

  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: '5%',
    justifyContent: 'space-between',
    backgroundColor: Colors?.blackLight,
  },

  informationcircleIcon: {
    marginLeft: responsiveWidth(4),
    marginTop: '2%',
    borderColor: Colors?.greyText,
    height: responsiveFontSize(2),
    width: responsiveFontSize(2),
  },
  documentViewImage: {
    width: '100%',
  },

  documentView: {
    // height: responsiveFontSize(22),
    height: responsiveHeight(26),

    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    ...BORDERRADIUSNew,
    borderTopRightRadius: 0,
    overflow: 'hidden',
  },
  smallDocumentView: {
    height: responsiveHeight(18),
  },

  upLoadButton: {
    justifyContent: 'center',
    paddingVertical: '4%',
    alignItems: 'center',
    alignSelf: 'center',
    width: '99%',
  },
  uploadButtonTransparent: {
    backgroundColor: 'rgba(82, 82, 82, 0.5)',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  essential: {
    borderColor: Colors?.essential,
  },
  recommended: {
    borderColor: Colors.lightYellow,
  },
  notApplicable: {
    borderColor: Colors.favorite,
  },
});

export default DocumentsUpload;
