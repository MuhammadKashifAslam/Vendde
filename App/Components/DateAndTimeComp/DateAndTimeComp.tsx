import React, {useState} from 'react';
import {StyleSheet, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';
import {
  AddVehiclePicker,
  DatePicker,
  Header,
  MiddleText,
  Separator,
} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {PICKERBORDERRADIUS} from '../../Themes/Helpers';

interface Props {
  item: any;
  onSelectDate(date, type, item): void;
}

const DateAndTimeComp: React.FC<Props> = ({item, onSelectDate}) => {
  const selectedDateAndTime = (text, type) => {
    onSelectDate(text, type, item);
  };

  return (
    <View style={styles?.mainView}>
      <View style={styles?.viewOfDateAndTime}>
        <DatePicker
          mode={'date'}
          selectedDate={item?.date}
          minimumDate={new Date()}
          placeHolder={'12/02/2020'}
          itemContainerStyle={[styles?.paymentAmountStyle]}
          itemStyle={styles.textInputView}
          onPressSave={(text) => {
            selectedDateAndTime(text, false);
          }}
          //   maximumDate={new Date()}
          title={item?.title}
          titleStyle={styles?.titleStyles}
        />
        <View style={styles?.timeView}>
          <DatePicker
            mode="time"
            placeHolder={'2:00pm'}
            itemStyle={styles.textInputView}
            selectedDate={item?.time}
            onPressSave={(text) => {
              selectedDateAndTime(text, true);
            }}
            // maximumDate={new Date()}
            title={''}
            titleStyle={styles?.titleStyles}
          />
        </View>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.blackLight,
  },
  timeView: {
    alignItems: 'flex-end',
    width: responsiveWidth(38),
  },
  viewOfDateAndTime: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: responsiveWidth(50),
  },

  paymentAmountStyle: {
    marginTop: responsiveHeight(2.5),
  },
  textInputView: {
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.8),
    fontFamily: Fonts.bold,
    backgroundColor: Colors?.pickerNewColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveHeight(5.5),

    width: '96%',
    borderColor: Colors.optionsView,
    borderWidth: responsiveFontSize(0.1),
  },
  mainView: {
    width: responsiveWidth(94),
    alignSelf: 'center',
    paddingHorizontal: responsiveWidth(4),
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderRadius: responsiveFontSize(2),
    paddingBottom: responsiveHeight(2.5),
    marginTop: responsiveHeight(2),
  },
  titleStyles: {
    fontSize: FONT_SIZE?.large,
    fontFamily: Fonts?.bold,
    paddingLeft: responsiveWidth(2),
    paddingBottom: responsiveHeight(1.5),
  },
  placeholderStyle: {
    fontSize: FONT_SIZE?.large,
  },
});

export default DateAndTimeComp;
