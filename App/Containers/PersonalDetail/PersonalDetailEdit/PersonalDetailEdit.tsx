import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput as RNTextInput,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddVehiclePicker,
  AvoideKeyBoard,
  Button,
  CheckBox,
  DatePicker,
  GradientButton,
  MultiLineTextInput,
  PickerCustom,
  StatusBar,
  TextInput,
  UploadLicence,
} from '../../../Components';
import {
  ASYNC_VAR,
  currentDate,
  dateFormat,
  FONT_SIZE,
  IOS,
  Mask,
  PlaceHolders,
  Text_Input_Titles,
  UserRole,
} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {Language_List} from '../../../Constants/MetaData';
import {IState} from '../../../Models';
import {Colors, Fonts, Images} from '../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../../Themes/Helpers';
import {
  allowOnlyAlphabet,
  catchError,
  checkIfEmpty,
  InterestGroup,
  isEmptyObject,
  keyExtractor,
  PICKER_TITLES,
  saveInAsyncStorage,
} from '../../../Utilities';
import {CheckBoxList} from '../../Filters/FiltersComponents';

const PersonalDetail = ({route, navigation}) => {
  let user = useSelector((state: IState) => state?.user?.user);

  const userDetailRequest = useSelector(
    (state: IState) => state.user.userdetail
  );
  const To = route?.params?.params?.To;
  const dispatch = useDispatch();
  const scrollRef = useRef<ScrollView>(null);
  const [insurranceNumber, setinsurranceNumber] = useState(false);
  const [licenseEarnedDate, setlicenseEarnedDate] = useState(null);
  const [firstName, setfirstName] = useState('');
  const [middleName, setmiddleName] = useState('');
  const [lastName, setlastName] = useState('');
  const [email, setemail] = useState('');
  const [suffix, setsuffix] = useState('');
  const [phoneNumber, setphoneNumber] = useState('');
  const [dateOfBirth, setdateOfBirth] = useState('');
  const [occupation, setoccupation] = useState(0);
  const [drivingLicence, setdrivingLicence] = useState('');
  const [sin, setsin] = useState('');
  const [languageId, setlanguageId] = useState('');
  const [provisonalLicenseNumber, setprovisonalLicenseNumber] = useState(null);
  const middleNameFocus = useRef<RNTextInput>('');
  const lastNameFocus = useRef<RNTextInput>('');
  const suffixFocus = useRef<RNTextInput>('');
  const emailFocus = useRef<RNTextInput>('');
  const phoneNumbeFocus = useRef<RNTextInput>('');
  const [dateOB, setDOB] = useState();
  const [licenseDate, setlicenseDate] = useState(new Date());
  const [languageSaveInAsync, setLanugaeSaveInAsync] = useState([]);

  const occupationIdFocus = useRef<RNTextInput>('');
  const licenseNoFocus = useRef<RNTextInput>('');
  const sinFocus = useRef<RNTextInput>('');
  const [currentOpenPicker, setcurrentOpenPicker] = useState('');
  const [changesMade, setchangesMade] = useState(false);
  const [unDoChanges, setunDoChanges] = useState(true);
  const [languagelist, setlanguagelist] = useState(Language_List);

  const [firstCar, setFirstCar] = useState('');
  const [currentCar, setCurrentCar] = useState('');
  const [dreamCar, setDreamCar] = useState('');

  const [venddorAbout, setVenddorAbout] = useState('');
  const [userLanguages, setUserLanguages] = useState([]);
  const [selectedLanguage, setselectedLanguage] = useState([]);
  const [userInterest, setUserInterest] = useState([]);

  const [languages, setlanguages] = useState([
    {
      id: 1,
      name: 'English',
      checked: false,
    },
    {
      id: 2,
      name: 'French',
      checked: false,
    },
    {
      id: 3,
      name: 'German',
      checked: false,
    },
    {
      id: 4,
      name: 'Bengali',
      checked: false,
    },
  ]);

  useEffect(() => {
    if (!isEmptyObject(user)) {
      if (
        user?.userLanguages?.length > 0 &&
        user?.roleId === UserRole?.venddor
      ) {
        let found = user?.userLanguages?.map((match, index) => {
          return match?.language?.id;
        });
        if (found) {
          setUserLanguages([...found]);
          uploadedlist[0].selectedLanguages = [...found];
        }
      }
    }
  }, [user, unDoChanges, user?.userLanguages]);

  useEffect(() => {
    if (user && !changesMade) {
      if (user?.dateOfBirth) {
        setDOB(new Date(user?.dateOfBirth));

        user?.dateOfBirth
          ? setdateOfBirth(
              dateFormat((user?.dateOfBirth + '')?.replace(/\s/gi, ''))
            )
          : '';
      }

      setlicenseDate(
        user?.licenseEarnedDate ? new Date(user?.licenseEarnedDate) : new Date()
      );
      setinsurranceNumber(user?.isPrivate === true ? true : false);
      user?.firstName ? setfirstName(() => user?.firstName) : '';
      setlastName(user?.lastName);
      setemail(user?.email);
      setmiddleName(user?.middleName);
      setphoneNumber(user?.cellNumber);
      setsuffix(user?.suffix);

      user?.userInterests && user?.userInterests?.length
        ? user?.userInterests?.forEach((item, index) => {
            if (item?.rank === 1) {
              setFirstCar(item?.description);
            }
            if (item?.rank === 2) {
              setCurrentCar(item?.description);
            }

            if (item?.rank === 3) {
              setDreamCar(item?.description);
            }
          })
        : null;

      setUserInterest(user?.userInterests ? user?.userInterests : null);
      setdrivingLicence(user?.drivingLicence);
      setVenddorAbout(user?.description);
      // setgender(user?.gender);
      setlanguageId(user?.languageId || 1);
      setoccupation(user?.occupation);
      setsin(user?.sin);
      setprovisonalLicenseNumber(user?.provisonalLicenseNumber);
      user?.licenseEarnedDate
        ? setlicenseEarnedDate(
            currentDate(user?.licenseEarnedDate.toString()).format(
              'MMM DD, YYYY'
            )
          )
        : '';
      setLanugaeSaveInAsync([...user?.userLanguages]);
      uploadedlist[0].firstName = user?.firstName;
      uploadedlist[0].lastName = user?.lastName;
      uploadedlist[0].email = user?.email;
      uploadedlist[0].middleName = user?.middleName;
      uploadedlist[0].cellNumber = user?.cellNumber;
      uploadedlist[0].description = user?.description;
      uploadedlist[0].userInterests = user?.userInterests;
      uploadedlist[0].suffix = user?.suffix;
      user?.dateOfBirth
        ? (uploadedlist[0].dateOfBirth = user?.dateOfBirth)
        : '';
      uploadedlist[0].drivingLicence = user?.drivingLicence;
      uploadedlist[0].languageId = user?.languageId || 1;
      uploadedlist[0].occupation = user?.occupation;
      uploadedlist[0].occupationId = user?.occupation;
      uploadedlist[0].sin = user?.sin;
      uploadedlist[0].provisonalLicenseNumber = user?.provisonalLicenseNumber;

      uploadedlist[0]?.licenseEarnedDate
        ? (uploadedlist[0].licenseEarnedDate = user?.licenseEarnedDate)
        : '';

      preValuecheck(user?.languageId || 1);
      if (
        user?.userLanguages?.length > 0 &&
        user?.roleId === UserRole?.venddor
      ) {
        let selectedLanguageArray = [];
        const newArray = languages.filter((item, index) => {
          let found = user?.userLanguages?.find((match, index) => {
            return item?.id === match?.language?.id;
          });
          if (found) {
            item.checked = true;
            selectedLanguageArray.push(item);
          } else {
            item.checked = false;
          }

          return item;
        });
        setselectedLanguage([...selectedLanguageArray]);
        setlanguages([...newArray]);
      } else {
        setselectedLanguage([user?.languageId || 1]);
        uploadedlist[0].selectedLanguages = [user?.languageId || 1];
      }
    }
  }, [user, unDoChanges, user?.userLanguages]);

  const saveLanguageInAsync = (value) => {
    let isMatch = false;
    let newdata = {
      id: 378,
      userId: user?.userId,
      languageId: value?.id,
      default: false,
      language: {
        id: value?.id,
        name: value?.name,
        code:
          value?.id == 1
            ? 'EN'
            : value?.id == 2
            ? 'FR'
            : value?.id == 3
            ? 'DE'
            : value?.id == 4
            ? 'BG'
            : '',
      },
    };

    if (user?.userLanguages?.length > 0) {
      const newArray = languageSaveInAsync.filter((item, index) => {
        if (item?.language?.id === value?.id) {
          languageSaveInAsync.slice(item);
          isMatch = true;
          return;
        }
        return item;
      });
      if (isMatch) {
        setLanugaeSaveInAsync([...newArray]);
      } else {
        setLanugaeSaveInAsync([...newArray, newdata]);
      }
    }
  };

  const onAddVehicleProfile = (value) => {
    const filteredList = userInterest.filter((item, index) => {
      return item.rank !== value?.rank;
    });
    setUserInterest([...filteredList, value]);
    check([...filteredList, value], 'Interest');
  };

  const onChangeVehiclePrice = (id, text) => {
    let data = {
      id: 0,
      description: text,
      label: id == 1 ? 'First Car' : id === 2 ? 'Current Car' : 'Dream Car',
      rank: id,
      userId: user?.userId,
      groupId: InterestGroup.Car,
    };
    if (id === 1) {
      setFirstCar(text);
      onAddVehicleProfile(data);
    } else if (id === 2) {
      setCurrentCar(text);
      onAddVehicleProfile(data);
    } else {
      setDreamCar(text);
      onAddVehicleProfile(data);
    }
  };

  const [uploadedlist, setuploadedlist] = useState([
    {
      firstName: firstName,
      lastName: `${lastName}`,
      middleName: `${middleName}`,
      cellNumber: `${phoneNumber}`,
      suffix: `${suffix}`,
      dateOfBirth:
        dateOfBirth && `${currentDate(dateOfBirth).format('DD/MM/YYYY')}`,
      languageId: ``,
      occupation: occupation,
      occupationId: occupation,
      email: `${email}`,
      sin: `${sin}`,
      drivingLicence: `${drivingLicence}`,
      provisonalLicenseNumber: `${provisonalLicenseNumber}`,
      licenseEarnedDate:
        user?.roleId !== UserRole?.member
          ? `${currentDate(licenseEarnedDate).format('MMM DD, YYYY')}`
          : null,
      isPrivate: `${insurranceNumber}`,
      selectedLanguages: `${userLanguages}`,
      description: `${venddorAbout}`,
      userInterests: `${userInterest}`,
    },
  ]);

  const onRemove = (title, value) => {
    const newArr = selectedLanguage.filter((item) => {
      return item?.name !== value?.name;
    });

    const removeLanguage = userLanguages.filter((item) => {
      return item !== value?.id;
    });
    saveLanguageInAsync(value);
    setUserLanguages([...removeLanguage]);
    setselectedLanguage([...newArr]);
    check([...removeLanguage], 'UserLanguages');
  };

  const preValuecheck = (y) => {
    if (y === null) {
      setlanguageId('ENGLISH');
    } else if (y === 1) {
      setlanguageId('ENGLISH');
    } else if (y === 2) {
      setlanguageId('FRENCH');
    } else {
      setlanguageId('ENGLISH');
    }
  };
  const rendersItemLanguage = ({item: data, index: dataIndex}: any) => {
    const onselectedFiltersPress = () => {
      setchangesMade(true);
      const filteredList = languages.filter((item, index) => {
        if (item?.name === data.name) {
          item.checked = false;
        }
        return item;
      });

      const filteredListLanguage = selectedLanguage.filter((item, index) => {
        return index !== dataIndex;
      });

      const removeLanguage = userLanguages.filter((item) => {
        return item !== data?.id;
      });
      saveLanguageInAsync(data);
      setUserLanguages([...removeLanguage]);
      check([...removeLanguage], 'UserLanguages');
      setlanguagelist([...filteredList]);
      setselectedLanguage([...filteredListLanguage]);
    };

    return (
      <Button
        onPress={onselectedFiltersPress}
        style={styles?.selectedFilterbutton}
        title={data?.name}
        type={'rowButton'}
        titleStyle={styles.selectedFilterbuttonText}
        iconStyle={styles.filterButtonCloseIconStyle}
        icon={Images.close}
      />
    );
  };
  const check = (value, name) => {
    setchangesMade(true);
    setcurrentOpenPicker('');
    let obj = {...uploadedlist[0]};
    if (name === 'firstName') {
      if (obj) obj.firstName = value;
    } else if (name === 'lastName') {
      if (obj) obj.lastName = value;
    } else if (name === 'middleName') {
      if (obj) obj.middleName = value;
    } else if (name === 'suffix') {
      if (obj) obj.suffix = value;
    } else if (name === 'email') {
      if (obj) obj.email = value;
    } else if (name === 'phoneNumber') {
      if (obj) obj.cellNumber = value;
    } else if (name === 'dateOfBirth') {
      if (obj) obj.dateOfBirth = currentDate(value).format();
    } else if (name === 'drivingLicence') {
      if (obj) obj.drivingLicence = value;
    } else if (name === 'sin') {
      if (obj) obj.sin = value;
    } else if (name === 'occupation') {
      if (obj) {
        (obj.occupationId = value), (obj.occupation = value);
      }
    } else if (name === 'languageId') {
      if (obj) obj.languageId = value;
    } else if (name === 'licenseEarnedDate') {
      if (obj)
        obj.licenseEarnedDate =
          user?.roleId !== UserRole?.member
            ? currentDate(value).format()
            : null;
    } else if (name === 'provisonalLicenseNumber') {
      if (obj) obj.provisonalLicenseNumber = value;
    } else if (name === 'insurranceNumber') {
      if (obj) obj.isPrivate = value;
      if (value === false) {
        obj.isPrivate = 'false';
      }
    } else if (name === 'description') {
      if (obj) obj.description = value;
    } else if (name === 'UserLanguages') {
      if (obj) obj.selectedLanguages = value;
    } else if (name === 'Interest') {
      if (obj) obj.userInterests = value;
    }

    setuploadedlist([obj]);
  };

  const changeSelectedFilters = (title, value) => {
    const newArray = selectedLanguage?.map((item, index) => {
      if (item?.name === value?.name) {
        return;
      }
      return item;
    });
    saveLanguageInAsync(value);
    setUserLanguages([...userLanguages, value.id]);
    setselectedLanguage([...newArray, value]);
    check([...userLanguages, value.id], 'UserLanguages');
  };

  const onSave = () => {
    if (checkIfEmpty(firstName, 'Please enter your first name')) {
      scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
      return;
    }
    if (checkIfEmpty(lastName, 'Please enter your last name')) {
      scrollRef.current.scrollTo({y: responsiveHeight(5), animated: true});
      return;
    }

    if (checkIfEmpty(email, 'Please enter your email')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }
    if (checkIfEmpty(phoneNumber, 'Please enter your cell number')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    } else if (phoneNumber?.length < 17) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});

      catchError('Please enter valid cell number');

      return;
    }
    if (checkIfEmpty(dateOB, 'Please enter your date of birth')) {
      scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
      return;
    }
    if (drivingLicence) {
      if (drivingLicence?.length < 17) {
        scrollRef.current.scrollTo({y: responsiveHeight(30), animated: true});
        catchError('Please enter valid driving license number');
        return;
      }
    }

    if (sin) {
      if (sin?.length < 11) {
        scrollRef.current.scrollTo({y: responsiveHeight(30), animated: true});
        catchError('Please enter valid sin');

        return;
      }
    }

    if (user?.roleId === UserRole?.venddor) {
      if (userLanguages?.length === 0) {
        catchError('Please must select one language');
        scrollRef.current.scrollTo({y: responsiveHeight(40), animated: true});
        return;
      }
      if (checkIfEmpty(drivingLicence, 'Please enter your driving license')) {
        scrollRef.current.scrollTo({y: responsiveHeight(40), animated: true});
        return;
      } else if (drivingLicence?.length < 17) {
        scrollRef.current.scrollTo({y: responsiveHeight(40), animated: true});
        catchError('Please enter valid driving license number');
        return;
      }
      // if (checkIfEmpty(sin, 'Please enter your sin')) {
      //   scrollRef.current.scrollTo({y: responsiveHeight(30), animated: true});
      //   return;
      // } else if (sin.length < 11) {
      //   scrollRef.current.scrollTo({y: responsiveHeight(30), animated: true});
      //   return;
      // }
      if (
        checkIfEmpty(
          provisonalLicenseNumber,
          'Please enter your provisonal License Number'
        )
      ) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        return;
      } else if (provisonalLicenseNumber?.length < 7) {
        scrollRef.current.scrollTo({y: responsiveHeight(50), animated: true});
        catchError('Please enter valid provisonal license number');
        return;
      }
    }

    // if (drivingLicence) {
    //   if (drivingLicence && drivingLicence.length < 17) {
    //     scrollRef.current.scrollTo({y: responsiveHeight(20), animated: true});
    //     catchError('Please enter valid driving license number');
    //     return;
    //   }
    // }
    // if (To === 'Complete Profile') {
    //   // if (checkIfEmpty(drivingLicence, 'Please enter your driving license')) {
    //   //   scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
    //   //   return;
    //   // } else if (drivingLicence.length < 17) {
    //   //   scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
    //   //   catchError('Please enter valid driving license number');
    //   //   return;
    //   // }
    //   if (checkIfEmpty(dateOB, 'Please enter your date of birth')) {
    //     scrollRef.current.scrollTo({y: responsiveHeight(10), animated: true});
    //     return;
    //   }
    // }
    let data = {...user, ...uploadedlist[0]};
    let payload = {
      userLanguages: [...languageSaveInAsync],
    };
    let finalData = {...data, ...payload};
    delete data?.isProfileCompleted;
    delete finalData?.phoneNumber;
    saveInAsyncStorage(ASYNC_VAR.USER, finalData);
    dispatch(UserActions.setUser(finalData));
    dispatch(UserActions.adduserdetailRequest(finalData));
    setchangesMade(false);
    scrollRef.current.scrollTo({y: responsiveHeight(0), animated: true});
  };

  const languageOptionSelection = (option) => {
    if (languageId === option.name) {
      setcurrentOpenPicker('');
    } else {
      let data = option.name;
      setlanguageId(option.name);
      setcurrentOpenPicker('');
    }
    if (option.name === 'ENGLISH') {
      let obj = {...uploadedlist[0]};
      obj.languageId = 1;
      obj.selectedLanguages = [1];
      setuploadedlist([obj]);
      setchangesMade(true);
    } else if (option.name === 'FRENCH') {
      let obj = {...uploadedlist[0]};
      obj.languageId = 2;
      obj.selectedLanguages = [2];
      setuploadedlist([obj]);
      setchangesMade(true);
    }
  };

  const onPressUndoChanges = () => {
    setunDoChanges(!unDoChanges);
    setchangesMade(false);
  };
  const onRefresh = () => {
    setunDoChanges(!unDoChanges);
    setchangesMade(false);
    dispatch(UserActions.userdetailRequest());
  };
  const onSelectDOB = async (date) => {
    setDOB(date);

    setdateOfBirth(dateFormat(date));
    check(date, 'dateOfBirth');
  };
  const onSelectLicenseDate = async (date) => {
    setlicenseDate(date);

    const format = 'MMM DD, YYYY';
    setlicenseEarnedDate(currentDate(date.toString()).format(format));
    check(date, 'licenseEarnedDate');
    // }
  };

  const onChangevenddorAbout = (text) => {
    setVenddorAbout(text);
  };

  const pickerCloser = () => !IOS && setcurrentOpenPicker('');
  const isRequired = (value) => {
    return value ? false : true;
  };
  const checkPhoneNumber = (value) => {
    if (value) {
      if (value?.length < 17) {
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  };
  const checkDriverLicenceNumber = (value, To = '') => {
    if (value) {
      if (value?.replace(/[^a-zA-Z0-9]/g, '').length < 15) {
        return true;
      } else {
        return false;
      }
    } else {
      return user?.roleId === UserRole?.venddor ? true : false;
    }
    // if (To === 'Complete Profile') {
    //   if (value) {
    //     if (value.replace(/[^a-zA-Z0-9]/g, '').length < 15) {
    //       return true;
    //     } else {
    //       return false;
    //     }
    //   } else {
    //     return true;
    //   }
    // } else {
    //   if (value) {
    //     if (value.replace(/[^a-zA-Z0-9]/g, '') < 15) {
    //       return true;
    //     } else {
    //       return false;
    //     }
    //   } else {
    //     return false;
    //   }
    // }
  };
  const checkSin = (value) => {
    if (value) {
      if (value?.length < 11) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
    // else {
    //   return user?.roleId === UserRole?.venddor ? true : false;
    // }
    // if (value) {
    //   if (value.length < 11) {
    //     return true;
    //   } else {
    //     return false;
    //   }
    // } else {
    //   return false;
    // }
  };
  const checkIN = (value) => {
    if (value) {
      if (value?.length < 7) {
        return true;
      } else {
        return false;
      }
    } else {
      return user?.roleId === UserRole?.venddor ? true : false;
    }
  };
  const insuranceNumber = () => {
    setinsurranceNumber(!insurranceNumber),
      check(!insurranceNumber, 'insurranceNumber');
  };

  const onFirstNameChange = (text) => {
    setfirstName(allowOnlyAlphabet(text)),
      check(allowOnlyAlphabet(text), 'firstName');
  };

  const onMiddleNameChange = (text) => {
    setmiddleName(allowOnlyAlphabet(text)),
      check(allowOnlyAlphabet(text), 'middleName');
  };

  const onLastNameChange = (text) => {
    setlastName(allowOnlyAlphabet(text)),
      check(allowOnlyAlphabet(text), 'lastName');
  };

  const onSuffixChange = (text) => {
    if (!/[^a-zA-Z]/.test(text)) {
      setsuffix(text), check(text, 'suffix');
    }
  };

  const textInputStyle = (field, callBack?: any) => {
    let mergeStyle = {};
    if (callBack) {
      if (callBack(field)) {
        mergeStyle = styles.validationInput;
      }
    } else if (isRequired(field)) {
      mergeStyle = styles.validationInput;
    }
    let style = [styles.textInputView, mergeStyle];
    return style;
  };

  const onChangePhoneNumber = (text) => {
    setphoneNumber(text), check(text, 'phoneNumber');
  };

  const onChangeOccupation = (text) => {
    setoccupation(text), check(text, 'occupation');
  };

  const onChangeDriverLicense = (text) => {
    setdrivingLicence(text), check(text, 'drivingLicence');
  };

  const onChangeSin = (text) => {
    setsin(text), check(text, 'sin');
  };

  const onChangeFirstCar = (text) => onChangeVehiclePrice(1, text);

  const onChangeCurrentCar = (text) => onChangeVehiclePrice(2, text);

  const onChangeDreamCar = (text) => onChangeVehiclePrice(3, text);

  const onChangeAboutMeDescription = (text) => {
    onChangevenddorAbout(text), check(text, 'description');
  };

  const onChangeProvincalLicenseNumber = (text) => {
    setprovisonalLicenseNumber(text), check(text, 'provisonalLicenseNumber');
  };

  const onLanguageSelect = (option) => {
    languageOptionSelection(option);
  };

  const onRemoveMultipleLanguage = (item) => {
    onRemove(PICKER_TITLES.Language, item);
  };

  const onSelectMultipleLanguage = (value) => {
    changeSelectedFilters(PICKER_TITLES.Language, value);
  };

  const onFirstNamSubmit = () => {
    middleNameFocus?.current?.focus();
  };

  const onMiddleNamSubmit = () => {
    lastNameFocus?.current?.focus();
  };

  const onLastNamSubmit = () => {
    suffixFocus?.current?.focus();
  };

  const onSuffiSubmit = () => {
    phoneNumbeFocus?.current?.focus();
  };

  return (
    <View style={styles.container}>
      <AvoideKeyBoard>
        <ScrollView
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              progressBackgroundColor={Colors.tabBarColor}
              refreshing={userDetailRequest?.loading}
              onRefresh={onRefresh}
            />
          }
          contentContainerStyle={styles.scrollViewContentContainer}
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          style={styles.SubContainer}>
          <View style={styles.personaldetailscontainer}>
            <TextInput
              title={Text_Input_Titles.firstName}
              titleStyle={styles.textInputTitle}
              placeholder={PlaceHolders?.firstName}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(firstName)}
              maxLength={20}
              onChangeText={onFirstNameChange}
              value={firstName}
              selectTextOnFocus
              onTouchStart={pickerCloser}
              onSubmitEditing={onFirstNamSubmit}
            />

            <TextInput
              title={Text_Input_Titles.middleName + Text_Input_Titles.optional}
              titleStyle={styles.textInputTitle}
              ref={middleNameFocus}
              placeholder={PlaceHolders.middleName}
              placeholderTextColor={Colors.dimWhite}
              maxLength={20}
              style={styles.textInputView}
              onChangeText={onMiddleNameChange}
              onTouchStart={pickerCloser}
              value={middleName}
              selectTextOnFocus
              onSubmitEditing={onMiddleNamSubmit}
            />

            <TextInput
              title={Text_Input_Titles.lastName}
              titleStyle={styles.textInputTitle}
              ref={lastNameFocus}
              placeholder={PlaceHolders?.lastName}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(lastName)}
              maxLength={20}
              onChangeText={onLastNameChange}
              onTouchStart={pickerCloser}
              value={lastName}
              selectTextOnFocus
              onSubmitEditing={onLastNamSubmit}
            />
            <TextInput
              title={Text_Input_Titles.suffix + Text_Input_Titles.optional}
              titleStyle={styles.textInputTitle}
              ref={suffixFocus}
              placeholder={PlaceHolders.suffix}
              placeholderTextColor={Colors.dimWhite}
              style={styles.textInputView}
              maxLength={5}
              onChangeText={onSuffixChange}
              onTouchStart={pickerCloser}
              value={suffix}
              selectTextOnFocus
              onSubmitEditing={onSuffiSubmit}
            />
            <TextInput
              title={Text_Input_Titles.email}
              titleStyle={styles.textInputTitle}
              editable={false}
              ref={emailFocus}
              placeholder={PlaceHolders?.email}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(email)}
              maxLength={30}
              onTouchStart={pickerCloser}
              value={email}
              selectTextOnFocus
            />
            <TextInput
              title={Text_Input_Titles.phoneNumber}
              titleStyle={styles.textInputTitle}
              placeholder={PlaceHolders?.cellNumber}
              keyboardType={'number-pad'}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(phoneNumber, checkPhoneNumber)}
              onChangeText={onChangePhoneNumber}
              onTouchStart={pickerCloser}
              value={phoneNumber}
              selectTextOnFocus
              mask={Mask.cellNumber}
            />

            <DatePicker
              itemStyle={[textInputStyle(dateOB), styles.datePicker]}
              title={Text_Input_Titles.dateOfBirth}
              titleStyle={styles.textInputTitle}
              selectedDate={dateOB}
              onPressSave={onSelectDOB}
              maximumDate={new Date()}
            />

            <TextInput
              title={Text_Input_Titles.occupation + Text_Input_Titles.optional}
              titleStyle={styles.textInputTitle}
              ref={occupationIdFocus}
              placeholder={PlaceHolders.occupation}
              placeholderTextColor={Colors.dimWhite}
              style={styles.textInputView}
              onChangeText={onChangeOccupation}
              maxLength={50}
              onTouchStart={pickerCloser}
              value={occupation}
              selectTextOnFocus
            />

            <TextInput
              title={Text_Input_Titles.SIN}
              titleStyle={styles.textInputTitle}
              ref={sinFocus}
              keyboardType={'number-pad'}
              placeholder={PlaceHolders.sin}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(sin, checkSin)}
              onChangeText={onChangeSin}
              onTouchStart={pickerCloser}
              value={sin}
              selectTextOnFocus
              mask={Mask.sin}
            />
          </View>
          {user.roleId === UserRole?.member ? (
            <CheckBox
              onRightSmall
              boxdesign={'new'}
              checked={insurranceNumber}
              textTransform={'none'}
              onPress={insuranceNumber}
              style={styles.checkBoxContainer}
              labelStyle={styles.checkBoxLabel}
              title={
                'I allow my connected Venddor and Venddealers to see my Social Insurance Number and Driver License Number'
              }
            />
          ) : null}

          {user?.roleId !== UserRole?.venddor ? (
            <View
              style={[
                user?.roleId === UserRole?.venddor
                  ? textInputStyle(languageId)
                  : null,
              ]}>
              <PickerCustom
                value={languageId}
                title={PICKER_TITLES.Language}
                headingStyle={styles.textInputTitle}
                buttonTextStyle={styles.pickerTitle}
                options={languagelist}
                onOptionSelect={onLanguageSelect}
              />
            </View>
          ) : null}

          {user?.roleId === UserRole?.venddor ? (
            <View style={styles?.sectionContainer}>
              <Text style={styles.heading}>Spoken Languages</Text>

              {selectedLanguage ? (
                <FlatList
                  style={styles.flatList}
                  showsVerticalScrollIndicator={false}
                  data={selectedLanguage || []}
                  numColumns={4}
                  columnWrapperStyle={styles.columnWrapperStyle}
                  keyExtractor={keyExtractor}
                  renderItem={rendersItemLanguage}
                />
              ) : null}

              <AddVehiclePicker
                delay={200 * 3}
                style={styles?.filterStyle}
                type={'FilterPicker'}
                component={
                  <CheckBoxList
                    style={styles?.checkBoxListStyle}
                    list={languages}
                    allowMultiple
                    onRemove={onRemoveMultipleLanguage}
                    setlist={setlanguages}
                    onSelect={onSelectMultipleLanguage}
                  />
                }
              />
            </View>
          ) : null}

          {user && user?.roleId && user?.roleId !== UserRole?.member ? (
            <View style={styles.sectionContainer}>
              <Text style={styles.heading}>Licensing</Text>
              <Text
                style={[styles.schoolCompletionDate, styles.textInputTitle]}>
                {'Business School Completion Date\n'}
                <Text style={styles.schoolCompletionDate}>21/05/21</Text>
              </Text>
              <TextInput
                keyboardType={'number-pad'}
                title={Text_Input_Titles.provincialLicenseNumber}
                titleStyle={styles.textInputTitle}
                placeholder={PlaceHolders.provincialLicenseNumber}
                placeholderTex
                tColor={Colors.dimWhite}
                style={[
                  user?.roleId === UserRole?.venddor
                    ? textInputStyle(provisonalLicenseNumber, checkIN)
                    : styles.textInputView,
                ]}
                onChangeText={onChangeProvincalLicenseNumber}
                onTouchStart={pickerCloser}
                value={provisonalLicenseNumber}
                selectTextOnFocus
                mask={Mask.provisnalLicenceNumber}
              />
              <DatePicker
                selectedDate={licenseDate}
                onPressSave={onSelectLicenseDate}
                maximumDate={new Date()}
                pickerCloser={pickerCloser}>
                {licenseEarnedDate === null ? (
                  <Text style={styles.addEarnedDate}>+ Add Earned Date</Text>
                ) : (
                  <Text style={styles.earnedDate}>
                    License Earned {licenseEarnedDate}
                  </Text>
                )}
              </DatePicker>
            </View>
          ) : null}

          {user?.roleId === UserRole?.venddor ? (
            <View style={styles.sectionContainer}>
              <Text style={styles.heading}>Vehicle Profile</Text>
              <TextInput
                maxLength={30}
                title={Text_Input_Titles.firstCar}
                titleStyle={styles.textInputTitle}
                placeholder={PlaceHolders.firstCar}
                onChangeText={onChangeFirstCar}
                value={firstCar + ''}
                placeholderTextColor={Colors.greyText}
                style={styles.textInputView}
              />
              <TextInput
                title={Text_Input_Titles.currentCar}
                titleStyle={styles.textInputTitle}
                maxLength={30}
                placeholder={PlaceHolders.currentCar}
                onChangeText={onChangeCurrentCar}
                value={currentCar + ''}
                placeholderTextColor={Colors.greyText}
                style={styles.textInputView}
              />
              <TextInput
                title={Text_Input_Titles.dreamCar}
                titleStyle={styles.textInputTitle}
                maxLength={30}
                placeholder={PlaceHolders.dreamCar}
                onChangeText={onChangeDreamCar}
                value={dreamCar + ''}
                placeholderTextColor={Colors.greyText}
                style={styles.textInputView}
              />
            </View>
          ) : null}

          <View style={styles.sectionContainer}>
            <Text style={styles.heading}>Driver’s License</Text>
            <TextInput
              title={Text_Input_Titles.driverLicense}
              titleStyle={styles.textInputTitle}
              ref={licenseNoFocus}
              placeholder={PlaceHolders.driverLicense}
              {...(drivingLicence?.length > 0
                ? {keyboardType: 'number-pad'}
                : null)}
              placeholderTextColor={Colors.dimWhite}
              style={textInputStyle(drivingLicence, checkDriverLicenceNumber)}
              onChangeText={onChangeDriverLicense}
              onTouchStart={pickerCloser}
              value={drivingLicence}
              selectTextOnFocus
              mask={Mask.driverLicenceNumber}
            />

            <UploadLicence
              disabled
              hideHeading
              hideOptionalText
              type={'Settings'}
            />
          </View>

          {user?.roleId === UserRole?.venddor ? (
            <View style={styles.sectionContainer}>
              <Text style={styles.heading}>About Me</Text>
              <MultiLineTextInput
                value={venddorAbout}
                keyboardType={'default'}
                textInputStyle={styles.multiLineTextInput}
                style={styles.vehicleStory}
                maxLength={
                  300
                  //don't chagne it it will give exception if > 300
                }
                showLength={true}
                onChangeText={onChangeAboutMeDescription}
                placeholderTextColor={Colors.placeHolder}
              />
            </View>
          ) : null}
          <GradientButton
            disabled={!changesMade}
            onPress={onSave}
            title={'Save Changes'}
            style={[
              styles.saveButton,
              !changesMade ? styles.disabledButton : null,
            ]}
            titleStyle={styles.saveButtonTitle}
          />

          <Button
            disabled={!changesMade}
            onPress={onPressUndoChanges}
            title={'Undo Changes'}
            style={
              !changesMade ? styles.disabledCancelButton : styles.cancelButton
            }
            titleStyle={styles.saveButtonTitle}
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

// const MemodFuncComponent = React.memo(PersonalDetail);
export default PersonalDetail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  SubContainer: {
    flex: 1,
    paddingHorizontal: responsiveFontSize(2.5),
  },
  scrollViewContentContainer: {
    paddingTop: responsiveHeight(5),
    ...LISTPADDINGBOTTOM,
  },
  checkBoxContainer: {marginVertical: responsiveHeight(2)},
  checkBoxLabel: {width: responsiveWidth(80)},

  columnWrapperStyle: {flexWrap: 'wrap', flex: 1},
  filterStyle: {
    height: responsiveHeight(5.2),
    backgroundColor: '#59585D',
    width: '100%',
    marginTop: '5%',
    ...BORDERRADIUSNew,
  },
  cardStyle: {borderWidth: responsiveHeight(0.2)},
  saveButton: {
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveFontSize(3),
    width: '90%',
  },

  multiLineTextInput: {
    borderWidth: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    ...BORDERRADIUSNew,
  },
  vehicleStory: {
    alignItems: 'flex-start',
    paddingTop: responsiveHeight(1),
  },
  vehicleProfile: {
    color: Colors?.white,
    fontSize: FONT_SIZE?.x1Large,
    fontFamily: Fonts?.bold,
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
    bottom: responsiveHeight(1),
  },
  flatList: {
    alignSelf: 'center',
    maxHeight: responsiveHeight(15),
    marginTop: responsiveHeight(2),
  },
  titleStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  disabledButton: {
    backgroundColor: Colors.greyText,
    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveFontSize(3),
  },
  saveButtonTitle: {
    color: Colors.primaryButtonText,
    fontFamily: Fonts.bold,
  },
  sectionContainer: {
    marginTop: '15%',
    marginBottom: '5%',
  },

  cancelButton: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
  },
  disabledCancelButton: {
    backgroundColor: Colors.primary,
    ...BORDERRADIUS,
    opacity: 0.5,
  },
  textInputView: {
    //adding direct color because client is changing design we cant use it from theme at the moment
    backgroundColor: 'rgba(255, 255, 255, 0.19)',
    overflow: 'hidden',
    height: responsiveHeight(5),
    width: '100%',
    marginBottom: responsiveFontSize(1),
    ...BORDERRADIUSNew,
  },

  datePicker: {
    flex: 1,
  },
  personaldetailscontainer: {
    marginTop: responsiveFontSize(0),
  },
  personaldetailssubcontainer: {
    marginTop: responsiveFontSize(3.4),
  },
  selectedFilterbutton: {
    borderColor: Colors.white,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    margin: responsiveWidth(1),
    height: responsiveHeight(4),
    paddingHorizontal: responsiveWidth(3),
    ...BORDERRADIUSNew,
  },
  selectedFilterbuttonText: {
    marginVertical: responsiveHeight(0.5),
    fontFamily: Fonts.regular,
  },
  filterButtonCloseIconStyle: {
    marginLeft: '2%',
  },
  pickerTitle: {
    fontSize: responsiveWidth(3.2),
  },
  checkBoxListStyle: {
    maxHeight: responsiveHeight(25),
    width: responsiveWidth(80),
    alignSelf: 'center',
  },
  heading: {
    color: Colors.primaryButtonText,
    fontSize: FONT_SIZE.x5Large,
    fontFamily: Fonts.bold,
    textTransform: 'capitalize',
    marginTop: responsiveFontSize(4),
    marginBottom: responsiveFontSize(2),
    textAlign: 'center',
    alignSelf: 'flex-start',
  },
  validationInput: {
    borderColor: Colors.error,
    borderWidth: responsiveHeight(0.2),
  },

  schoolCompletionDate: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.light,
    paddingVertical: responsiveHeight(2),
  },

  addEarnedDate: {
    color: Colors.primaryButton,
    paddingTop: responsiveFontSize(1),
    fontWeight: 'bold',
    fontSize: FONT_SIZE.small,
  },

  earnedDate: {
    color: Colors.primaryButton,
    paddingTop: responsiveFontSize(1),
    fontWeight: 'bold',
    fontSize: FONT_SIZE.medium,
  },

  textInputTitle: {
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
    marginLeft: '4%',
  },
});
