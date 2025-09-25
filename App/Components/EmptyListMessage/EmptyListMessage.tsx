import React, {FC} from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ImageSourcePropType,
} from 'react-native';
import {
  responsiveHeight,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import {Image} from '../../Components';
const msg = {
  details: 'We’re sorry. Something went wrong',
  heading: 'Oops..!',
  imageSource: {
    uri: 'https://image.freepik.com/free-icon/exclamation-mark-circle_318-9927.jpg',
  },
};
export interface Props {
  message: {
    heading?: string;
    details?: string;
    imageSource?: ImageSourcePropType;
  };
  onPress?(): void;
}
const EmptyScreenMessage: FC<Props> = ({message, onPress}) => {
  return (
    <TouchableOpacity
      disabled={onPress ? false : true}
      style={styles.container}
      onPress={onPress}>
      {message?.imageSource && (
        <View style={styles.imageView}>
          <Image style={styles.image} source={{uri: message.imageSource}} />
        </View>
      )}

      <View style={styles.textWrapper}>
        <Text style={styles.heading}>
          {message ? message.heading : msg.heading}
        </Text>
        <Text style={styles.details}>
          {message ? message.details : msg.details}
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
    height: '100%',
    width: '100%',
    alignItems: 'center',
    marginTop: '30%',
    justifyContent: 'center',
  },
  imageView: {
    height: responsiveFontSize(13),
    width: responsiveFontSize(13),
    borderRadius: responsiveFontSize(13) / 2,
  },
  image: {
    height: '100%',
    width: '100%',
    borderRadius: responsiveFontSize(15) / 2,
  },
  textWrapper: {
    marginVertical: responsiveHeight(3),
    alignItems: 'center',
    width: '100%',
    paddingBottom: responsiveHeight(5),
  },
  heading: {
    fontSize: responsiveFontSize(2.5),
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
