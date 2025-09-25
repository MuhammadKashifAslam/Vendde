import React, {FC} from 'react';
import {
  ImageSourcePropType,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Image} from '..';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
const msg = {
  details: 'We’re sorry. Something went wrong',
  heading: 'Oops..!',
  imageSource: {
    uri: 'https://image.freepik.com/free-icon/exclamation-mark-circle_318-9927.jpg',
  },
};
export interface Props {
  message?: {
    heading?: string;
    details?: string | null;
    imageSource?: ImageSourcePropType;
  };
  onPress?(): void;
  name?: any;
  type?: any;
  headingStyle?: StyleProp<TextStyle>;
  detailsStyle?: StyleProp<TextStyle>;
  imageStyle?: StyleProp<ViewStyle>;
  textWraperStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}
const EmptyScreenMessage: FC<Props> = ({
  message,
  onPress,
  detailsStyle,
  headingStyle,
  imageStyle,
  textWraperStyle,
  style,
  type,
  name,
}) => {
  return (
    <TouchableOpacity
      disabled={onPress ? false : true}
      style={[styles.container, style]}
      onPress={onPress}>
      {message?.imageSource ? (
        <View style={[styles.imageView, imageStyle]}>
          <Image
            resizeMode={'contain'}
            style={styles.image}
            source={message?.imageSource}
          />
        </View>
      ) : null}

      <View style={[styles.textWrapper, textWraperStyle]}>
        {message?.heading ? (
          <Text style={[styles.heading, headingStyle]}>
            {message ? message?.heading : msg?.heading}
            {name && type !== 'fav' && name}
          </Text>
        ) : null}

        <Text style={[styles.details, detailsStyle]}>
          {type === 'fav' && name}
          {message ? message?.details : msg?.details}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
EmptyScreenMessage.defaultProps = {
  message: msg,
};
const styles = StyleSheet.create({
  container: {
    // width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageView: {
    height: responsiveFontSize(13),
    width: responsiveFontSize(13),
    borderRadius: responsiveFontSize(13) / 2,
  },
  image: {
    height: '80%',
    width: '80%',
  },
  textWrapper: {
    alignItems: 'center',
    width: '100%',
  },

  heading: {
    fontSize: FONT_SIZE.large,
    color: Colors.darkText,
    textAlign: 'center',
    fontFamily: Fonts.bold,
  },

  details: {
    fontSize: responsiveFontSize(1.6),
    color: Colors.lightText,
    fontFamily: Fonts.regular,
    textAlign: 'center',
    width: '90%',
  },
});
export default EmptyScreenMessage;
