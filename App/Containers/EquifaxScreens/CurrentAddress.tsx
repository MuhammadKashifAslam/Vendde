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
  CheckBox,
  NavigationButton,
  PickerCustom,
  TextInput,
  TextInputWithGoogle,
} from '../../Components';
import {
  FONT_SIZE,
  MONTHS,
  RentSplitList,
  Standards,
  Toast_Types,
  YEARS,
  navigation,
} from '../../Constants';
import {EquiFaxActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';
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
export interface Props {}
const Step: React.FC<Props> = ({route}) => {
  const addressType = route?.params?.type;
  const from = route?.params?.from;
  const dispatch = useDispatch();
  let payload = useRef({});
  const address = useSelector(
    (state: IState) => state?.user?.user?.userAddresses
  );
  const preQualification = useSelector(
    (state: IState) => state?.equifax?.getPreQualification?.data
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const [personalDetail, setpersonalDetail]: any = useState(
    preQualification?.pQPersonalDetail &&
      preQualification?.pQPersonalDetail?.length > 1 &&
      preQualification?.pQPersonalDetail
  );
  // const [rentSplit, setRentSplit]: any = useState(0);
  const [editable, seteditabled] = useState(addressType ? true : false);
  const [type, setType] = useState(
    addressType
      ? addressType
      : personalDetail && personalDetail[0].residenceType === 'renter'
      ? 'Renter'
      : 'Owner'
  );

  const [rentSplit, setRentSplit] = useState(
    personalDetail?.employmentStatus
      ? personalDetail?.employmentStatus
      : personalDetail && personalDetail?.length > 0
      ? personalDetail[0].rentSplit
      : ''
  );
  const [currentAddress, setCurrentAddress] = useState();
  const [years, setYears] = useState(
    payload.durationYears
      ? payload.durationYears
      : (personalDetail && personalDetail[0]?.durationYears) || 0
  );

  const [months, setMonths] = useState(
    payload.durationMonths ||
      (personalDetail && personalDetail[0]?.durationMonths) ||
      0
  );
  const [ownHome, setOwnHome] = useState(
    type === 'Renter'
      ? false
      : payload.hasOwnership ||
          (personalDetail && personalDetail[0]?.hasOwnership) ||
          false
  );
  const [monthlyPayment, setmonthlyPayment] = useState(
    (personalDetail && personalDetail[0]?.monthlyPayment) || 0
  );

  const [mortgageAmount, setMortgageAmount] = useState(
    (personalDetail && personalDetail[0]?.mortgageAmount) || 0
  );
  const [marketValue, setMarketValue] = useState(
    payload.estimatedMarketPrice ||
      (personalDetail && personalDetail[0]?.estimatedMarketPrice) ||
      0
  );

  const [labelName, setLabelName] = useState(
    payload.labelName || (personalDetail && personalDetail[0]?.labelName) || ''
  );
  useEffect(() => {
    if (personalDetail?.length) {
      onNumberChange(
        personalDetail[0]?.monthlyPayment + '',
        setmonthlyPayment,
        Standards.price
      );
      onNumberChange(
        personalDetail[0]?.mortgageAmount + '',
        setMortgageAmount,
        Standards.price
      ),
        onNumberChange(
          personalDetail[0]?.estimatedMarketPrice + '',
          setMarketValue,
          Standards.price
        );
    }
    changeData(
      3,
      (personalDetail && personalDetail[0].address) ||
        address[0].street +
          ' ' +
          address[0].city +
          ' ' +
          address[0].province +
          ' ' +
          address[0].postalCode
    );
  }, [personalDetail]);
  useEffect(() => {
    if (rentSplit) {
      RentSplitList.forEach((item, index) => {
        if (item.value === parseInt(rentSplit)) {
          setRentSplit(item.name);
        }
        changeData();
      });
    }
  }, [rentSplit]);
  const changeData = (id, val) => {
    if (id === 3) {
      setCurrentAddress(val);
    }
    let statusId = 0;
    if (rentSplit) {
      RentSplitList.forEach((item, index) => {
        if (item.name === rentSplit) {
          statusId = item.value;
        }
      });
    }
    let newPayload = {
      rentSplit: id === 11 ? val : statusId,
      residenceType: type === 'Owner' ? 'owner' : 'renter',
      address: id === 3 ? val : currentAddress,
      durationYears: id === 4 ? val : years,
      durationMonths: id === 5 ? val : months,
      hasOwnership: id === 6 ? val : ownHome,
      labelName: id === 10 ? val : labelName,
      monthlyPayment:
        id === 7
          ? val?.replace(/\$\s/gi, '')?.replace(/,/gi, '')
          : (monthlyPayment + '')?.replace(/\$\s/gi, '')?.replace(/,/gi, ''),
      mortgageAmount:
        id === 8
          ? val?.replace(/\$\s/gi, '')?.replace(/,/gi, '')
          : (mortgageAmount + '')?.replace(/\$\s/gi, '')?.replace(/,/gi, ''),
      estimatedMarketPrice:
        id === 9
          ? val?.replace(/\$\s/gi, '')?.replace(/,/gi, '')
          : (marketValue + '')?.replace(/\$\s/gi, '')?.replace(/,/gi, ''),
    };
    payload.current = newPayload;
  };

  const onYearChange = (option) => {
    setYears(option.id);
    changeData(4, option.id);
  };
  const onMonthChange = (option) => {
    setMonths(option.id);
    changeData(5, option.id);
  };

  const getAddressData = (details) => {
    setCurrentAddress(details?.completeAddress);
    changeData(3, details?.completeAddress);
  };
  const onChangeData = (text: any) => {
    setCurrentAddress(text), changeData(3, text);
  };

  const checkValid = (data: any) => {
    //Conditions for Previous Address Screen
    if (data?.residenceType === 'owner') {
      //Conditions for Owner Screen
      if (data?.hasOwnership) {
        //Conditions if Own my home is true
        if (
          data?.address &&
          ((data?.durationYears && data?.durationYears !== '0') ||
            (data?.durationMonths && data?.durationMonths !== '0')) &&
          data?.mortgageAmount &&
          data?.mortgageAmount !== '0' &&
          data?.estimatedMarketPrice &&
          data?.estimatedMarketPrice !== '0' &&
          data?.labelName &&
          data?.labelName !== '0'
        ) {
          return true;
        }
      } //Conditions if Own my home is false
      else {
        if (
          data?.address &&
          ((data?.durationYears && data?.durationYears !== '0') ||
            (data?.durationMonths && data?.durationMonths !== '0')) &&
          data?.mortgageAmount &&
          data?.mortgageAmount !== '0' &&
          data?.estimatedMarketPrice &&
          data?.estimatedMarketPrice !== '0' &&
          data?.monthlyPayment &&
          data?.monthlyPayment !== '0' &&
          data?.labelName &&
          data?.labelName !== '0'
        ) {
          return true;
        }
      }
    } //Conditions for Renter Screen
    else {
      if (
        data?.address &&
        data?.labelName &&
        ((data?.durationYears && data?.durationYears !== '0') ||
          (data?.durationMonths && data?.durationMonths !== '0')) &&
        data?.monthlyPayment &&
        data?.monthlyPayment !== '0' &&
        data?.labelName &&
        data?.labelName !== '0' &&
        data?.rentSplit &&
        data?.rentSplit !== '0'
      ) {
        return true;
      } else {
        false;
      }
    }
  };
  const GoToNext = () => {
    if (!editable) {
      navigation.navigate(
        payload?.current?.durationYears < 2
          ? ROUTE.PREVIOUSADDRESS
          : ROUTE.CURRENTEMP,
        {editable: false, from: from}
      );
      return;
    }
    if (!checkValid(payload.current)) {
      catchError('Enter All Values', Toast_Types.info);
      return;
    }

    let currentAddress = {
      id: personalDetail && personalDetail?.length ? personalDetail[0].id : 0,
      pQID:
        personalDetail && personalDetail?.length ? personalDetail[0].pqid : 0,
      orderId: 1,
    };
    let previousDetails = {
      id: 0,
      pQID: 0,
      orderId: 2,
      residenceType: 'owner',
      address: null,
      durationYears: null,
      durationMonths: null,
      hasOwnership: true,
      labelName: null,
      monthlyPayment: null,
      mortgageAmount: null,
      estimatedMarketPrice: null,
      rentSplit: 0,
    };

    let pQPersonalDetail = [];
    pQPersonalDetail[0] = {...currentAddress, ...payload.current};
    pQPersonalDetail[1] = previousDetails;

    let neWPayload = {
      preQualification: {
        id: 0,
        userId: userId,
        customerId: 0,
      },
      pQPersonalDetail: pQPersonalDetail,
      pQEmploymentDetail: {},
      customerProfile: null,
    };

    dispatch(EquiFaxActions.saveAddressDetails(neWPayload));
    navigation.navigate(
      payload?.current?.durationYears < 2
        ? ROUTE.OWNERORRENTER
        : ROUTE.CURRENTEMP,
      {isPrevious: true, editable: true, from: from}
    );
  };
  const onSplitTypeChange = (option) => {
    setRentSplit(option.name);
    changeData(11, option.value);
  };
  return (
    <View style={{flex: 1, backgroundColor: 'rgb(36,34,39)'}}>
      <Header
        title={
          from === 'Profile'
            ? 'Pre-qualification'
            : preQualification?.customerProfile?.firstName.trim() +
              "'s Pre-qualification"
        }
        type={type}
        progress={editable ? 15 : 0}
      />
      <AvoideKeyBoard>
        <ScrollView
          contentContainerStyle={LISTPADDINGBOTTOM}
          keyboardShouldPersistTaps={'handled'}>
          <View style={{width: responsiveWidth(90), alignSelf: 'center'}}>
            <Text style={styles.heading}>
              {'Please provide your current address.'}
            </Text>

            <View>
              <Text style={styles.text}>{'Current address'}</Text>
              {!editable ? (
                <TextInput
                  containerStyle={styles.inputContainer}
                  editable={editable}
                  value={currentAddress}
                  placeholderTextColor={colors?.lightText}
                  onChangeText={(val) => {
                    setCurrentAddress(val), changeData(3, val);
                  }}
                  style={styles.input}
                  placeholder={''}
                />
              ) : (
                <TextInputWithGoogle
                  addressData={currentAddress}
                  googleTextInputStyle={styles.input}
                  onChangeData={onChangeData}
                  getAddressData={getAddressData}
                />
              )}
              <Text style={styles.addressStyle}>
                {'How long have you been at your current address?'}
              </Text>
              <View style={styles.seperator1} />

              <PickerCustom
                value={years + ''}
                title={PICKER_TITLES.Years}
                options={YEARS}
                disabled={!editable}
                onOptionSelect={onYearChange}
              />
              <View style={styles.seperator1} />

              <PickerCustom
                value={months + ''}
                title={PICKER_TITLES.Months}
                options={MONTHS}
                disabled={!editable}
                onOptionSelect={onMonthChange}
              />
              {type !== 'Owner' && (
                <PickerCustom
                  value={rentSplit}
                  title={PICKER_TITLES.RentSplit}
                  options={RentSplitList}
                  disabled={!editable}
                  onOptionSelect={onSplitTypeChange}
                />
              )}
              {type === 'Owner' && (
                <View style={styles.rowView}>
                  <CheckBox
                    style={styles.checkBox}
                    boxdesign={'new'}
                    checked={ownHome}
                    disabled={!editable}
                    checkboxStyle={styles.checkBoxStyle}
                    labelStyle={styles.labelStyle}
                    title={'I own my home outright\t\t\t\t\t\t'}
                    onPress={() => {
                      setOwnHome(!ownHome), changeData(6, !ownHome);
                    }}
                  />
                </View>
              )}

              {!ownHome && (
                <TextInput
                  keyboardType="number-pad"
                  editable={editable}
                  title={
                    type === 'Renter'
                      ? 'Monthly rent payment  '
                      : 'Monthly payment amount'
                  }
                  placeholderTextColor={colors?.lightText}
                  style={styles.input}
                  placeholder={'$0'}
                  type={'PriceInput'}
                  value={monthlyPayment}
                  onChangeText={(val) => {
                    onNumberChange(val, setmonthlyPayment, Standards.price),
                      changeData(7, val);
                  }}
                  titleStyle={styles?.titleStylePayment}
                />
              )}

              {type === 'Owner' && (
                <>
                  <TextInput
                    keyboardType="number-pad"
                    placeholderTextColor={colors?.lightText}
                    editable={editable}
                    title={'Est. mortgage amount'}
                    style={styles.monthlyPayment}
                    placeholder={'$0'}
                    style={styles.input}
                    type={'PriceInput'}
                    value={mortgageAmount}
                    onChangeText={(val) => {
                      onNumberChange(val, setMortgageAmount, Standards.price),
                        changeData(8, val);
                    }}
                    titleStyle={styles?.titleStylePayment}
                  />
                  <TextInput
                    keyboardType="number-pad"
                    style={styles.input}
                    placeholderTextColor={colors?.lightText}
                    editable={editable}
                    type={'PriceInput'}
                    title={'Est. market value'}
                    placeholder={'$0'}
                    value={marketValue}
                    onChangeText={(val) => {
                      onNumberChange(val, setMarketValue, Standards.price),
                        changeData(9, val);
                    }}
                    titleStyle={styles?.titleStylePayment}
                  />
                </>
              )}

              <TextInput
                title={
                  type === 'Owner' ? 'Mortgage holder name' : 'LandLord name'
                }
                containerStyle={styles.inputContainer}
                editable={editable}
                value={labelName}
                placeholderTextColor={colors?.lightText}
                onChangeText={(val) => {
                  setLabelName(val), changeData(10, val);
                }}
                style={styles.input}
                placeholder={''}
              />
            </View>
          </View>
        </ScrollView>
      </AvoideKeyBoard>
      <NavigationButton
        onNextPressed={GoToNext}
        onBackPressed={() => {
          navigation.goBack();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
  },
  heading: {
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    color: Colors.white,
    marginTop: responsiveHeight(5),
  },
  titleStyle: {
    bottom: responsiveHeight(1),
    textTransform: 'none',
  },
  pickerContainerStyle: {
    height: responsiveHeight(5),
  },
  checkBox: {
    backgroundColor: colors.blackLight,
    height: responsiveHeight(2.7),
    width: responsiveHeight(2.7),
    borderWidth: 0,
  },
  titleContainerStyle: {flex: 0.45, backgroundColor: Colors.dimWhite},
  text: {
    color: Colors.white,
    width: responsiveWidth(90),
    marginTop: responsiveHeight(5),
    fontSize: FONT_SIZE.medium,
    alignSelf: 'center',
    lineHeight: responsiveHeight(2.5),
  },
  headerEquifax: {
    backgroundColor: Colors.primaryLight,
  },
  addressStyle: {
    color: Colors.white,
    width: responsiveWidth(93),
    fontSize: FONT_SIZE.medium,
    lineHeight: responsiveHeight(2.5),
    marginTop: responsiveHeight(4),
  },
  seperator1: {height: responsiveHeight(1)},
  btnView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(1),
  },
  textInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  checkBoxStyle: {
    marginLeft: responsiveWidth(7),
    backgroundColor: Colors.blackLight,
    borderWidth: 0,
  },
  titleStylePayment: {
    marginTop: responsiveHeight(2),
    textTransform: 'none',
  },
  labelStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingLeft: -responsiveWidth(5),
    textTransform: 'none',
    fontFamily: Fonts.regular,
  },
  checkBox: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'flex-end',
    fontFamily: Fonts.bold,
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
  indicator: {
    paddingTop: responsiveHeight(1),
    backgroundColor: Colors.primaryLight,
    width: responsiveWidth(100),
    alignSelf: 'center',
  },
  // input: {
  //   borderColor: Colors.dimWhite,
  //   paddingLeft: responsiveWidth(5),
  //   ...BORDERRADIUS,
  //   borderWidth: 1,
  //   width: responsiveWidth(90),
  //   height: responsiveScreenHeight(5),
  //   marginTop: responsiveHeight(1),
  //   backgroundColor: Colors.primaryBorderColor,
  // },
  inputContainer: {
    width: responsiveWidth(90),

    marginTop: responsiveHeight(2),
    alignSelf: 'center',
  },
  input: {
    backgroundColor: Colors.blackLight,
    ...BORDERRADIUSNew,
    fontSize: FONT_SIZE.medium,
    borderColor: Colors.optionsView,
    height: responsiveScreenHeight(5),
  },
  btn: {
    width: responsiveWidth(44.5),
    backgroundColor: Colors.optionsView,
    margin: responsiveWidth(0.5),
    height: responsiveHeight(6.5),
  },
  seperator: {
    height: responsiveWidth(0.3),
    marginTop: responsiveHeight(3),
    backgroundColor: Colors.dimWhite,
    width: responsiveWidth(90),
  },

  rowView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveHeight(4),
  },

  monthlyPayment: {
    ...BORDERRADIUS,
    fontSize: responsiveFontSize(1.6),
    color: Colors?.white,
    fontFamily: Fonts.bold,
    backgroundColor: Colors.primaryBorderColor,
    paddingHorizontal: responsiveWidth(4),
    height: responsiveScreenHeight(5),
    width: '100%',
    borderColor: Colors.dimWhite,
    borderWidth: responsiveFontSize(0.1),
  },
  pickerTitle: {
    fontSize: responsiveWidth(3.2),
  },
});

export default Step;
