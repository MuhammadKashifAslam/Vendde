import React, {forwardRef} from 'react';
import {StyleSheet} from 'react-native';

import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {UserData} from '../../Models/UserData';
import {Colors} from '../../Themes';
import ContactModal from '../ContactModal/ContactModal';
interface Props {
  hostRef?: RBSheet;
  data?: UserData;
  closeSheet(): void;
}

const VenddeContactSheet: React.FC<Props> = ({hostRef, data, closeSheet}) => {
  return (
    <RBSheet
      height={responsiveHeight(45)}
      ref={hostRef}
      closeOnDragDown={true}
      closeOnPressBack={true}
      closeOnPressMask={true}
      customStyles={{
        wrapper: styles.rbsheetwrapper,
        draggableIcon: styles.rbsheetdraggableIcon,
        container: styles.rbsheetcontainer,
      }}>
      <ContactModal muver={data} closeModal={closeSheet} />
    </RBSheet>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  rbsheetcontainer: {
    backgroundColor: '#242227',
    padding: 10,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
  },
  rbsheetdraggableIcon: {
    backgroundColor: Colors.primaryBorderColor,
    height: 0,
  },
  rbsheetwrapper: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
});

const Sheet = forwardRef<React.ElementRef<typeof RBSheet>, Props>(
  (props, ref) => <VenddeContactSheet {...props} hostRef={ref} />
);

Sheet.displayName = 'VenddeContactSheet';

module.exports = Sheet;

export default Sheet;

// export default VenddeContactSheet;
