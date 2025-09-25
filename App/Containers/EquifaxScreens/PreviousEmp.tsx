import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, ScrollView, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import Header from './Header';
import {
  AddVehiclePicker,
  AvoideKeyBoard,
  Loader,
  NavigationButton,
  PickerCustom,
  TextInput,
} from '../../Components';
import {
  EmploymentType,
  FONT_SIZE,
  IOS,
  Mask,
  MONTHS,
  navigation,
  Standards,
  Toast_Types,
  YEARS,
} from '../../Constants';
import PaginationSlider from '../../Components/Pagenation_slider/Pagenation_slider';

import {EquiFax} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import {
  PICKER_TITLES,
  catchError,
  getCommaSeparatedValue,
  onNumberChange,
} from '../../Utilities';
import {ROUTE} from '../../Navigation/RouteNames';
import {EquiFaxActions} from '../../Constants/ActionNames';
import colors from '../../Themes/Colors';
export interface Props {}
const Step: React.FC<Props> = ({route}) => {
  const editable = route?.params?.editable;
  const from = route?.params?.from;
  const pipeline = from === 'Pipeline';
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const dispatch = useDispatch();
  const [loading, setLoading]: any = useState();
  const name = useSelector(
    (state: IState) =>
      state?.equifax?.getPreQualification?.data?.customerProfile?.firstName
  );
  const employmentDetail = useSelector(
    (state: IState) =>
      state?.equifax?.getPreQualification?.data?.pQEmploymentDetail
  );
  const addresses = useSelector((state: IState) => state?.equifax?.addresses);

  const preEmpPayload = useRef({});
  const [years, setYears] = useState(
    preEmpPayload?.durationYears
      ? preEmpPayload?.durationYears
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.durationYears
      : 0
  );
  const [months, setMonths] = useState(
    preEmpPayload?.durationMonths
      ? preEmpPayload?.durationMonths
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.durationMonths
      : 0
  );
  const [companyName, setCompanyName] = useState(
    preEmpPayload?.organization
      ? preEmpPayload?.organization
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.organization
      : 0
  );
  const [address, setAddress] = useState(
    preEmpPayload?.address
      ? preEmpPayload?.address
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.address
      : 0
  );
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [status, setStatus] = useState(
    preEmpPayload?.employmentStatus
      ? preEmpPayload?.employmentStatus
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.employmentStatus
      : ''
  );
  const [type, setType] = useState(
    preEmpPayload?.employmentType
      ? preEmpPayload?.employmentType
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.employmentType
      : ''
  );
  const [phoneNumber, setPhoneNumber] = useState(
    preEmpPayload?.phoneNumber
      ? preEmpPayload?.phoneNumber
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.phoneNumber
      : 0
  );
  const [occupationalTitle, setOccupationalTitle] = useState(
    preEmpPayload?.occupationalTitle
      ? preEmpPayload?.occupationalTitle
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[1]?.occupationalTitle
      : 0
  );
  let payload = useRef({});
  let Statuses = [
    {name: 'Full Time', id: 1},
    {name: 'Part Time', id: 2},
    {name: 'UnEmployed', id: 3},
    {name: 'Disability', id: 4},
    {name: 'Retired', id: 5},
    // {name: 'Seasonal Summer', id: 6},
    // {name: 'Seasonal Winter', id: 7},
    // {name: 'Self Employed', id: 8},
  ];

  useEffect(() => {
    if (employmentDetail && employmentDetail.length > 0) {
      onNumberChange(
        preEmpPayload?.income
          ? preEmpPayload?.income + ''
          : employmentDetail && employmentDetail.length > 0
          ? employmentDetail[1]?.income + ''
          : '0',
        setMonthlyIncome,
        Standards.price
      );
    }
    if (status) {
      Statuses.forEach((item, index) => {
        if (item.id === parseInt(status)) {
          setStatus(item.name);
        }
      });
    }
    if (type) {
      EmploymentType.forEach((item, index) => {
        if (item.value === parseInt(type)) {
          setType(item.name);
        }
      });
    }
    changeData();
  }, [status, type]);
  const changeData = (id, val) => {
    let statusId = 0;
    let typeId = 0;
    if (status) {
      Statuses.forEach((item, index) => {
        if (item.name === status) {
          statusId = item.id;
        }
      });
    }
    if (type) {
      EmploymentType.forEach((item, index) => {
        if (item.name === type) {
          typeId = item.value;
        }
      });
    }
    let newPayload = {
      id: employmentDetail?.length ? employmentDetail[1]?.id : 0,
      pQID: employmentDetail?.length ? employmentDetail[1]?.pqid : 0,
      orderId: 2,
      address: id === 1 ? val : address,
      durationYears: id === 2 ? val : years,
      durationMonths: id === 3 ? val : months,
      organization: id === 4 ? val : companyName,
      employmentStatus: id === 5 ? val : statusId,
      income:
        id === 6
          ? val?.replace(/\$\s/gi, '')?.replace(/,/gi, '')
          : (monthlyIncome + '')?.replace(/\$\s/gi, '')?.replace(/,/gi, ''),
      employmentType: id === 7 ? val : typeId,
      phoneNumber: id === 8 ? val : phoneNumber,
      occupationalTitle: id === 9 ? val : occupationalTitle,
    };
    payload.current = newPayload;
  };

  const onYearChange = (option) => {
    setYears(option.name);
    changeData(2, option.name);
  };
  const onStatusChange = (option) => {
    setStatus(option.name);
    changeData(5, option.id);
  };
  const onMonthChange = (option) => {
    setMonths(option.name);
    changeData(3, option.name);
  };
  const checkValidEmp = (data: any) => {
    if (
      data?.address &&
      ((data?.durationYears && data?.durationYears !== '0') ||
        (data?.durationMonths && data?.durationMonths !== '0')) &&
      data?.organization &&
      data?.employmentStatus &&
      data?.income &&
      data?.phoneNumber &&
      data?.occupationalTitle &&
      data?.employmentType
    ) {
      return true;
    } else {
      return false;
    }
  };
  const goToNext = () => {
    if (!checkValidEmp(payload.current)) {
      catchError('Enter All Values', Toast_Types.info);
      return;
    }
    let pQEmploymentDetail = [];
    pQEmploymentDetail[0] = addresses.pQEmploymentDetail[0];
    pQEmploymentDetail[1] = payload.current;
    let newPayload = {...addresses, pQEmploymentDetail: pQEmploymentDetail};
    setLoading(true);

    dispatch(EquiFaxActions.savePreQualificationRequest(newPayload, onSuccess));
  };
  const onTypeChange = (option) => {
    setType(option.name);
    changeData(7, option.id);
  };
  const onSuccess = () => {
    setLoading(false);
    navigation.navigate(ROUTE.GETINITIALS);
  };
  return (
    <View style={styles.container}>
      <Loader fullScreen loading={loading} />
      <Header
        title={
          from === 'Profile'
            ? 'Pre-qualification'
            : name.trim() + "'s Pre-qualification"
        }
        type={'step1'}
        subTitle={'Employment'}
        progress={editable ? 50 : 0}
      />
      <AvoideKeyBoard>
        <ScrollView contentContainerStyle={LISTPADDINGBOTTOM}>
          <View style={styles.textView}>
            <Text
              style={[
                styles.text,
                {fontSize: FONT_SIZE.large, fontFamily: Fonts.bold},
              ]}>
              Since your current employment is less than 2 years, please provide
              us with your previous employment information..
            </Text>
            <Text style={[styles.text, {fontFamily: Fonts.bold}]}>
              What was your employment information?{' '}
            </Text>

            <PickerCustom
              value={status}
              title={PICKER_TITLES.Status}
              options={Statuses}
              disabled={!editable}
              onOptionSelect={onStatusChange}
            />
            <PickerCustom
              value={type}
              title={PICKER_TITLES.Type}
              options={EmploymentType}
              disabled={!editable}
              onOptionSelect={onTypeChange}
            />

            <PickerCustom
              value={years ? years : '0'}
              title={PICKER_TITLES.Years}
              options={YEARS}
              disabled={!editable}
              onOptionSelect={onYearChange}
            />
            <PickerCustom
              value={months ? months : '0'}
              title={PICKER_TITLES.Months}
              options={MONTHS}
              disabled={!editable}
              onOptionSelect={onMonthChange}
            />

            <TextInput
              editable={editable}
              placeholderTextColor={Colors?.lightText}
              value={companyName}
              onChangeText={(val) => {
                setCompanyName(val), changeData(4, val);
              }}
              title={'Previous employer company name'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              editable={editable}
              placeholderTextColor={Colors?.lightText}
              value={phoneNumber}
              onChangeText={(val) => {
                setPhoneNumber(val), changeData(8, val);
              }}
              keyboardType="number-pad"
              mask={Mask.cellNumber}
              title={'Previous employer phone number'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              placeholderTextColor={Colors?.lightText}
              editable={editable}
              value={address}
              onChangeText={(val) => {
                setAddress(val), changeData(1, val);
              }}
              title={'Previous employer address'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              placeholderTextColor={Colors?.lightText}
              editable={editable}
              value={occupationalTitle}
              onChangeText={(val) => {
                setOccupationalTitle(val), changeData(9, val);
              }}
              title={'Occupational Title'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              keyboardType="number-pad"
              placeholderTextColor={Colors?.lightText}
              editable={editable}
              title={'What was your monthly gross income? (All sources)'}
              style={styles.input}
              placeholder={'$0'}
              type={'PriceInput'}
              value={monthlyIncome}
              onChangeText={(val) => {
                onNumberChange(val, setMonthlyIncome, Standards.price),
                  changeData(6, val);
              }}
              titleStyle={styles?.titleStylePayment}
            />
          </View>
        </ScrollView>
      </AvoideKeyBoard>
      <NavigationButton
        onNextPressed={goToNext}
        {...(!editable ? {buttonType: 'back'} : null)}
        onBackPressed={() => navigation.goBack()}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: 'rgb(36,34,39)'},

  input: {
    backgroundColor: Colors.blackLight,
    ...BORDERRADIUSNew,
    fontSize: FONT_SIZE.medium,
    borderColor: Colors.optionsView,
    height: responsiveScreenHeight(5),
  },
  textView: {width: responsiveWidth(90), alignSelf: 'center'},
  text: {
    color: Colors.white,
    width: responsiveWidth(93),
    marginTop: responsiveHeight(4),
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveHeight(2.5),
    fontFamily: Fonts.bold,
  },

  titleStylePayment: {
    marginTop: responsiveHeight(2),
    textTransform: 'none',
    color: Colors?.white,
  },
  titleStyleYear: {
    backgroundColor: Colors?.dimWhite,
    height: responsiveScreenHeight(5.5),
    width: responsiveWidth(30),
    textTransform: 'uppercase',
    paddingLeft: responsiveWidth(2),
    fontFamily: Fonts.bold,
    paddingVertical: responsiveHeight(1.7),
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
    marginTop: responsiveHeight(1.2),
  },
  seperatorr: {
    marginTop: responsiveHeight(1),
  },
  textInputView: {
    borderWidth: 1,
    borderColor: Colors?.optionsView,
    height: responsiveScreenHeight(5.8),
    fontSize: responsiveFontSize(1.6),
    color: Colors?.white,
    width: responsiveWidth(60),
    marginTop: responsiveHeight(1),
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: Colors.primaryBorderColor,
  },
  textInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default Step;

// import React   , { useState } from 'react';
// import { StyleSheet, Text, View } from 'react-native';
// import {
//   responsiveFontSize,
//   responsiveHeight,
//   responsiveScreenHeight,
//   responsiveWidth,
// } from 'react-native-responsive-dimensions';
// import { AddVehiclePicker, TextInput } from '../../Components';
// import { FONT_SIZE } from '../../Constants';
// import { Colors, Fonts } from '../../Themes';
// import { BORDERRADIUS } from '../../Themes/Helpers';
// import { PICKER_TITLES } from '../../Utilities';
// const Step = ({ textStyle, disable }) => {
//   const [currentOpenPicker, setcurrentOpenPicker] = useState('');
//   const [years, setYears] = useState();
//   const [months, setMonths] = useState();
//   const Row = ({ title, placeholder }) => {
//     return (
//       <TextInput
//         editable={disable}
//         title={title}
//         style={styles.monthlyPayment}
//         placeholder={placeholder}
//         titleStyle={styles?.titleStylePayment}
//       />
//     );
//   };
//   const onYearChange = (option) => {
//     setYears(option.name)
//   };
//   const onMonthChange = (option) => {

//     setMonths(option.name)
//   };
//   return (
//     <View style={styles.container}>
//       <Text style={[styles.text, textStyle,{fontFamily:Fonts.bold}]}>
//         Please provide past employment history.
//       </Text>
//       <Row title={'What was your employment status?'} placeholder={'Glentel'} />
//       <Row title={'Previous employer company name'} placeholder={'St. Laurent Mall'} />

//       <Text style={[styles.text, textStyle]}>
//       Previous employer address
//       </Text>
//       <AddVehiclePicker
//         currentOpenPicker={currentOpenPicker}
//         setcurrentOpenPicker={setcurrentOpenPicker}
//         type={'FilterPicker'}
//         value={'2'}
//         titleContainer={{ backgroundColor: Colors.dimWhite }}
//         titleStyle={{ marginLeft: responsiveWidth(3), fontFamily: Fonts.bold }}
//         title={PICKER_TITLES.Year}
//         options={[{ name: 1 }, { name: 2 }, { name: 3 }, { name: 4 }]}
//         onOptionSelect={onYearChange}
//         style={{marginTop:responsiveHeight(0.7),backgroundColor:Colors.placeHolder}}
//       />
//       {/* <Row
//         title={'What is your employment status?'}
//         placeholder={'Full-Time'}
//       /> */}
//       <Row title={'What is your monthly gross income?'} placeholder={'$3500'} />
//       <Text style={styles.text}>
//       How long did you receive this income??
//       </Text>
//       <AddVehiclePicker
//         currentOpenPicker={currentOpenPicker}
//         setcurrentOpenPicker={setcurrentOpenPicker}
//         rightBig
//         value={'2'}
//         titleContainer={{ backgroundColor: Colors.dimWhite }}
//         titleStyle={{ marginLeft: responsiveWidth(3), fontFamily: Fonts.bold }}
//         title={PICKER_TITLES.Year}
//         options={[{ name: 1 }, { name: 2 }, { name: 3 }, { name: 4 }]}
//         onOptionSelect={onYearChange}
//         style={{marginTop:responsiveHeight(0.7)}}
//       />
//       <AddVehiclePicker
//         currentOpenPicker={currentOpenPicker}
//         setcurrentOpenPicker={setcurrentOpenPicker}
//         rightBig
//         value={'4'}
//         style={{marginTop:responsiveHeight(1)}}
//         titleContainer={{ backgroundColor: Colors.dimWhite }}
//         titleStyle={{ marginLeft: responsiveWidth(3), fontFamily: Fonts.bold }}
//         title={PICKER_TITLES.Months}
//         options={[{ name: 1 }, { name: 2 }, { name: 3 }, { name: 4 }]}
//         onOptionSelect={onMonthChange}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: responsiveWidth(90),
//     marginBottom: responsiveHeight(5),
//     alignSelf: 'center',
//   },
//   text: {
//     color: Colors.white,
//     width: responsiveWidth(93),
//     marginTop: responsiveHeight(4),
//     fontSize: FONT_SIZE.small,
//     lineHeight: responsiveHeight(2.5),
//     fontFamily: Fonts.bold,
//   },
//   monthlyPayment: {
//     ...BORDERRADIUS,
//     fontSize: responsiveFontSize(1.6),
//     fontFamily: Fonts.bold,
//     backgroundColor: Colors.primaryBorderColor,
//     paddingHorizontal: responsiveWidth(4),
//     height: responsiveScreenHeight(6),
//     width: '100%',
//     borderColor: Colors.dimWhite,
//     borderWidth: responsiveFontSize(0.1),
//   },

//   titleStylePayment: {
//     marginTop: responsiveHeight(2),
//     textTransform: 'none',
//     color: Colors?.white,
//   },
//   titleStyleYear: {
//     backgroundColor: Colors?.dimWhite,
//     height: responsiveScreenHeight(5.5),
//     width: responsiveWidth(30),
//     textTransform: 'uppercase',
//     paddingLeft: responsiveWidth(2),
//     fontFamily: Fonts.bold,
//     paddingVertical: responsiveHeight(1.7),
//     borderTopLeftRadius: 3,
//     borderBottomLeftRadius: 3,
//     marginTop: responsiveHeight(1.2),
//   },

//   seperatorr: {
//     marginTop: responsiveHeight(1),
//   },

//   textInputView: {
//     borderWidth: 1,
//     borderColor: Colors?.optionsView,
//     height: responsiveScreenHeight(5.8),
//     fontSize: responsiveFontSize(1.6),
//     color: Colors?.white,
//     width: responsiveWidth(60),
//     marginTop: responsiveHeight(1),
//     borderTopRightRadius: 3,
//     borderBottomRightRadius: 3,
//     backgroundColor: Colors.primaryBorderColor,
//   },
//   textInputContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
// });

// export default Step;
