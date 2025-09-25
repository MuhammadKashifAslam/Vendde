import React, {useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, Modal} from '../';
import {ASYNC_VAR} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, ELEVATION} from '../../Themes/Helpers';
import {getFromAsyncStorage} from '../../Utilities';

const CustomAlert = () => {
  const data = useRef('');
  const [modalVisible, setmodalVisible] = useState(false);

  const closeModal = async () => {
    setmodalVisible(false);
    data.current = '';

    //TODO:
    let error = await getFromAsyncStorage(ASYNC_VAR.ERROR);
    if (error.success && error.value) {
      let val = JSON.parse(error.value);
    }
  };

  // useEffect(() => {
  //   EventRegister.addEventListener(EVENT_LISTENER, (message) => {
  //     data.current = message;
  //     setmodalVisible(true);
  //   });

  //   return function cleanup() {
  //     EventRegister.removeEventListener(EVENT_LISTENER);
  //   };
  // }, []);

  return (
    <View>
      <Modal visible={modalVisible} closeModal={closeModal}>
        <View style={styles.container}>
          <Text style={styles.messageText}>{data.current}</Text>
          <Button title={'Ok'} onPress={closeModal} style={styles.button} />
        </View>
      </Modal>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'center',
    ...BORDERRADIUS,
    justifyContent: 'space-between',
    paddingTop: '5%',
    width: responsiveWidth(90),
    paddingHorizontal: '5%',
    ...ELEVATION,
    backgroundColor: Colors.optionsView,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors.drawer,
  },

  messageText: {
    fontFamily: Fonts.bold,
    color: Colors.alertRed,
    fontSize: responsiveFontSize(2),
    textAlign: 'center',
  },

  button: {
    paddingHorizontal: '3%',
    backgroundColor: 'transparent',
    alignSelf: 'flex-end',
  },
});

export default CustomAlert;
