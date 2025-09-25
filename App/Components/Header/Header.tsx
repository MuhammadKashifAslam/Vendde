//eslint-disable-next-line
import React, {ReactElement, useRef, useState} from 'react';
// eslint-disable-next-line @typescript-eslint/no-unused-vars

import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {
  CrossButton,
  Image,
  VenddeContactSheet,
  LinearGradient,
} from '../../Components';
import {FONT_SIZE, IOS} from '../../Constants';
import useSafeAreaStyle from '../../CustomHooks/safeAreaStyle';
import {Arrow, ArrowBack, Cross, Live} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {ROW} from '../../Themes/Helpers';

export interface Props {
  item?: any;
  onBackPress?(): void;
  title?: string;
  rightComponent?: ReactElement;
  onrightComponentPress?(): void;
  onpressToOpenModal?(): void;
  type?: 'Setting_Header' | 'chat_Header' | 'isGradient';
  subTitle?: string;
  TextIncrease?: Boolean;
  translucent?: boolean;
  style?: StyleProp<ViewStyle>;
  muver?: any;
  Icon?: any;
  picture?: any;
  typing?: any;
  titleStyle?: any;
  text?: string;
  isNestedTitle?: string;
  isNestedTitleStyle?: any;
  iconStyle?: StyleProp<ViewStyle>;
  iconColor?: string;
}

const Header: React.FC<Props> = ({
  onBackPress,
  translucent,
  title,
  Icon,
  rightComponent,
  text,
  type,
  subTitle = null,
  style,
  muver,
  picture,
  typing,
  titleStyle,
  isNestedTitle,
  isNestedTitleStyle,
  iconStyle,
  iconColor,
}) => {
  const safeAreaStyle = useSafeAreaStyle();

  const VenddeContactActionSheetRef = useRef<RBSheet>(null);

  const openSheet = () => {
    VenddeContactActionSheetRef?.current?.open();
  };
  const closeSheet = () => {
    VenddeContactActionSheetRef?.current?.close();
  };

  let BackBtn =
    type === 'Setting_Header' || type === 'isGradient' ? Arrow : Cross;
  let HeaderTag = type === 'isGradient' ? LinearGradient : View;

  return type === 'chat_Header' ? (
    <View style={[styles.chatContainer, safeAreaStyle, style]}>
      <TouchableOpacity style={styles.chatHeaderButtons} onPress={onBackPress}>
        <Arrow
          height={responsiveFontSize(3)}
          width={responsiveFontSize(3)}
          color={Colors.white}
          style={styles.backButtonIcon}
        />
      </TouchableOpacity>
      <View>
        {title?.replace(/^\s+|\s+$/g, '') === 'Vendde' ? (
          <Image
            placeHolderType={'User'}
            circular
            size={responsiveHeight(5)}
            style={styles.chatUserImageView}
            resizeMode={'cover'}
            source={require('../../Images/logo.png')}
            // TODO: why inline require?
          />
        ) : (
          <Image
            placeHolderType={'User'}
            circular
            size={responsiveHeight(5)}
            style={styles.chatUserImageView}
            resizeMode={'cover'}
            source={{uri: picture ? picture : ''}}
          />
        )}
      </View>
      <View style={styles.chatsHeaderTextContainer}>
        <Text style={styles.headerText}>{title}</Text>
        {typing && <Text style={styles.chatTyping}>typing...</Text>}
      </View>
      <View style={styles.Box} />
    </View>
  ) : (
    <HeaderTag
      style={[
        type === 'Setting_Header' ? styles.settingContainer : styles.container,
        translucent && !IOS ? null : safeAreaStyle,
        style,
      ]}
      {...(type === 'isGradient' ? {firstColor: '#333333'} : null)}
      {...(type === 'isGradient' ? {lastColor: '#1F1F1F'} : null)}>
      <TouchableOpacity
        onPress={onBackPress}
        style={[
          type === 'Setting_Header' || type === 'isGradient'
            ? styles.backButton
            : styles.iconWrapper,
          iconStyle,
        ]}>
        <BackBtn
          onPress={onBackPress}
          height={FONT_SIZE.x3Large}
          width={FONT_SIZE.x6Large}
          color={iconColor || Colors.white}
          style={styles.backButtonIcon}
        />
      </TouchableOpacity>
      {isNestedTitle ? (
        <View style={styles.titleContainer}>
          <Text numberOfLines={1} style={[styles.headerText, titleStyle]}>
            {title}
          </Text>
          {isNestedTitle && (
            <Text style={[styles?.nestedTextStyle, isNestedTitleStyle]}>
              {isNestedTitle}
            </Text>
          )}
        </View>
      ) : (
        <Text numberOfLines={1} style={[styles.headerText, titleStyle]}>
          {title}
        </Text>
      )}
      {subTitle && <Text style={styles.sub_title}>{subTitle}</Text>}

      <TouchableOpacity
        disabled={
          rightComponent ? true : null
          //dont remove this condition
        }
        style={[styles.headerButtons, !muver && styles.lifeStyleQuiz]}
        onPress={openSheet}>
        {rightComponent}
        {muver ? (
          <>
            <Text style={styles.chatText}>{text ? text : ''}</Text>
            <View>
              <Image
                circular
                size={responsiveFontSize(5)}
                style={styles.userImageView}
                source={muver?.type ? muver?.imageUrl : {uri: muver?.imageUrl}}
              />
              <View style={styles.personImageView}>
                <Live height={FONT_SIZE.large} width={FONT_SIZE.large} />
              </View>
            </View>
          </>
        ) : null}
      </TouchableOpacity>
      <VenddeContactSheet
        closeSheet={closeSheet}
        data={muver}
        ref={VenddeContactActionSheetRef}
      />
    </HeaderTag>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#242227',
  },
  button: {
    backgroundColor: Colors?.dimWhite,
    width: '49%',
    borderRadius: 3,
    color: Colors.white,
    height: responsiveHeight(7),
    textAlign: 'center',
    justifyContent: 'center',
    borderColor: Colors?.greyText,
    marginLeft: responsiveWidth(0.4),
  },

  lifeStyleQuiz: {
    width: responsiveWidth(17),
  },
  userImageView: {
    marginLeft: '10%',
    borderWidth: 1.5,
    borderColor: Colors.greyText,
  },
  chatUserImageView: {
    marginRight: responsiveFontSize(1),
    marginLeft: responsiveFontSize(2),
    borderWidth: 1.5,
    borderColor: Colors.greyText,
  },
  chatsHeaderTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  Box: {
    height: responsiveFontSize(3),
    alignItems: 'center',
    width: responsiveFontSize(6),
  },
  personImageView: {
    height: responsiveHeight(1),
    width: responsiveHeight(1),
    borderRadius: responsiveHeight(2) / 2,
    borderColor: Colors.white,
    bottom: responsiveHeight(1.5),
    marginLeft: responsiveWidth(8),
  },
  chatText: {
    color: Colors.white,
    fontSize: FONT_SIZE.extraSmall,
    marginBottom: responsiveHeight(1),
    marginRight: responsiveWidth(3),
  },
  icon: {
    height: '100%',
    width: '100%',
  },

  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    marginRight: responsiveWidth(3),
    alignItems: 'center',
    // backgroundColor: 'red',
  },

  headerText: {
    color: Colors.darkText,
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
  },

  settingContainer: {
    width: '100%',
    backgroundColor: Colors.settingHeader,
    ...ROW,
    paddingHorizontal: 0,
  },
  backButton: {
    padding: '4%',
  },
  backButtonIcon: {
    transform: [{rotateY: '180deg'}],
  },
  iconWrapper: {
    padding: responsiveFontSize(2),
  },
  chatContainer: {
    width: '100%',
    backgroundColor: Colors.settingHeader,
    ...ROW,
    paddingHorizontal: 0,
    paddingBottom: responsiveHeight(1),
    marginBottom: responsiveHeight(1),
  },
  chatHeaderButtons: {
    paddingLeft: '5%',
    // paddingVertical: responsiveHeight(2), shahzeb
  },

  chatHeaderText: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.medium,
    textTransform: 'capitalize',
  },
  chatTyping: {
    color: Colors.white,
    fontSize: responsiveHeight(1.5),
  },
  sub_title: {
    textAlign: 'left',
    color: Colors.white,
    fontSize: 18,
    fontFamily: Fonts.bold,
  },

  nestedTextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.light,
  },
});

const MemodFuncComponent = React.memo(Header);
export default MemodFuncComponent;
