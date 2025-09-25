import React, {forwardRef} from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors} from '../../../Themes';
import VenddeAssuranceModal from '../VenddeAssuranceModal';

export interface AssuranceRBsheet {
  data: any;
  rbSheetStyleContainer?: StyleProp<ViewStyle>;
  draggableIcon?: StyleProp<ViewStyle>;
}

const AssurancesRBSheet = forwardRef<RBSheet, AssuranceRBsheet>(
  ({rbSheetStyleContainer, draggableIcon, data}, ref) => {
    return (
      <RBSheet
        ref={ref}
        height={responsiveHeight(90)}
        closeOnPressMask={true}
        openDuration={300}
        dragFromTopOnly={data?.detailImage ? true : false}
        closeDuration={300}
        customStyles={{
          wrapper: styles.wrapper,
          draggableIcon: styles.rbsheetdraggableIcon,
          container: styles.rbsheetcontainer,
        }}
        closeOnDragDown={true}
        closeOnPressBack={true}>
        <VenddeAssuranceModal data={data} />
      </RBSheet>
    );
  }
);

const styles = StyleSheet.create({
  rbsheetcontainer: {
    paddingTop: 0,
    alignItems: 'center',
    borderTopEndRadius: responsiveFontSize(3),
    borderTopStartRadius: responsiveFontSize(3),
    backgroundColor: '#323036',
  },

  wrapper: {
    backgroundColor: 'rgba(52, 52, 52, 0.7)',
  },

  rbsheetdraggableIcon: {
    backgroundColor: Colors.dimWhite,
    width: responsiveWidth(25),
    marginVertical: responsiveHeight(2.5),
  },
});

export default AssurancesRBSheet;
