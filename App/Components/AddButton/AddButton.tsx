import React from 'react';
import {StyleSheet, TouchableOpacity} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Add} from '../../Images/SVGIcons/SvgIcons';
import {BORDERRADIUS, BORDERRADIUSNew, ELEVATION} from '../../Themes/Helpers';
import {Colors} from '../../Themes';

const AddButton = ({onPress, disable, containerStyle}: any) => {
  
  return (
    <TouchableOpacity
      style={[styles.icon, containerStyle]}
      onPress={onPress}
      disabled={disable ? true : false}>
      <Add
        color={'white'}
        height={responsiveFontSize(4)}
        width={responsiveFontSize(4)}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    alignItems: 'center',
    flexDirection: 'row',

    marginRight: responsiveWidth(5),
  },
  icon: {
    // ...ELEVATION,
    backgroundColor: Colors?.newNotSelectedPrimary,
    ...BORDERRADIUSNew,
    height: responsiveFontSize(10),
    width: responsiveFontSize(10),
    marginVertical: responsiveWidth(1),
    marginHorizontal: responsiveWidth(1),
    justifyContent: 'center',
    alignItems: 'center',
    // borderWidth: StyleSheet.hairlineWidth,
    borderColor: Colors?.greyText,
  },
});

export default AddButton;
