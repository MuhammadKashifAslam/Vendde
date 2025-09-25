import React, {ReactElement, useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {FadeInUp} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton, TextInput} from '..';
import {FONT_SIZE, IOS} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  PICKERBORDERRADIUS,
  PICKER_STYLE,
  ROW,
} from '../../Themes/Helpers';
import {capitalizeFirstLertter} from '../../Utilities';
import GetOptions from './GetOptions';

export interface Props {
  options?: any;
  style?: ViewStyle;
  currentOpenPicker?: string;
  setcurrentOpenPicker?(val: any): void;
  rightBig?: boolean;
  rightSmall?: boolean;
  equal?: boolean;
  title?: string;
  value?: string;
  type?: 'FilterPicker' | 'NormalPicker' | 'SmallPicker' | 'AddVehicle';
  component?: ReactElement;
  withSwitch?: boolean;

  color?: string;

  specialtitle?: any;
  disable?: boolean;
  onChangeText?(value: any): void;
  editable?: boolean;
  showTextInput?: boolean;
  disableTextInput?: boolean;
  longText?: boolean;
  onOptionSelect?(val: any): void;
  direction?: 'Up' | 'Down';
  titleStyle?: any;
  optionsView?: StyleProp<ViewStyle>;
  pickerTextStyle?: StyleProp<ViewStyle>;
  titleContainer?: StyleProp<ViewStyle>;
  hideTitle?: boolean;
  optionsContainer?: StyleProp<ViewStyle>;
  openPicker?: boolean;
  normalPickerFunction?: any;
  delay?: any;
  pickerWithRowShow?: boolean;
}

const AddVehiclePicker: React.FC<Props> = ({
  options,
  currentOpenPicker,
  setcurrentOpenPicker,
  rightBig,
  equal,
  title,
  titleStyle,
  rightSmall,
  value,
  type,
  component,
  withSwitch,
  color,
  specialtitle,
  disable,
  editable,
  showTextInput,
  disableTextInput,
  onChangeText,
  longText,
  style,
  onOptionSelect,
  direction,
  optionsView,
  titleContainer,
  hideTitle,
  optionsContainer,
  openPicker,
  normalPickerFunction,
  delay,
  pickerWithRowShow,
  pickerTextStyle,
}) => {
  const [selectedOption, setselectedOption]: any = useState(value);
  const [showOptions, setshowOptions]: any = useState(false);
  const onOptionPressed = (option: any) => {
    setselectedOption(option.name);

    if (setcurrentOpenPicker && currentOpenPicker) {
      setcurrentOpenPicker('');
    }
    setshowOptions(false);

    onOptionSelect(option);
  };

  const onPress = () => {
    let length = 0;

    length = options?.length;
    if (length > 0) {
      setshowOptions((p: any) => !p);
    }

    if (setcurrentOpenPicker) {
      if (length > 0) {
        showOptions ? setcurrentOpenPicker('') : setcurrentOpenPicker(title);
      } else {
        setcurrentOpenPicker('');
      }
    }
  };

  useEffect(() => {
    setshowOptions(openPicker);
  }, [openPicker]);

  useEffect(() => {
    if (currentOpenPicker && currentOpenPicker === title) {
      setshowOptions(true);
    } else {
      setshowOptions(false);
    }
  }, [currentOpenPicker]);

  const closePicker = () => {
    setcurrentOpenPicker?.('');
  };
  const normalPickerOptionOpener = () => {
    normalPickerFunction && normalPickerFunction(), onPress();
  };
  return type === 'NormalPicker' ? (
    <View style={[styles.container, showOptions && styles.openPicker, style]}>
      {hideTitle ? null : (
        <TouchableWithoutFeedback onPress={closePicker}>
          <View style={[styles.leftContainer, titleContainer]}>
            <Text style={[styles.title, titleStyle]}>{title}</Text>
          </View>
        </TouchableWithoutFeedback>
      )}

      <TouchableOpacity
        disabled={!editable}
        style={[
          styles.optionsView,
          rightBig ? styles.rightBig : styles.equal,
          optionsView,
        ]}
        onPress={normalPickerOptionOpener}>
        <Text
          style={[
            styles.selectedText,
            longText ? {fontSize: responsiveFontSize(1.4)} : null,
            !editable ? styles.colorchange : null,
          ]}>
          {/* {selectedOption} */}
          {value ? ('' + value).replace(/^\s+|\s+$/g, '') : ''}
        </Text>

        <ArrowButton color={Colors.white} type={showOptions ? 'up' : 'down'} />
      </TouchableOpacity>

      {showOptions && (
        <GetOptions
          style={[optionsContainer]}
          rightBig={rightBig}
          options={options}
          {...(longText ? {longText} : null)}
          {...(direction ? {direction: direction} : null)}
          onOptionPressed={onOptionPressed}
        />
      )}
    </View>
  ) : type === 'SmallPicker' ? (
    <View
      style={[
        styles.container,
        showOptions && styles.openPicker,
        disable ? {opacity: 0.5} : {opacity: 1},
        style,
      ]}>
      <View
        style={[
          styles.titleContainer,
          {backgroundColor: Colors?.greyText},
          rightBig ? {width: responsiveWidth(22.2)} : {},
          specialtitle
            ? {
                width: responsiveWidth(10),
                borderRadius: 0,
                alignItems: 'center',
                margin: 0,
              }
            : {},
        ]}>
        {specialtitle ? (
          <Text style={[styles.title, disable && {color: Colors?.dimWhite}]}>
            &
          </Text>
        ) : (
          <Text style={styles.titleForSmall}>{title}</Text>
        )}
      </View>
      <TouchableOpacity
        disabled={specialtitle ? disable : false}
        style={[
          styles.optionsView,
          {
            width: responsiveWidth(22.3),
            alignItems: 'center',
            backgroundColor: Colors?.optionsView,
          },
          specialtitle
            ? {
                borderRadius: 0,
                borderTopRightRadius: 10,
                borderBottomRightRadius: 10,
              }
            : {},
          optionsView,
        ]}
        // disabled={disabled}
        onPress={onPress}>
        <Text
          style={[
            styles.selectedOptionText,
            {
              alignContent: 'center',
              color: Colors.white,
              fontFamily: Fonts.bold,
              fontSize: responsiveFontSize(1.5),
              paddingRight: '20%',
              paddingBottom: '3%',
            },
          ]}>
          {value ? ('' + value).replace(/^\s+|\s+$/g, '') : ''}
        </Text>

        <ArrowButton color={Colors.lightText} type={'down'} />
      </TouchableOpacity>

      {showOptions && (
        <GetOptions
          style={[optionsContainer]}
          options={options}
          onOptionPressed={onOptionPressed}
        />
      )}
    </View>
  ) : type === 'FilterPicker' ? (
    <>
      {/* <Animated.View {...(delay ? {entering: FadeInUp.duration(delay)} : null)}> */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={[
          filterPickerStyle.container,
          showOptions
            ? {
                marginBottom: responsiveFontSize(-1),
                marginTop: 0,
                borderRadius: 0,
                borderTopRightRadius: responsiveFontSize(1),
                borderTopLeftRadius: responsiveFontSize(1),
              }
            : null,
          style,
        ]}
        onPress={() => {
          component ? setshowOptions((p) => !p) : null;
        }}>
        <Text
          style={[
            filterPickerStyle.title,
            showOptions && styles?.middleTextStyle,
          ]}>
          {title}
        </Text>
        <ArrowButton
          size={responsiveFontSize(3)}
          color={color || Colors.darkGrayNew}
          type={showOptions ? 'up' : 'down'}
        />

        {withSwitch ? <Text /> : null}
      </TouchableOpacity>

      {showOptions ? component : null}
      {/* </Animated.View> */}
    </>
  ) : (
    <View
      style={[
        styles.container,
        styles?.pickerColumnContainer,
        pickerWithRowShow && styles?.pickerWithRowStyle,
        showOptions && styles.openPicker,
        style,
      ]}>
      {hideTitle ? null : (
        <TouchableWithoutFeedback onPress={closePicker}>
          <View
            style={[
              styles.leftContainer,
              styles.titleContainerColumnView,
              styles.addVehicleLeftContainer,
              titleContainer,
            ]}>
            <Text style={[styles.title, styles?.titleColumnStyle, titleStyle]}>
              {title}
            </Text>
          </View>
        </TouchableWithoutFeedback>
      )}
      {showTextInput ? (
        <TextInput
          maxLength={30}
          editable={!disableTextInput}
          style={[
            styles.optionsView,
            styles?.trimColumnStyle,
            // styles.textInput,
            rightBig ? {width: responsiveWidth(90)} : {},
          ]}
          onChangeText={onChangeText}
          placeholder={`Enter ${capitalizeFirstLertter(title + '')} `}
          placeholderTextColor={Colors.lightText}
        />
      ) : (
        <TouchableOpacity
          disabled={!editable}
          style={[
            styles.optionsView,
            styles.addVehicleRightContainer,
            pickerWithRowShow && styles?.pickerWithRowStyle,
            styles?.pickerColumnOption,
            rightSmall && styles.rightSmall,
            !pickerWithRowShow && equal && styles.equal,
            optionsView,
          ]}
          onPress={onPress}>
          <Text
            style={[
              styles.selectedText,
              pickerTextStyle,
              longText ? {fontSize: responsiveFontSize(1.4)} : null,
              !editable ? styles.colorchange : null,
            ]}>
            {/* {selectedOption} */}
            {value ? ('' + value).replace(/^\s+|\s+$/g, '') : ''}
          </Text>

          <ArrowButton
            color={!editable ? Colors.grey : Colors.white}
            type={showOptions ? 'up' : 'down'}
          />
        </TouchableOpacity>
      )}
      {showOptions && (
        <GetOptions
          style={[optionsContainer]}
          rightBig={rightBig}
          pickerWithRowShow={pickerWithRowShow}
          rightSmall={rightSmall}
          equal={equal}
          type={type}
          options={options}
          {...(longText ? {longText} : null)}
          {...(direction ? {direction: direction} : null)}
          onOptionPressed={onOptionPressed}
        />
      )}
    </View>
  );
};

AddVehiclePicker.defaultProps = {
  type: 'AddVehicle',
  direction: 'Down',
  editable: true,
};

const filterPickerStyle = StyleSheet.create({
  container: {
    ...ROW,
    ...BORDERRADIUSNew,
    paddingHorizontal: '4%',
    width: '96%',
    alignSelf: 'center',
    marginBottom: responsiveFontSize(0.2),
    backgroundColor: Colors?.garageRow,
    height: PICKER_STYLE.height + responsiveHeight(1),
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
    textTransform: 'capitalize',
  },
});

// styles
const styles = StyleSheet.create({
  container: {
    ...BORDERRADIUS,
    marginVertical: responsiveHeight(0.2),
    height: PICKER_STYLE.height,
    width: PICKER_STYLE.rightContainerAddVehicle,
  },

  openPicker: {
    ...(IOS ? {zIndex: 1} : null),
  },
  title: {
    color: Colors.darkText,
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.medium,
    textTransform: 'uppercase',
  },
  titleForSmall: {
    color: Colors.darkText,
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.4),
    textTransform: 'uppercase',
    backgroundColor: Colors?.greyText,
    paddingTop: responsiveHeight(2),
    width: responsiveWidth(22.3),
    height: PICKER_STYLE.height,
    textAlign: 'center',
  },
  leftContainer: {
    flex: 1,

    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: '3%',
    ...BORDERRADIUS,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },

  addVehicleLeftContainer: {
    paddingLeft: 0,
  },
  leftSmallContainer: {
    flex: 1,
    backgroundColor: '#8B8B8B',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'center',
    // paddingLeft: '3%',

    ...BORDERRADIUS,
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
  },
  rightBig: {
    width: PICKER_STYLE.rightContainerNormal,
  },

  rightSmall: {
    width: PICKER_STYLE.rightContainerAddVehicleSmall,
  },

  equal: {
    width: '50%',
  },
  selectedText: {
    color: Colors.darkText,
    flex: 1,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
    paddingLeft: responsiveWidth(1.5),
  },
  optionsView: {
    height: '100%',

    // paddingBottom: '0.5%',
    justifyContent: 'center',
    backgroundColor: Colors.optionsView,
    flexDirection: 'row',
    zIndex: 2,
    alignItems: 'center',
    // justifyContent: 'space-between',
    paddingHorizontal: '3%',
    width: responsiveWidth(45),
    ...BORDERRADIUS,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  addVehicleRightContainer: {
    backgroundColor: Colors.primaryBorderColor,
    borderColor: Colors.greyText,
    borderWidth: StyleSheet.hairlineWidth,
    borderTopLeftRadius: BORDERRADIUS.borderRadius,
    borderBottomLeftRadius: BORDERRADIUS.borderRadius,

    width: PICKER_STYLE.rightContainerAddVehicle,
  },
  colorchange: {
    color: Colors?.lightText,
    opacity: 0.35,
  },
  optionsSmallView: {
    flex: 1,
    height: '100%',
    // marginLeft: '0.5%',
    justifyContent: 'center',
    backgroundColor: Colors?.primaryBorderColor,
    flexDirection: 'row',
    // paddingLeft: '3%',
    // zIndex: 2,
    alignItems: 'center',
    // justifyContent: 'space-between',

    // width: responsiveWidth(45),
    ...BORDERRADIUS,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
  },
  optionsWrapper: {
    position: 'absolute',
    backgroundColor: Colors?.primaryBorderColor,
    width: '50%',
    zIndex: 4,
    right: 0,
    maxHeight: responsiveHeight(45),
    top: responsiveHeight(4.2),
  },
  optionsSmallWrapper: {
    position: 'absolute',
    backgroundColor: Colors?.primaryBorderColor,
    width: '50%',
    zIndex: 4,
    right: 0,
    maxHeight: responsiveHeight(45),
    top: responsiveHeight(4.2),
  },
  pickerColumnContainer: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    height: responsiveHeight(9.7),
    justifyContent: 'flex-start',
  },
  openPickerStyle: {
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  pickerColumnOption: {
    width: '100%',

    ...PICKERBORDERRADIUS,
    borderTopLeftRadius: responsiveFontSize(1.5),
    borderBottomLeftRadius: responsiveFontSize(1.5),
    backgroundColor: Colors?.pickerNewColor,
    height: responsiveHeight(5.5),
    marginTop: responsiveHeight(0),
  },
  titleContainerColumnView: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  titleColumnStyle: {
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
    marginLeft: responsiveHeight(1),
  },
  trimColumnStyle: {
    width: responsiveWidth(90),
    height: responsiveHeight(6),
    ...PICKERBORDERRADIUS,
    backgroundColor: Colors?.pickerNewColor,
  },
  pickerWithRowStyle: {
    width: responsiveWidth(44),
  },
  middleTextStyle: {
    textTransform: 'capitalize',
  },
});

export default AddVehiclePicker;
