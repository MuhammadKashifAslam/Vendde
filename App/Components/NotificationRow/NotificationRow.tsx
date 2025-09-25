import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image} from '../../Components';
import {FONT_SIZE, VenddeAgency} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {ROW} from '../../Themes/Helpers';
import {getTimeDifference} from '../../Utilities';
import AnimatedComponent from '../AnimatedComponent/AnimatedComponent';

export interface Props {
  item: any;
  onPress(item: any): any;
}
const NotificationRow: React.FC<Props> = ({item, onPress, style}) => {
  const onItemPressed = () => {
    onPress(item);
  };

  return (
    // <AnimatedComponent>
    <TouchableOpacity
      style={[styles.container, item?.isRead && styles.readByMe, style]}
      onPress={onItemPressed}>
      <Image
        placeHolderType={'User'}
        circular
        style={styles.image}
        size={responsiveFontSize(5)}
        source={
          item?.senderRoleId === 3
            ? VenddeAgency.imageUrl
            : {uri: item?.senderPicture}
        }
      />

      <View style={styles.textContainer}>
        {item?.title ? (
          <Text numberOfLines={item?.description ? 1 : 2} style={styles.text1}>
            {item?.title}
          </Text>
        ) : null}

        {item?.description ? (
          <Text numberOfLines={3} style={styles.text2}>
            {item?.description}
          </Text>
        ) : null}

        {item?.notificationTimeStr || item?.createdDate ? (
          <Text numberOfLines={3} style={styles.timeStamp}>
            {item?.notificationTimeStr || getTimeDifference(item?.createdDate)}
          </Text>
        ) : //TODO: remove one field after discussing with asad bahi
        null}
      </View>
    </TouchableOpacity>
    // </AnimatedComponent>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginBottom: '1%',
    ...ROW,
    padding: '5%',
  },
  image: {
    backgroundColor: Colors.grey,
  },

  readByMe: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },

  textContainer: {
    marginLeft: '5%',

    flex: 1,
  },
  text1: {
    fontFamily: Fonts.regular,
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  text2: {
    fontFamily: Fonts.bold,
    color: Colors.lightText,
    fontSize: FONT_SIZE.extraSmall,
  },
  timeStamp: {
    marginTop: '2%',
    fontFamily: Fonts.light,
    color: Colors.lightText,
    fontSize: FONT_SIZE.extraSmall,
  },
});

export default NotificationRow;
