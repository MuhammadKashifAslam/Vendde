import {Text, TextInput} from 'react-native';
import Colors from '../Themes/Colors';
import {Fonts} from '../Themes';
import {FONT_SIZE} from '../Constants';

let styles = {
  color: Colors.darkText,
  fontFamily: Fonts.regular,
  fontSize: FONT_SIZE.medium,
};
/////  TEXT DEFAULT PROPS  /////
Text.defaultProps = Text?.defaultProps || {};
Text.defaultProps.allowFontScaling = false;
let propsText = {
  ...Text?.defaultProps?.style,
  ...styles,
};
Text.defaultProps.style = propsText;

/////  TEXTINPUT DEFAULT PROPS  /////
TextInput.defaultProps = TextInput?.defaultProps || {};
TextInput.defaultProps.allowFontScaling = false;
let propsTextInput = {
  ...TextInput?.defaultProps?.style,
  ...styles,
};
TextInput.defaultProps.style = propsTextInput;

//TODO: To Disable the font scalling from user setting because it is not handled yet! need to test that
