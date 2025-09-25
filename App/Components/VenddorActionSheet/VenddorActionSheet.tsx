import React, {forwardRef, useEffect} from 'react';
import {StyleSheet} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {IOS} from '../../Constants';
import {SwitchVenddorConfirmation} from '../../Containers';
import {Venddor_Action_ModalTypes} from '../../Models';
import {UserData} from '../../Models/UserData';
import {Colors} from '../../Themes';

interface Props {
  type: Venddor_Action_ModalTypes;
  hostRef?: RBSheet;
  data?: UserData;
  onMatch?(): void;
  closeSheet?(): void;
  onButtonPress?(): void;
}

const VenddorActionSheet: React.FC<Props> = ({
  type,
  sheetHeight,
  openSheet,
  hostRef,
  data,
  onMatch,
  closeSheet,
  onButtonPress,
}) => {
  return (
    <RBSheet
      height={responsiveHeight(IOS ? 93 : 95)}
      ref={hostRef}
      closeOnDragDown={true}
      closeOnPressBack={true}
      closeOnPressMask={true}
      customStyles={{
        wrapper: styles.rbsheetwrapper,
        draggableIcon: styles.rbsheetdraggableIcon,
        container: styles.rbsheetcontainer,
      }}>
      <SwitchVenddorConfirmation
        closeModal={closeSheet}
        data={data}
        newVenddor={data}
        onButtonPress={onButtonPress}
        onConnectWithMuver={onMatch}
      />
    </RBSheet>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  rbsheetdraggableIcon: {
    backgroundColor: Colors.primaryBorderColor,
    height: 0,
  },
  rbsheetcontainer: {
    backgroundColor: '#242227',
    padding: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetwrapper: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
});

const Sheet = forwardRef<React.ElementRef<typeof RBSheet>, Props>(
  (props, ref) => <VenddorActionSheet {...props} hostRef={ref} />
);

Sheet.displayName = 'VenddorActionSheet';

module.exports = Sheet;

export default Sheet;
