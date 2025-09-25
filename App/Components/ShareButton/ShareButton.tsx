import React from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {ShareIcon} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  onPress(): void;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<ViewStyle>;
  title?: string;
  iconSize?: number;
}

const shareIconSize = responsiveFontSize(2);

const ShareButton: React.FC<Props> = ({
  onPress,
  style,
  titleStyle,
  title,
  iconSize,
}) => {
  const size = iconSize || shareIconSize;
  return (
    <TouchableOpacity onPress={onPress} style={[styles.shareButton, style]}>
      <ShareIcon width={size} height={size} />
      <Text style={[styles.shareButtonTitle, titleStyle]}>
        {title || 'Share'}
      </Text>
    </TouchableOpacity>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.grey,
  },
  shareButton: {
    borderRadius: responsiveFontSize(5),
    borderWidth: responsiveHeight(0.1),
    height: responsiveFontSize(5),
    borderColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: responsiveFontSize(1.5),
    width: responsiveWidth(28),
  },
  shareButtonTitle: {
    color: Colors.white,
    textTransform: 'capitalize',
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(3),
  },
});

export default ShareButton;

// import React from 'react';
// import {StyleSheet, Text, TouchableOpacity} from 'react-native';
// import {
//   responsiveFontSize,
//   responsiveHeight,
//   responsiveWidth,
// } from 'react-native-responsive-dimensions';
// import {FONT_SIZE} from '../../Constants';
// import {ShareIcon} from '../../Images/SVGIcons/SvgIcons';
// import {Colors, Fonts} from '../../Themes';
// import {BORDERRADIUSNew} from '../../Themes/Helpers';

// export interface Props {
//   onPress(): void;
// }

// const ShareButton: React.FC<Props> = ({onPress}) => {
//   return (
//     <TouchableOpacity onPress={onPress} style={styles.shareButton}>
//       <ShareIcon
//         width={responsiveFontSize(2.5)}
//         height={responsiveFontSize(2.5)}
//       />
//       <Text style={styles.shareButtonTitle}>Share Listing</Text>
//     </TouchableOpacity>
//   );
// };

// // styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors?.grey,
//   },
//   shareButton: {
//     ...BORDERRADIUSNew,
//     height: responsiveFontSize(6.5),
//     justifyContent: 'center',
//     alignItems: 'center',
//     flexDirection: 'row',
//     width: responsiveWidth(90),
//     alignSelf: 'center',
//     marginVertical: responsiveHeight(1),
//     backgroundColor: 'rgb(60,59,64)',
//   },
//   shareButtonTitle: {
//     color: Colors.white,
//     fontSize: FONT_SIZE.large,
//     fontFamily: Fonts.bold,
//     marginLeft: responsiveWidth(3),
//   },
// });

// export default ShareButton;
