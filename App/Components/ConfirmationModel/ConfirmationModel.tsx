import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, BORDERRADIUSNew} from '../../Themes/Helpers';
import GradientButton from '../GradientButton/GradientButton';
const Modal = ({closeModal, data, OkPressed, type}: any) => {
  const actionButton = (title: any, onPress: any) => {
    return (
      <TouchableOpacity
        style={[styles.buttonLogOut, title === 'Yes' && styles.buttonBorder]}
        onPress={onPress}>
        <Text style={styles.buttonTitle}>{title}</Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={styles.containerLogOut}>
      <View style={styles.modalContentContainerLogOut}>
        <Text style={styles.messageTitle}>{type}</Text>
        <Text numberOfLines={3} style={styles.messageTextLogOut}>
          {data}
        </Text>
      </View>
      <View style={styles.mainViewOfCloseButtonLogOut}>
        <GradientButton
          titleStyle={styles.buttonTitle}
          color={['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.05)']}
          style={styles.button}
          title="No"
          onPress={closeModal}
        />

        <GradientButton
          titleStyle={styles.buttonTitle}
          style={styles.button}
          title="Yes"
          onPress={OkPressed}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  messageText: {
    fontFamily: Fonts.bold,
    color: Colors.black,
    fontSize: FONT_SIZE.large,
    textAlign: 'center',
  },
  messageTextLogOut: {
    fontFamily: Fonts.regular,
    color: Colors.white,
    fontSize: responsiveFontSize(1.9),
    marginTop: '4%',
  },

  modalContentContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: '5%',
  },
  modalContentContainerLogOut: {
    paddingTop: responsiveHeight(5),
    paddingBottom: responsiveHeight(6),
  },

  buttonBorder: {
    borderLeftWidth: 1,
    borderRightWidth: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 10,
  },
  mainViewOfCloseButton: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  mainViewOfCloseButtonLogOut: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonLogOut: {
    color: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: Colors.primaryBorderColor,
    borderRightWidth: 1,
    height: responsiveFontSize(7),
    flex: 1,
  },

  buttonTitleLogout: {
    textTransform: 'uppercase',
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.small,
  },

  containerLogOut: {
    width: responsiveWidth(90),
    height: responsiveFontSize(29),
    backgroundColor: Colors.settingHeader,
    justifyContent: 'center',
    overflow: 'hidden',

    paddingBottom: responsiveHeight(2),
    paddingHorizontal: '7%',
    borderRadius: responsiveFontSize(1.5),
  },

  messageTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x2Large,
    marginBottom: '3%',
  },

  button: {
    width: '48.4%',
    height: responsiveHeight(5.8),
    ...BORDERRADIUSNew,
  },
  buttonTitle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },
});
export default Modal;
