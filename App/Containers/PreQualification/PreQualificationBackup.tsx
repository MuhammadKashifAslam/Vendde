import React, {useEffect, useRef, useState} from 'react';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddVehiclePicker,
  AvoideKeyBoard,
  Button,
  Header,
  MiddleText,
  TextInput,
  Loader,
} from '../../Components';

import {IOS, Mask, PlaceHolders, Standards, Toast_Types} from '../../Constants';
import {EquiFaxActions, UserActions} from '../../Constants/ActionNames';
import {IState} from '../../Models';
import {Colors, Fonts, Images} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {checkIfEmpty, onNumberChange, PICKER_TITLES} from '../../Utilities';
import Rating from './PreQualificationComponents/Rating';
import CalculatorPrequalification from './CalculatorPrequalification/CalculatorPrequalification';

const PreQualification = ({navigation}) => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state?.user?.user);

  const preQualification = useSelector(
    (state: IState) => state?.user?.preQualification
  );
  const preQualificationData = useSelector(
    (state: IState) => state?.equifax?.getPreQualification
  );

  const scrollRef = useRef<ScrollView>(null);
  const [status, setStatus] = useState('');

  const [firstName, setfirstName] = useState('');
  const [middleName, setmiddleName] = useState('');
  const [lastName, setlastName] = useState('');
  const [suffix, setsuffix] = useState('');
  const [email, setemail] = useState('');
  const [phoneNo, setphoneNo] = useState('');
  //
  const [street, setstreet] = useState('');
  const [city, setcity] = useState('');
  const [province, setprovince] = useState('');
  const [postalCode, setpostalCode] = useState('');
  const [userType, setuserType] = useState(
    preQualificationData?.data?.pQPersonalDetail?.residenceType === 'owner'
      ? 1
      : 2
  );
  const [houseRent, sethouseRent] = useState('');
  const [yearlyIncome, setyearlyIncome] = useState('');
  const [organization, setorganization] = useState('');
  const [occupation, setoccupation] = useState('');

  //Shahzeb^^^^^^

  const [year, setyear] = useState('2');
  const [yearofincome, setyearofincome] = useState('');
  const [month, setmonth] = useState('2');
  const [monthsofincome, setmonthsofincome] = useState('');
  const [employmentStatus, setemploymentStatus] = useState('');
  const employmentStatusId = useRef(0);

  const [employmentStatusList, setemploymentStatusList] = useState([
    {
      id: 1,
      name: 'Primary Income From Social Security Or Similar',
    },
    {
      id: 2,
      name: 'COVID19 Has Not Affected My Hours Or salary',
    },

    {
      id: 3,
      name: 'COVID19 Has Reduced My Hours Or salary',
    },

    {
      id: 4,
      name: 'Unemployed Or Furloughed Due To COVID19',
    },
  ]);

  const [currentOpenPicker, setcurrentOpenPicker] = useState('');
  const [RatingList, setRatingList] = useState([
    {
      id: 0,
      name: 'POOR',
      checked: true,
    },
    {
      id: 1,
      name: 'Average',
      checked: false,
    },
    {
      id: 2,
      name: 'GOOD',
      checked: false,
    },
    {
      id: 3,
      name: 'EXCELLENT',
      checked: false,
    },
  ]);

  const [monthlist, setmonthlist] = useState([
    {name: '1'},
    {name: '2'},
    {name: '3'},
    {name: '4'},
    {name: '5'},
    {name: '6'},
    {name: '7'},
    {name: '8'},
    {name: '9'},
    {name: '10'},
    {name: '11'},
    {name: '12'},
  ]);

  const [yearlist, setyearlist] = useState([
    {name: '1'},
    {name: '2'},
    {name: '3'},
    {name: '4'},
    {name: '5'},
    {name: '6'},
    {name: '7'},
    {name: '8'},
  ]);

  const [genderlist, setgenderlist] = useState([
    {name: '1'},
    {name: '2'},
    {name: '3'},
    {name: '4'},
    {name: '5'},
    {name: '6'},
    {name: '7'},
    {name: '8'},
  ]);

  useEffect(() => {
    /*
        "roleId": 5,
        "imageUrl": "http://qc.muv.ca:84/Resources/Images/ProfileImages/profile.jpg",
        "isQuizAttempted": false,
        "dateOfBirth": null,
        "drivingLicence": "null",
        "gender": 1,
        "languageId": 3,
        "occupationId": 4,
        "sin": "null",
        "licenseExpireyDate": null,
        "isActivated": true,
        "memberSince": "2021-03-17T10:08:18.0141265",
        "connectedMuver": []
    */
    dispatch(EquiFaxActions.getPreQualificationRequest(user?.userId));

    if (user) {
      user.firstName ? setfirstName(user.firstName) : '';
      user.lastName ? setlastName(user.lastName) : '';

      user.email ? setemail(user.email) : '';
      user.phoneNumber ? setphoneNo(user.phoneNumber) : '';
    }
  }, []);

  const onSave = () => {
    if (
      checkIfEmpty(firstName, 'Please enter your first name', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(45), animated: true});
      return;
    }

    if (
      checkIfEmpty(lastName, 'Please enter your last name', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(60), animated: true});
      return;
    }

    if (checkIfEmpty(email, 'Please enter your email', Toast_Types.info)) {
      scrollRef.current.scrollTo({y: responsiveHeight(76), animated: true});
      return;
    }

    if (checkIfEmpty(phoneNo, 'Please enter your phone no', Toast_Types.info)) {
      scrollRef.current.scrollTo({y: responsiveHeight(80), animated: true});

      return;
    }

    if (
      checkIfEmpty(street, 'Please enter your street address', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(100), animated: true});
      return;
    }

    if (checkIfEmpty(city, 'Please enter your city', Toast_Types.info)) {
      scrollRef.current.scrollTo({y: responsiveHeight(105), animated: true});
      return;
    }

    if (
      checkIfEmpty(province, 'Please enter your province', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(110), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        postalCode,
        'Please enter your postal code',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(115), animated: true});
      return;
    }

    if (
      checkIfEmpty(houseRent, 'Please enter your House Rent', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(150), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        year,
        'Please enter your Year in length of time',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(160), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        month,
        'Please enter your Month in length of time',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(160), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        yearlyIncome,
        'Please enter your yearly income',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(170), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        employmentStatus,
        'Please select employment status',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(175), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        organization,
        'Please enter your organization',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(180), animated: true});
      return;
    }

    if (
      checkIfEmpty(occupation, 'Please enter your Occupation', Toast_Types.info)
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(190), animated: true});
      return;
    }

    if (
      checkIfEmpty(
        yearofincome,
        'Please select years of recieving income',
        Toast_Types.info
      )
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(200), animated: true});
      return;
    }

    if (
      checkIfEmpty(monthsofincome, 'Please select months  of recieving income')
    ) {
      scrollRef.current.scrollTo({y: responsiveHeight(200), animated: true});
      return;
    }
    let found = RatingList.find((item, index) => {
      return item.checked === true;
    });

    if (checkIfEmpty(found, 'Please select credit rating', Toast_Types.info)) {
      scrollRef.current.scrollTo({y: responsiveHeight(230), animated: true});
      return;
    }

    if (checkIfEmpty(firstName, 'Please enter first name', Toast_Types.info)) {
      scrollRef.current.scrollTo({y: responsiveHeight(130), animated: true});
      return;
    }

    let data = {
      firstName: firstName?.replace(/^\s+|\s+$/g, ''),
      middleName: middleName?.replace(/^\s+|\s+$/g, ''),
      lastName: lastName?.replace(/^\s+|\s+$/g, ''),
      suffix: suffix?.replace(/^\s+|\s+$/g, ''),
      // dateOfBirth: '02/03/1994',
      address: street + ',' + city + ',' + province + ',' + postalCode,
      homeType: userType,
      //
      email: email?.replace(/^\s+|\s+$/g, ''),
      houseRent: houseRent?.replace(/,/g, ''),
      addressInYears: year,
      phoneNumber: phoneNo?.replace(/^\s+|\s+$/g, ''),
      addressInMonths: month,
      yearlyIncome: yearlyIncome?.replace(/,/g, ''),
      incomeDurationInYears: yearofincome,
      incomeDurationInMonths: monthsofincome,

      employmentStatus: employmentStatusId.current,
      organization: organization,
      occupation: occupation,
      creditRating: found.id + 1,
    };

    dispatch(UserActions.addPreQualificationRequest(data));
  };
  useEffect(() => {
    let Statuses = [
      {name: 'Full Time', id: 1},
      {name: 'Part Time', id: 2},
      {name: 'UnEmployed', id: 3},
      {name: 'Disability', id: 4},
      {name: 'Retired', id: 5},
    ];
    Statuses.forEach((item, index) => {
      if (
        item.id ===
        preQualificationData?.data?.pQEmploymentDetail[0]?.employmentStatus
      ) {
        setStatus(item.name);
      }
    });
  }, []);
  let data = `${street ? street : ''}${city ? ',' + city : ''}${
    province ? ',' + province : ''
  } ${postalCode ? ',' + postalCode : ''}`;
  return (
    <View style={styles.container}>
      <Loader fullScreen loading={preQualification.loading} />

      <Header
        type={'Setting_Header'}
        title={'Pre-qualification'}
        onBackPress={navigation.goBack}
      />
      <AvoideKeyBoard>
        <ScrollView
          disableScrollViewPanResponder={true}
          contentContainerStyle={LISTPADDINGBOTTOM}
          ref={scrollRef}
          style={styles.SubContainer}>
          <MiddleText
            textTransform={'uppercase'}
            size={2}
            text={'Personal Information'}
            isBold
            left
          />
          <MiddleText
            style={{lineHeight: 20}}
            textTransform={'capitalize'}
            size={1.5}
            text={
              'The information will determine your identity and is never shared without your consent'
            }
            left
          />
          <MiddleText
            style={{lineHeight: 20}}
            textTransform={'capitalize'}
            size={1.5}
            text={
              "To ensure accurate terms,all information provided must match the way it appears on your driver's licence"
            }
            left
          />
          <MiddleText
            style={{lineHeight: 20}}
            textTransform={'capitalize'}
            size={1.5}
            text={
              "If you have already uploaded your driver's licence information, "
            }
            left
          />
          <View style={styles.Clickcontainer}>
            <View>
              <Text style={{color: 'white'}}> click</Text>
            </View>
            <View style={{flexDirection: 'row', paddingLeft: '10%'}}>
              <Image
                style={[styles.imageStyle]}
                resizeMethod={'scale'}
                resizeMode={'contain'}
                source={Images.question}
              />
              <View style={{marginLeft: '5%'}}>
                <Text
                  style={[
                    styles.Linkcolour,
                    {textDecorationLine: 'underline'},
                  ]}>
                  {' '}
                  here.
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.personaldetailscontainer}>
            <TextInput
              placeholder={PlaceHolders?.firstName}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
              value={firstName}
              onChangeText={setfirstName}
            />
            <TextInput
              placeholder={'Middle Name (Optional)'}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
              value={middleName}
              onChangeText={setmiddleName}
            />
            <TextInput
              placeholder={PlaceHolders?.lastName}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
              value={lastName}
              onChangeText={setlastName}
            />
            <TextInput
              placeholder={'Suffix (Optional)'}
              placeholderTextColor={Colors?.dimWhite}
              value={suffix}
              onChangeText={setsuffix}
              style={styles.textInputView}
            />
            <TextInput
              placeholder={PlaceHolders?.email}
              keyboardType={'email-address'}
              placeholderTextColor={Colors?.dimWhite}
              value={email}
              onChangeText={setemail}
              style={styles.textInputView}
            />
            <TextInput
              placeholder={PlaceHolders?.phoneNumber}
              value={phoneNo}
              keyboardType={'number-pad'}
              onChangeText={setphoneNo}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
            />
          </View>

          <MiddleText
            style={styles.middleText}
            textTransform={'uppercase'}
            size={2}
            text={'MY HOME ADDRESS'}
            isBold
            left
          />

          <TextInput
            // value={street || city || province || postalCode ? data : null}
            placeholder={'Start typing your home address'}
            placeholderTextColor={Colors?.dimWhite}
            style={[
              styles.textInputView,
              {
                backgroundColor: '#3c3453',
                borderColor: Colors?.greyText,
                marginVertical: '10%',
              },
            ]}
            value={preQualificationData?.data?.customerProfile?.addressLine}
            type={'validation'}
            error={null}
            editable={false}
          />

          <View style={styles.personaldetailscontainer}>
            <TextInput
              //   value={street}
              onChangeText={setstreet}
              placeholder={'Street Name and #'}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
              value={preQualificationData?.data?.customerProfile?.addressLine}
            />

            <TextInput
              value={preQualificationData?.data?.customerProfile?.city}
              onChangeText={setcity}
              placeholder={'City'}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
            />

            <TextInput
              value={preQualificationData?.data?.customerProfile?.province}
              onChangeText={setprovince}
              placeholder={'Province'}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
            />
            <TextInput
              value={preQualificationData?.data?.customerProfile?.postalCode}
              onChangeText={setpostalCode}
              placeholder={'Postal Code'}
              placeholderTextColor={Colors?.dimWhite}
              style={styles.textInputView}
            />
          </View>

          <View style={styles.ButtonsView}>
            <Button
              onPress={() => {
                setuserType(1);
              }}
              title={'Owner'}
              style={[
                styles.searchButton,
                userType === 1 ? styles.selectedButton : null,
              ]}
              titleStyle={styles.searchButtonTitle}
            />
            <Button
              onPress={() => {
                setuserType(2);
              }}
              title={'Renter'}
              style={[
                styles.searchButton,
                userType === 2 ? styles.selectedButton : null,
              ]}
              titleStyle={styles.searchButtonTitle}
            />
          </View>

          <TextInput
            placeholder={'$3000'}
            keyboardType={'number-pad'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
            value={
              preQualificationData?.data?.pQPersonalDetail[0]?.monthlyPayment +
              ''
            }
            onChangeText={(text) => {
              onNumberChange(text, sethouseRent, Standards.price);
            }}
          />

          <MiddleText
            textTransform={'uppercase'}
            size={1.5}
            text={'Length of time at your current address?'}
            isBold
            left
          />

          <View style={styles.smallPickerContainer}>
            <View style={{marginRight: '1%'}}>
              <AddVehiclePicker
                optionsContainer={styles.optionsContainer}
                type={'SmallPicker'}
                value={
                  preQualificationData?.data?.pQPersonalDetail[0]
                    ?.durationYears + ''
                }
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                title={PICKER_TITLES.Year}
                options={yearlist}
                // optionsView={{backgroundColor: 'red'}}
                onOptionSelect={(option) => {
                  if (year === option.name) {
                    setcurrentOpenPicker('');
                  } else {
                    let data = option.name;
                    setyear(option.name);
                    setcurrentOpenPicker('');
                  }
                }}
              />
              {/* {currentOpenPicker === PICKER_TITLES.Year ? (
                <GetOptions
                  options={yearlist}
                  onOptionPressed={(option) => {
                    if (year === option.name) {
                      setcurrentOpenPicker('');
                    } else {
                      let data = option.name;
                      setyear(option.name);
                      setcurrentOpenPicker('');
                    }
                  }}
                />
              ) : null} */}
            </View>

            <View>
              <AddVehiclePicker
                type={'SmallPicker'}
                value={
                  preQualificationData?.data?.pQPersonalDetail[0]
                    ?.durationMonths + ''
                }
                optionsContainer={styles.optionsContainer}
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                title={PICKER_TITLES.Months}
                options={genderlist}
                onOptionSelect={(option) => {
                  if (month === option.name) {
                    setcurrentOpenPicker('');
                  } else {
                    let data = option.name;
                    setmonth(option.name);
                    setcurrentOpenPicker('');
                  }
                }}
              />
            </View>
          </View>

          <TextInput
            placeholder={'YEARLY INCOME'}
            placeholderTextColor={Colors?.dimWhite}
            keyboardType={'number-pad'}
            style={styles.textInputView}
            value={
              preQualificationData?.data?.pQEmploymentDetail[0]?.income + ''
            }
            onChangeText={(text) => {
              onNumberChange(text, setyearlyIncome, Standards.price);
            }}
            mask={Mask.price}
          />

          <AddVehiclePicker
            //  type={'SmallPicker'}
            currentOpenPicker={currentOpenPicker}
            setcurrentOpenPicker={setcurrentOpenPicker}
            rightBig
            longText
            style={styles.picker}
            value={status}
            title={PICKER_TITLES.EMPLOYEMNT_STATUS}
            options={employmentStatusList}
            onOptionSelect={(option) => {
              if (employmentStatus === option.name) {
                setcurrentOpenPicker('');
              } else {
                let data = option.name;
                employmentStatusId.current = option.id;
                setemploymentStatus(option.name);
                setcurrentOpenPicker('');
              }
            }}
          />

          <TextInput
            placeholder={'ORGANIZATION'}
            value={
              preQualificationData?.data?.pQEmploymentDetail[0]?.organization
            }
            onChangeText={setorganization}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />

          <TextInput
            //value={preQualificationData?.data?.pQEmploymentDetail[0]?.organization}
            onChangeText={setoccupation}
            placeholder={'OCCUPATION'}
            placeholderTextColor={Colors?.dimWhite}
            style={styles.textInputView}
          />

          <MiddleText
            textTransform={'uppercase'}
            size={1.5}
            text={'How long have you been receiving this income?'}
            isBold
            left
          />
          <View style={styles.smallPickerContainer}>
            <View style={{marginRight: '1%'}}>
              <AddVehiclePicker
                type={'SmallPicker'}
                value={
                  preQualificationData?.data?.pQEmploymentDetail[0]
                    ?.durationYears + ''
                }
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                title={PICKER_TITLES.yearofincome}
                options={genderlist}
                optionsContainer={styles.optionsContainer}
                onOptionSelect={(option) => {
                  if (yearofincome === option.name) {
                    setcurrentOpenPicker('');
                  } else {
                    let data = option.name;
                    setyearofincome(option.name);
                    setcurrentOpenPicker('');
                  }
                }}
              />
            </View>
            <View>
              <AddVehiclePicker
                type={'SmallPicker'}
                value={
                  preQualificationData?.data?.pQEmploymentDetail[0]
                    ?.durationMonths + ''
                }
                currentOpenPicker={currentOpenPicker}
                setcurrentOpenPicker={setcurrentOpenPicker}
                title={PICKER_TITLES.MonthsOfIncome}
                options={monthlist}
                optionsContainer={styles.optionsContainer}
                onOptionSelect={(option) => {
                  if (monthsofincome === option.name) {
                    setcurrentOpenPicker('');
                  } else {
                    let data = option.name;
                    setmonthsofincome(option.name);
                    setcurrentOpenPicker('');
                  }
                }}
              />
            </View>
          </View>
          <MiddleText
            textTransform={'uppercase'}
            size={2}
            text={'Pick your Ideal payment'}
            isBold
            left
          />

          <MiddleText
            textTransform={'uppercase'}
            size={1.5}
            text={'How would you describe your credit rating?'}
            isBold
            left
          />
          <Rating
            // onSelect={(item) => {
            //   changeSelectedFilters(PICKER_TITLES.CYLINDER, item);
            // }}
            Rating={RatingList}
            setRating={setRatingList}
          />

          <CalculatorPrequalification />

          <Button
            disabled={true}
            onPress={onSave}
            title={'Save & Review'}
            style={[
              styles.searchButton,
              styles.selectedButton,
              {
                marginHorizontal: '15%',
                marginTop: '20%',
                backgroundColor: Colors.optionsView,
              },
            ]}
            titleStyle={styles.searchButtonTitle}
          />
          <MiddleText
            style={{lineHeight: 20}}
            textTransform={'capitalize'}
            size={1.5}
            text={
              '*Consumer Report: By clicking "Save & Review" I give VENDDE written consent to obtain, now and periodically, consumer credit reports (Report) about me from consumer repoting agencies to show current & future credit products & services I perqualify for when financing with VENDDE. I understand this authorizes VENDDE to get multiple reports, but will not impact my credit score. This authorization expires when my current account terminates uness I revoke earlier by contacting VENDDE at *********@vendde.ca'
            }
            isBold
            left
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  picker: {
    marginVertical: '5%',
  },
  SubContainer: {
    flex: 1,
    paddingHorizontal: '5%',
  },
  optionsContainer: {
    width: '33.2%',
    marginRight: responsiveWidth(11.2),
    zIndex: 5,
  },

  ButtonsView: {
    flexDirection: 'row',

    marginVertical: '5%',
  },
  searchButton: {
    backgroundColor: Colors?.optionsView,
    flex: 1,
    marginHorizontal: 1,
  },
  selectedButton: {backgroundColor: '#484065'},

  searchButtonTitle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
  },
  textInputView: {
    backgroundColor: Colors?.skeletonBackground,
    borderWidth: 1,
    borderColor: Colors?.optionsView,
    borderRadius: 3,
    marginBottom: '3%',
  },
  optionsView: {
    backgroundColor: Colors?.optionsView,
    borderColor: Colors?.greyText,
    borderRadius: 5,
    height: responsiveHeight(6),
  },
  titleContainer: {
    backgroundColor: Colors?.primary,
  },
  personaldetailscontainer: {
    marginVertical: '10%',
  },
  Clickcontainer: {flexDirection: 'row', marginBottom: '10%'},
  Linkcolour: {color: Colors?.primaryButton},
  smallPickerContainer: {
    flexDirection: 'row',
    marginBottom: '10%',
    justifyContent: 'space-around',
    ...(IOS ? {zIndex: 1} : null),
  },
});

export default PreQualification;
