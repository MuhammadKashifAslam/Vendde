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
import {Color} from 'scandit-react-native-datacapture-core';
import {ToolTipComponent} from '..';
import {DocumentsToolTypes, FONT_SIZE, ICON_SIZE} from '../../Constants';
// import {Image} from '../';
import {Upload} from '../../Images/SVGIcons/SvgIcons';
import {ILicense} from '../../Models/ILicense';
import {ROUTE} from '../../Navigation/RouteNames';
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
  hideOptionalText?: boolean;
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
  hideOptionalText,
}) => {
  const onUploadBack = () => {
    onPress(1);
  };

  const onUploadPress = () => {
    onPress();
  };

  return (
    <View style={[styles.container, style]}>
      {hideTitle ? null : (
        <View style={[styles.titleWrapper]}>
          <Text style={styles.DriverLincenseTextStyle}>
            {`${item?.title}`}{' '}
            {!item?.isMandatory && !hideOptionalText ? (
              <Text style={styles.optional}>(optional)</Text>
            ) : (
              ''
            )}
          </Text>
          {hideInfoIcon ? (
            <Text />
          ) : (
            <ToolTipComponent
              type={
                item?.imageType === 2
                  ? DocumentsToolTypes?.copyOfOwnerShip
                  : item?.imageType === 3
                  ? DocumentsToolTypes?.proofOfInsurance
                  : item?.imageType === 4
                  ? DocumentsToolTypes?.lienPayout
                  : DocumentsToolTypes?.driverLicense
              }
              from={ROUTE?.AddVehicleStep7Documents}
              iconColor={Colors.greyText}
            />
          )}
        </View>
      )}
      <ImageBackground
        showAlert
        loaderType={'ActivityIndicator'}
        placeHolderType={'None'}
        style={[
          styles.documentView,
          smallDocument && styles.smallDocumentView,
          item?.notApplicable && styles?.disableLienPayment,
        ]}
        imageStyle={styles.documentViewImage}
        source={{
          uri: item?.image ? item?.image?.uri || item?.image?.imagePath : '',
        }}>
        {disabled ? null : (
          <TouchableOpacity
            disabled={item?.notApplicable}
            style={[
              styles.upLoadButton,
              item?.image?.uri && styles.uploadButtonTransparent,
            ]}
            onPress={onUploadPress}>
            <Upload
              height={item?.image?.uri ? ICON_SIZE.m : ICON_SIZE.l}
              width={item?.image?.uri ? ICON_SIZE.m : ICON_SIZE.l}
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
    overFlow: 'hidden',
  },
  DriverLincenseTextStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },

  optional: {
    color: Colors.white,
    textTransform: 'none',
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
  },

  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: '5%',
    paddingHorizontal: '2%',
    paddingBottom: '2%',
    justifyContent: 'space-between',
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
    height: responsiveHeight(28),
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    ...BORDERRADIUSNew,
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
    top: responsiveHeight(11),
    width: '100%',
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
  disableLienPayment: {
    opacity: 0.9,
    backgroundColor: Colors?.newNotSelectedPrimary,
  },
});

export default DocumentsUpload;
