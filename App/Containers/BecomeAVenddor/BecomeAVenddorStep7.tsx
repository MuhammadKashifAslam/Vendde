import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CheckBox, DatePicker, Heading, MiddleText} from '../../Components';
import PreferredPickUpTime from '../../Components/PreferredPickUpTime/PreferredPickUpTime';
import {FONT_SIZE, TermsAndConditions} from '../../Constants';
import {Colors, Fonts, Images} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {capitalizeFirstLertter, openLink} from '../../Utilities';
import {BecomeVenddorStep7Data} from './MeteDataBecomeAVenddor';

export interface Props {
  onDataChanged?(item: any): void;
}

const BecomeAVenddor: React.FC<Props> = ({onDataChanged}) => {
  const [selectedItemForTime, setselectedItemForTime] = useState(1);

  const [date, setDate] = useState('');
  const [isChecked, setisChecked] = useState(false);

  const [timeList, settimeList] = useState([
    {
      id: 1,
      title: 'MORNING',

      icon: Images.morning,
      time: '8:00AM - 12:00PM',
    },
    {
      id: 2,
      title: 'AFTERNOON',

      icon: Images.afternoon,
      time: '12:00PM - 4:00PM',
    },
    {
      id: 3,
      title: 'EVENING',

      icon: Images.evening,
      time: '4:00PM - 8:00PM',
    },
  ]);

  const onSelectDate = (date) => {
    setDate(date);
    onDataChanged({
      appointmentDate: date,
    });
  };

  const onTimeSelected = (item) => {
    onDataChanged({
      appointmentShift: capitalizeFirstLertter(timeList[item - 1]?.title),
    });

    setselectedItemForTime(item);
  };

  const onCheckBoxPressed = () => {
    onDataChanged({
      agreedTermsOfServices: !isChecked,
    });

    setisChecked((p) => !p);
  };

  const onTermAndCondtionsPress = () => {
    openLink(TermsAndConditions);
  };

  useEffect(() => {
    let data = {
      appointmentDate: new Date(),
      appointmentShift: timeList[0]?.title,
    };

    onDataChanged(data);
  }, []);
  return (
    <View style={styles.container}>
      <MiddleText
        size={2}
        style={styles.title}
        text={BecomeVenddorStep7Data.title}
        isBold
        textTransform="capitalize"
      />

      <DatePicker
        placeHolder={'12/02/2020'}
        itemContainerStyle={styles.textInputContainer}
        itemStyle={styles.textInputView}
        selectedDate={date ? date : new Date()}
        onPressSave={onSelectDate}
        minimumDate={new Date()}
        title={'Select date:'}
      />

      <PreferredPickUpTime
        selectedStyle={Colors?.primaryButtonDark}
        unSelectedStyle={'rgba(255, 255, 255, 0.06)'}
        itemStyle={styles.listItemStyle}
        hideHeading
        list={timeList}
        setselectedItemForTime={onTimeSelected}
        selectedItemForTime={selectedItemForTime}
      />

      <MiddleText
        size={2}
        style={styles.description}
        text={BecomeVenddorStep7Data.description}
        textTransform={'none'}
      />

      <View style={styles.checkboxWrapper}>
        <CheckBox
          style={styles.checkBox}
          checkboxStyle={styles.checkboxStyle}
          checked={isChecked}
          boxdesign={'new'}
          onPress={onCheckBoxPressed}
        />

        <Text style={styles.checkBoxLabel}>
          By clicking this box you consent to our
          <Text onPress={onTermAndCondtionsPress} style={styles.terms}>
            {`\nterms of service.`}
          </Text>
        </Text>
      </View>
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: '3%',
    backgroundColor: 'rgba(37,35,41, 1)',

    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
    overflow: 'hidden',
  },
  title: {
    padding: '5%',
    marginTop: responsiveHeight(5),
  },
  inScroll: {
    flex: 1,
    minHeight: responsiveHeight(91),
    paddingHorizontal: '5%',
    marginBottom: responsiveHeight(5),
  },
  middleText: {
    marginTop: '20%',
  },
  textInputView: {
    ...BORDERRADIUS,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.regular,
    //adding direct color because client is changing design we cant use it from theme at the moment
    backgroundColor: 'rgba(20,19,22,255)',
    color: Colors?.primaryButton,
    borderWidth: 1,
    borderColor: 'rgba(37,37,37,255)',
    borderRadius: responsiveFontSize(1.5),
    overflow: 'hidden',
    height: responsiveHeight(5),
    marginBottom: '1.1%',
    width: '100%',
    textAlign: 'center',
  },
  textInputContainer: {
    paddingBottom: responsiveHeight(2),
  },

  listItemStyle: {
    height: responsiveHeight(9),
    borderRadius: responsiveFontSize(1),
  },
  description: {
    marginTop: responsiveHeight(10),
    marginBottom: responsiveHeight(8),
    color: Colors.lightText,
  },
  checkboxWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  checkBox: {flex: 0},
  checkboxStyle: {
    backgroundColor: Colors?.blackLight,
    margin: 0,
    padding: 0,
  },
  checkBoxLabel: {
    paddingLeft: responsiveWidth(5),
    textTransform: 'none',
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE?.small,
    color: Colors.lightText,
  },
  terms: {
    fontSize: FONT_SIZE.medium,

    textDecorationLine: 'underline',
  },
});

export default BecomeAVenddor;
