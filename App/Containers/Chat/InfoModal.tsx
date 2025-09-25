import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CrossButton, Modal} from '../../Components';
import {Fonts, Colors} from '../../Themes';

export interface Props {
  closeModal(): void;
  visible: boolean;
}

const InfoModal: React.FC<Props> = ({closeModal, visible}) => {
  return (
    <Modal closeModal={closeModal} visible={visible}>
      <View style={styles.container}>
        <CrossButton onPress={closeModal} />
        <View style={styles.infoTextWrapper}>
          <Text style={styles.infoText}>
            {
              'Once you match with a Venddor, you will unlock the ability to chat with them directly by clicking on their avatar above.\n\nNeed help with something? An agent at VENDEE is always at your service with or without a Venddor match.'
            }
          </Text>
        </View>
      </View>
    </Modal>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors?.primaryBorderColor,
    width: responsiveWidth(90),
    alignSelf: 'center',
    alignItems: 'flex-start',
    paddingBottom: '5%',
  },
  infoTextWrapper: {paddingHorizontal: '5%'},
  infoText: {
    color: 'white',
    fontSize: responsiveHeight(2),
    fontFamily: Fonts.regular,
    textAlign: 'center',
  },
});

export default InfoModal;
