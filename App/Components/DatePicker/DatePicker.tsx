import React, {useState} from 'react';
import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import DatePicker from 'react-native-date-picker';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton, TextInput} from '..';
import {
  dateFormat,
  DatePlaceHolder,
  FONT_SIZE,
  MyTouchableOpacity,
  timeDateFormat,
} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';

export interface Props {
  style?: StyleProp<ViewStyle>;
  itemStyle?: StyleProp<ViewStyle>;
  itemContainerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<ViewStyle>;
  width?: any;
  onPressSave(date: any): void;
  setmodalType?(): void;
  type?: 'text' | 'default';
  title?: string;
  maximumDate?: any;
  minimumDate?: any;
  disabled?: boolean;
  selectedDate?: any;
  nullByDefault?: boolean;
  placeHolder?: string;
  dropDownIcon?: boolean;
  mode?: any;
}

const AddButton: React.FC<Props> = ({
  style,
  onPressSave,
  type,
  title,
  maximumDate,
  minimumDate,
  disabled = false,
  selectedDate,
  itemStyle,
  itemContainerStyle,
  placeHolder,
  children,
  titleStyle,
  dropDownIcon,
  mode,
}) => {
  const [modelOpen, setModelOpen] = useState(false);

  const openModal = () => {
    setModelOpen(true);
  };
  const onConfirm = (newDate) => {
    setModelOpen(false);
    onPressSave && onPressSave(newDate);
  };
  return (
    <View style={[styles.container, style]}>
      <MyTouchableOpacity disabled={disabled} onPress={openModal}>
        {children ? (
          children
        ) : type === 'text' ? (
          <Text
            style={[
              styles.text,
              {color: !disabled ? Colors.primaryButton : Colors.white},
            ]}>
            {' '}
            {selectedDate
              ? mode === 'time'
                ? timeDateFormat(selectedDate)
                : dateFormat(selectedDate)
              : null}
          </Text>
        ) : (
          <>
            <TextInput
              isCarFaxCapital
              title={title}
              titleStyle={titleStyle ? titleStyle : null}
              editable={false}
              containerStyle={[itemContainerStyle]}
              placeholder={
                placeHolder
                  ? placeHolder
                  : `Date of Birth (${DatePlaceHolder}) `
              }
              placeholderTextColor={Colors.dimWhite}
              style={[itemStyle]}
              value={
                selectedDate
                  ? mode === 'time'
                    ? timeDateFormat(selectedDate)
                    : dateFormat(selectedDate)
                  : ''
              }
            />
            {dropDownIcon ? (
              <MyTouchableOpacity
                style={[
                  styles?.dropDrownStyle,
                  mode === 'time' ? styles?.timePicker : null,
                ]}
                onPress={openModal}>
                <ArrowButton
                  size={responsiveFontSize(2.5)}
                  color={Colors.white}
                  type={'down'}
                />
              </MyTouchableOpacity>
            ) : null}
          </>
        )}
      </MyTouchableOpacity>

      <DatePicker
        modal
        mode={mode || 'date'}
        open={modelOpen}
        date={selectedDate || new Date()}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
        textColor={Colors.primaryButton}
        style={styles.picker}
        onConfirm={onConfirm}
        onCancel={() => setModelOpen(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...BORDERRADIUS,
    alignSelf: 'center',
    width: '100%',
  },
  text: {
    textAlign: 'right',
    color: Colors.white,
    width: responsiveWidth(33),
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
  },
  textRight: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(15),
    textAlign: 'right',
  },

  picker: {
    width: responsiveFontSize(90),
    marginVertical: responsiveWidth(5),
    backgroundColor: Colors.primaryBorderColor,
    alignSelf: 'center',
    height: responsiveHeight(34),
    alignItems: 'center',
  },
  dropDrownStyle: {
    alignSelf: 'center',
    paddingRight: responsiveWidth(4),
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    height: responsiveHeight(5.5),
    top: responsiveHeight(7.3),
  },
  timePicker: {
    top: 0,
  },
});

export default AddButton;
