import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  Loader,
  NavigationButton,
  PickerCustom,
  TextInput,
} from '../../Components';
import {
  EmploymentType,
  FONT_SIZE,
  MONTHS,
  Mask,
  Standards,
  Toast_Types,
  YEARS,
  navigation,
} from '../../Constants';
import {EquiFaxActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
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
import Header from './Header';
import colors from '../../Themes/Colors';

export interface Props {}
const Step: React.FC<Props> = ({route}) => {
  const editable = route?.params?.editable;
  const from = route?.params?.from;
  const pipeline = from === 'Pipeline';

  const name = useSelector(
    (state: IState) =>
      state?.equifax?.getPreQualification?.data?.customerProfile?.firstName
  );
  const selectedPipelineMember = useSelector(
    (state: IState) => state?.pipeline?.selectedPipelineMember
  );
  const dispatch = useDispatch();
  const [loading, setLoading]: any = useState();
  const employmentDetail = useSelector(
    (state: IState) =>
      state?.equifax?.getPreQualification?.data?.pQEmploymentDetail
  );
  const addresses = useSelector((state: IState) => state?.equifax?.addresses);
  const empPayload = useRef({});
  const [years, setYears] = useState(
    empPayload?.durationYears
      ? empPayload?.durationYears
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].durationYears
      : 0
  );
  const [months, setMonths] = useState(
    empPayload?.durationMonths
      ? empPayload?.durationMonths
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0]?.durationMonths
      : 0
  );
  const [companyName, setCompanyName] = useState(
    empPayload?.organization
      ? empPayload?.organization
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0]?.organization
      : 0
  );
  const [address, setAddress] = useState(
    empPayload?.address
      ? empPayload?.address
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].address
      : 0
  );
  const [monthlyIncome, setMonthlyIncome] = useState(
    empPayload?.income
      ? empPayload?.income
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].income
      : 0
  );
  const [status, setStatus] = useState(
    empPayload?.employmentStatus
      ? empPayload?.employmentStatus
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].employmentStatus
      : ''
  );
  const [type, setType] = useState(
    empPayload?.employmentType
      ? empPayload?.employmentType
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].employmentType
      : ''
  );
  const [phoneNumber, setPhoneNumber] = useState(
    empPayload?.phoneNumber
      ? empPayload?.phoneNumber
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].phoneNumber
      : 0
  );
  const [occupationalTitle, setOccupationalTitle] = useState(
    empPayload?.occupationalTitle
      ? empPayload?.occupationalTitle
      : employmentDetail && employmentDetail.length > 0
      ? employmentDetail[0].occupationalTitle
      : 0
  );
  let payload = useRef({});
  let Statuses = [
    {name: 'Full Time', id: 1},
    {name: 'Part Time', id: 2},
    {name: 'UnEmployed', id: 3},
    {name: 'Disability', id: 4},
    {name: 'Retired', id: 5},
  ];

  useEffect(() => {
    if (employmentDetail && employmentDetail.length > 0) {
      onNumberChange(
        empPayload?.income
          ? empPayload?.income + ''
          : employmentDetail[0]?.income + '',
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
      id:
        employmentDetail && employmentDetail.length > 0
          ? employmentDetail[1]?.id
          : 0,
      pQID:
        employmentDetail && employmentDetail.length > 0
          ? employmentDetail[1]?.pqid
          : 0,
      orderId: 1,
      address: id === 1 ? val : address,
      durationYears: id === 2 ? val : years,
      durationMonths: id === 3 ? val : months,
      organization: id === 4 ? val : companyName,
      employmentStatus: id === 5 ? val : statusId,
      employmentType: id === 7 ? val : typeId,
      income:
        id === 6
          ? val?.replace(/\$\s/gi, '')?.replace(/,/gi, '')
          : (monthlyIncome + '')?.replace(/\$\s/gi, '')?.replace(/,/gi, ''),
      phoneNumber: id === 8 ? val : phoneNumber,
      occupationalTitle: id === 9 ? val : occupationalTitle,
    };
    payload.current = newPayload;
  };
  const onYearChange = (option) => {
    setYears(option.name);
    changeData(2, option.name);
  };
  const onMonthChange = (option) => {
    if (years === 0) {
      if (option.name > 0) {
        setMonths(option.name);
        changeData(3, option.name);
      } else {
        setMonths(1);
        changeData(3, 1);
      }
    } else {
      setMonths(option.name);
      changeData(3, option.name);
    }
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
    if (!editable) {
      if (payload?.current?.durationYears < 2) {
        navigation.navigate(ROUTE.PREVIOUSEMP, {
          editable: editable,
          from: from,
        });
      }
      return;
    }
    if (!checkValidEmp(payload.current)) {
      catchError('Enter All Values', Toast_Types.info);
      return;
    }
    let pQEmploymentDetail = [];
    pQEmploymentDetail[0] = payload.current;
    if (payload.current?.durationYears > 1) {
      setLoading(true);
      let preDetails = {
        id: 0,
        pQID: 0,
        orderId: 2,
        residenceType: null,
        hasOwnership: null,
        mortgageAmount: null,
        address: null,
        durationYears: null,
        durationMonths: null,
        monthlyPayment: null,
      };
      pQEmploymentDetail[1] = preDetails;
      let newPayload = {...addresses, pQEmploymentDetail: pQEmploymentDetail};
      dispatch(
        EquiFaxActions.savePreQualificationRequest(newPayload, onSuccess)
      );
    } else {
      let newPayload = {...addresses, pQEmploymentDetail: pQEmploymentDetail};
      dispatch(EquiFaxActions.saveAddressDetails(newPayload));
      navigation.navigate(ROUTE.PREVIOUSEMP, {
        editable: true,
        pipeline: pipeline,
      });
      setTimeout(() => {
        setLoading(false);
      }, 10000);
    }
  };
  const onSuccess = () => {
    setLoading(false);
    navigation.navigate(ROUTE.GETINITIALS);
  };
  const onStatusChange = (option) => {
    setStatus(option.name);
    changeData(5, option.id);
  };
  const onTypeChange = (option) => {
    setType(option.name);
    changeData(7, option.id);
  };
  return (
    <View style={{flex: 1, backgroundColor: 'rgb(36,34,39)'}}>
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
          <View style={{width: responsiveWidth(90), alignSelf: 'center'}}>
            <Text style={[styles.text, {fontFamily: Fonts.bold}]}>
              Please provide current employment information.
            </Text>
            <Text style={[styles.text]}>What is your employment status?</Text>
            <PickerCustom
              value={status + ''}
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
              value={years + ''}
              title={PICKER_TITLES.Years}
              options={YEARS}
              disabled={!editable}
              onOptionSelect={onYearChange}
            />
            <PickerCustom
              value={months + ''}
              title={PICKER_TITLES.Months}
              options={MONTHS}
              disabled={!editable}
              onOptionSelect={onMonthChange}
            />
            <TextInput
              editable={editable}
              value={companyName}
              onChangeText={(val) => {
                setCompanyName(val), changeData(4, val);
              }}
              placeholderTextColor={Colors?.lightText}
              title={'Employer company name'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              editable={editable}
              value={phoneNumber}
              onChangeText={(val) => {}}
              placeholderTextColor={Colors?.lightText}
              title={'Employer phone number'}
              style={styles.input}
              onChangeText={(val) => {
                setPhoneNumber(val), changeData(8, val);
              }}
              keyboardType="number-pad"
              mask={Mask.cellNumber}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              editable={editable}
              value={address}
              onChangeText={(val) => {
                setAddress(val), changeData(1, val);
              }}
              placeholderTextColor={Colors?.lightText}
              title={'Employer address'}
              style={styles.input}
              placeholder={' '}
              titleStyle={styles?.titleStylePayment}
            />

            <TextInput
              editable={editable}
              title={'Occupational Title'}
              style={styles.input}
              placeholderTextColor={Colors?.lightText}
              onChangeText={(val) => {
                setOccupationalTitle(val), changeData(9, val);
              }}
              value={occupationalTitle}
              titleStyle={styles?.titleStylePayment}
            />
            <TextInput
              keyboardType="number-pad"
              editable={editable}
              title={'What is your monthly gross income? (All sources)'}
              style={styles.input}
              placeholder={'$0'}
              type={'PriceInput'}
              placeholderTextColor={Colors?.lightText}
              value={monthlyIncome}
              onChangeText={(val) => {
                onNumberChange(val, setMonthlyIncome, Standards.price);
                changeData(6, val);
              }}
              titleStyle={styles?.titleStylePayment}
            />
          </View>
        </ScrollView>
      </AvoideKeyBoard>
      <View style={styles.indicator}>
        <NavigationButton
          onNextPressed={goToNext}
          {...(!editable && payload.current?.durationYears > 1
            ? {buttonType: 'back'}
            : null)}
          onBackPressed={() => navigation.goBack()}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    alignSelf: 'center',
  },
  headerEquifax: {
    backgroundColor: Colors.primaryLight,
  },
  headerText: {
    textAlign: 'center',
    backgroundColor: 'rgba(89, 88, 93, 0.1)',
    color: colors.white,
    alignSelf: 'center',
    width: '100%',
    paddingVertical: responsiveHeight(1.5),
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
  },
  pickerContainerStyle: {
    height: responsiveHeight(5),
  },
  indicator: {
    paddingTop: responsiveHeight(1),
    width: responsiveWidth(100),
    alignSelf: 'center',
  },
  titleContainerStyle: {flex: 0.45, backgroundColor: Colors.dimWhite},
  seperator1: {height: responsiveHeight(1)},
  input: {
    backgroundColor: Colors.blackLight,
    ...BORDERRADIUSNew,
    fontSize: FONT_SIZE.medium,
    borderColor: Colors.optionsView,
    height: responsiveScreenHeight(5),
  },
  text: {
    color: Colors.white,
    width: responsiveWidth(93),
    marginTop: responsiveHeight(4),
    fontSize: FONT_SIZE.small,
    lineHeight: responsiveHeight(2.5),
    fontFamily: Fonts.bold,
  },
  monthlyPayment: {
    ...BORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    fontFamily: Fonts.bold,
    backgroundColor: Colors.primaryBorderColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveScreenHeight(5),
    width: responsiveWidth(89),
    alignSelf: 'center',
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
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
