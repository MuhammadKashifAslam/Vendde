import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Colors} from '../../Themes';
import {Button, GradientButton, MiddleText} from '../';
import {responsiveWidth} from 'react-native-responsive-dimensions';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {FONT_SIZE} from '../../Constants';

export interface Props {
  onNoPress(): void;
  onYesPress(): void;
}

const OnSaveModal: React.FC<Props> = ({onNoPress, onYesPress}) => {
  return (
    <View style={styles.container}>
      <MiddleText
        size={2.5}
        isBold
        style={styles.text}
        text="Overwrite Personal Details"
      />

      <MiddleText
        style={[styles.text, styles.description]}
        text="Do you wish to overwrite your current Personal Details with the information from your Driver’s License, including replacing your profile photo?"
      />

      <GradientButton
        style={styles.button}
        titleStyle={styles.buttonTitle}
        color={Colors?.primaryGradientUnselected}
        title={'No, keep info as it is'}
        onPress={onNoPress}
      />

      <GradientButton
        style={styles.button}
        titleStyle={styles.buttonTitle}
        title={'Yes, use Driver’s License'}
        onPress={onYesPress}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  text: {
    color: Colors.white,
    textAlign: 'left',
  },
  description: {
    lineHeight: FONT_SIZE?.x5Large,
    marginTop: 0,
    marginBottom: '12%',
    textTransform: 'none',
    fontSize: FONT_SIZE?.large,
    letterSpacing: 1,
  },

  button: {
    marginTop: '2%',
    width: '100%',
  },
  buttonTitle: {
    textTransform: 'none',
  },
});

export default OnSaveModal;
