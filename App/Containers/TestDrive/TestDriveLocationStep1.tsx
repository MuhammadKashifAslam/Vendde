import React, {useRef, useState} from 'react';
import {ScrollView, StyleSheet, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';

import {
  DateAndTimeComp,
  GoogleMap,
  GradientButton,
  Header,
  Loader,
  MiddleText,
  Separator,
} from '../../Components';
import {FONT_SIZE, navigation, TwentyFourHourTime} from '../../Constants';
import {VehicleActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, PICKERBORDERRADIUS} from '../../Themes/Helpers';
interface Props {
  route?: any;
}

const TestDriveLocationStep1: React.FC<Props> = ({route}) => {
  const user = useSelector((state: IState) => state?.user?.user);
  const data = route?.params?.data;
  const dispatch = useDispatch();
  const BookTestDrive = useSelector(
    (state: IState) => state?.vehicle?.BookTestDrive
  );

  const [testDriveSelectedList, setTestDriveSelectedList] = useState([
    {
      id: 1,
      title: 'Preferred Time',
      dateName: 'preferredDate',
      timeName: 'preferredTime',
      date: new Date(),
      time: new Date('2023-01-19T09:00:28.341Z'),
    },
    {
      id: 2,
      title: '1st Alternate',
      dateName: 'firstAlternateDate',
      timeName: 'firstAlternateTime',
      date: new Date(new Date().getTime() + 24 * 60 * 60 * 1000),
      time: new Date('2023-01-19T09:00:28.341Z'),
    },
    {
      id: 3,
      title: '2nd Alternate',
      dateName: 'secoundAlternateDate',
      timeName: 'secoundAlternateTime',
      date: new Date(new Date().getTime() + 48 * 60 * 60 * 1000),
      time: new Date('2023-01-19T09:00:28.341Z'),
    },
  ]);

  const selectedData = useRef({
    userId: user?.userId,
    fullName: user?.firstName + user?.lastName,
    email: user?.email,
    phoneNumber: user?.phoneNumber || user?.cellNumber,
    garageId: data?.garageId,
    vin: data?.vin,
    year: data?.year,
    make: data?.makeName,
    model: data?.modelName,
    trim: data?.trimName,
    preferredDate: new Date(),
    preferredTime: '14:00:00',
    firstAlternateDate: new Date(new Date().getTime() + 24 * 60 * 60 * 1000),
    firstAlternateTime: '14:00:00',
    secoundAlternateDate: new Date(new Date().getTime() + 48 * 60 * 60 * 1000),
    secoundAlternateTime: '14:00:00',
  });

  const onChangeData = (date, item) => {
    let data: any = {};
    data[item] = date;
    selectedData.current = {...selectedData.current, ...data};
  };

  const onSelectDate = (date, type, items) => {
    const newArray = testDriveSelectedList.filter((item, index) => {
      if (item?.id === items?.id) {
        if (!type) {
          item.date = date;
          onChangeData(date, item?.dateName);
        } else {
          item.time = date;
          let formateTime = TwentyFourHourTime(date);
          onChangeData(formateTime, item?.timeName);
        }
      }
      return item;
    });
    setTestDriveSelectedList([...newArray]);
  };

  const onPressToBook = () => {
    dispatch(VehicleActions.BookTestDriveRequest(selectedData?.current));
    navigation?.navigate(ROUTE?.TestDriveSuccess, {
      data,
    });
  };

  const selectDateAndTime = (item, index) => {
    return <DateAndTimeComp item={item} onSelectDate={onSelectDate} />;
  };

  return (
    <View style={styles.container}>
      <Header
        isNestedTitle={data?.garageName}
        title={'Book A Test Drive'}
        onBackPress={navigation?.goBack}
      />

      <Loader loading={BookTestDrive?.loading} fullScreen />

      <ScrollView>
        {data?.addedByUserLocation ? (
          <GoogleMap data={data?.addedByUserLocation} />
        ) : null}

        <MiddleText text="Select Date And Time" style={styles?.middleText} />
        <Separator style={styles?.SeparatorStyle} />

        {testDriveSelectedList?.map(selectDateAndTime)}

        <GradientButton
          title="Book it"
          onPress={onPressToBook}
          style={styles?.bookButtonStyle}
        />
      </ScrollView>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.blackLight,
  },
  middleText: {
    fontSize: FONT_SIZE?.large,
    fontFamily: Fonts?.bold,
    marginVertical: '1%',
    marginTop: responsiveHeight(3),
    textTransform: 'capitalize',
  },
  SeparatorStyle: {
    alignSelf: 'center',
    width: '94%',
  },
  viewOfDateAndTime: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    width: responsiveWidth(44),
  },

  paymentAmountStyle: {
    marginTop: responsiveHeight(2.5),
  },
  textInputView: {
    ...PICKERBORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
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

  bookButtonStyle: {
    width: '94%',
    marginBottom: responsiveHeight(5),
    marginTop: '10%',
    ...BORDERRADIUSNew,
  },
  addresStyle: {
    alignSelf: 'center',
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts?.bold,
    color: Colors?.white,
    marginBottom: responsiveHeight(2),
  },
  map: {
    position: 'absolute',
    left: 0,
    borderRadius: 10,
    right: 0,
    top: 0,
    bottom: 0,
  },
  currentLocation: {
    marginVertical: '0%',
    marginTop: responsiveHeight(4),
  },
});

export default TestDriveLocationStep1;
