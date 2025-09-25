import React from 'react';
import {
  Modal as RNModal,
  ModalProps,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ToastSystem} from '../../Containers';
////
export interface Props extends ModalProps {
  visible?: boolean;
  animationType?: 'fade' | 'none' | 'slide';
  contentStyle?: StyleProp<ViewStyle>;
  closeModal?(): any;
  backhandler?(): any;
  statusBarTranslucent?: boolean;
}

const Modal: React.FC<Props> = ({
  children,
  visible,
  animationType,
  contentStyle,
  closeModal,
  backhandler,
  statusBarTranslucent,
}) => {
  return (
    <RNModal
      visible={visible}
      onRequestClose={backhandler || closeModal}
      animationType={animationType}
      transparent
      statusBarTranslucent={statusBarTranslucent}>
      <View style={styles.container} >
        <TouchableOpacity style={styles.touchableArea} onPress={closeModal} />
        <View style={[styles.modalContentContainer, contentStyle]}>
          {children}
        </View>
      </View>
      <ToastSystem />
    </RNModal>
  );
};

Modal.defaultProps = {
  animationType: 'fade',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(100),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(17, 16, 20, 0.9)',
  },
  touchableArea: {
    position: 'absolute',
    flex: 1,
    height: responsiveHeight(110),
    width: responsiveWidth(100),
  },
  modalContentContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Modal;
