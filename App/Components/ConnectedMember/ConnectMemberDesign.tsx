import React, {useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Image} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {PinkTick} from '../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';

const SIZE = responsiveFontSize(7);
const ConnectedMemberDesign = ({
  type,
  onPressMember,
  item,
  isSelectAble,
  navigation,
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const onPressToMembers = () => {
    if (!type) {
      navigation.navigate(ROUTE?.ASSOCIATEDMEMEBER, {
        screen: ROUTE?.ASSOCIATEDMEMBERDETAIL,
        params: {data: item},
      });
      return;
    }
    if (!isSelectAble) {
      return;
    }
    setIsPressed(!isPressed);
    onPressMember(item, !isPressed);
  };
  return (
    <TouchableOpacity
      style={!type ? styles.item : styles.withType}
      onPress={onPressToMembers}>
      <Image
        circular
        size={SIZE}
        placeHolderType={'User'}
        style={styles.userImage}
        loaderType={'ActivityIndicator'}
        source={{uri: item.imageUrl ? item.imageUrl : ''}}
      />
      <View style={type && styles.textStyle}>
        <Text
          style={[
            type ? styles.titleSize : styles.name,
            isPressed && styles.isPressedStyle,
          ]}>
          {item?.firstName || item?.name}
        </Text>
        <Text
          style={[
            type ? styles.titleSize : styles.name,
            isPressed && styles.isPressedStyle,
          ]}>
          {item.lastName}
        </Text>
        {type && isPressed && (
          <PinkTick height={FONT_SIZE.small} width={FONT_SIZE.x8Large} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleSize: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    paddingHorizontal: responsiveWidth(0.5),
    textTransform: 'capitalize',
  },
  isPressedStyle: {
    color: Colors.primaryButton,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    paddingHorizontal: responsiveWidth(0.5),
    textTransform: 'capitalize',
  },
  userImage: {
    marginBottom: responsiveHeight(1),
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  name: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    alignSelf: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    width: responsiveWidth(20.9),
    textTransform: 'capitalize',
  },
  item: {
    alignItems: 'center',
    marginRight: responsiveWidth(1.5),
  },
  withType: {
    marginLeft: '5%',
    marginTop: responsiveHeight(1),
    flexDirection: 'row',
  },
  textStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'space-between',
    marginLeft: responsiveWidth(2),
  },
});

export default ConnectedMemberDesign;
