import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {StatusBar, StyleSheet} from 'react-native';
import {FONT_SIZE, IOS} from '../Constants';
import {Colors, Fonts} from '.';
const ELEVATION = {
  backgroundColor: 'white',
  shadowColor: '#000',
  shadowOffset: {
    width: 0,
    height: 1,
  },
  shadowOpacity: 0.22,
  shadowRadius: 2.22,
  elevation: 10,
};

const ROW = {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: '5%',
};

const SPACING = {
  s: responsiveFontSize(1),
  m: responsiveFontSize(2),
  l: responsiveFontSize(3),
  xl: responsiveFontSize(4),
};

const PICKER_STYLE = {
  height: responsiveHeight(5.5),
  normalPickerHeight: responsiveHeight(6),
  rightContainerAddVehicleSmall: responsiveWidth(32),
  rightContainerAddVehicle: responsiveWidth(90),
  rightContainerNormal: responsiveWidth(70),
};

const BORDERRADIUS = {
  borderRadius: responsiveFontSize(0.4),
};

const BORDERRADIUSNew = {
  borderRadius: responsiveFontSize(1.5),
};
const PICKERBORDERRADIUS = {
  borderRadius: responsiveFontSize(1.5),
};
const MAINCARDBORDERRADIUS = {
  borderRadius: responsiveFontSize(3),
};
const CARDBORDERRADIUS = {
  borderRadius: responsiveFontSize(2),
};
const STATUSBARHEIGHT = {
  paddingTop: IOS ? responsiveHeight(4) : StatusBar.currentHeight,
};

const LISTPADDINGBOTTOM = {
  paddingBottom: responsiveHeight(12),
};

const PADDINGBOTTOMNAVIGATIONBAR = {
  ...(IOS ? {paddingBottom: responsiveHeight(2)} : null),
};

const DISABLED = {
  opacity: 0.2,
};

const styleGlobels = StyleSheet?.create({
  container: {
    width: '96%',
    alignSelf: 'center',
    backgroundColor: Colors.garageRow,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    ...BORDERRADIUSNew,
    paddingVertical: '5%',
    marginBottom: responsiveFontSize(0.21),
  },
});

const globalStylesTextTab = StyleSheet?.create({
  title: {
    color: Colors?.white,
    fontSize: FONT_SIZE?.small,
    fontFamily: Fonts.light,
    textTransform: 'capitalize',
  },
});

export {
  styleGlobels,
  ELEVATION,
  ROW,
  BORDERRADIUS,
  STATUSBARHEIGHT,
  LISTPADDINGBOTTOM,
  SPACING,
  DISABLED,
  PICKER_STYLE,
  PADDINGBOTTOMNAVIGATIONBAR,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
  MAINCARDBORDERRADIUS,
  CARDBORDERRADIUS,
  globalStylesTextTab,
};
