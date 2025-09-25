import {useFocusEffect, useIsFocused} from '@react-navigation/native';
import moment from 'moment';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {EventRegister} from 'react-native-event-listeners';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

import LinearGradient from 'react-native-linear-gradient';
import {useDispatch, useSelector} from 'react-redux';
import {
  ConfirmationModal,
  ConnectedMember,
  EditReview,
  Header,
  ItemContainer,
  Loader,
  MemberAccountAndAuth,
  Modal,
  ProfileCard,
  ReviewsLoader,
  UploadLicence,
  VenddorActionSheet,
  VenddorBestMatch,
  VenddorContactButton,
  VenddorProfileDetail,
} from '../../../Components';
import {
  currentDate,
  dateFormat,
  FONT_SIZE,
  ICON_SIZE,
  Toast_Types,
  UserRole,
} from '../../../Constants';
import {
  MuverActions,
  QuizAction,
  UserActions,
} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {AddCircle} from '../../../Images/SVGIcons/SvgIcons';
import {IState, Venddor_Action_ModalTypes} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {getMemberProfileFromVenddorProfile} from '../../../Sagas/UserSaga';
import {Colors, Fonts} from '../../../Themes';
import {
  catchError,
  getTimeDifference,
  isEmptyObject,
  LANGUAGES,
  onCall,
  quizTypes,
  ROLES,
  UserReviewType,
} from '../../../Utilities';
import FUllScreenImageView from '../../Chat/chatComponents/FullScreenImageView';
import MuverDetail from '../../MuverDetails/MuverDetails';
import ConnectedMuver from './Connectedmuver';
import FindMuverModal from './FindMuverModal';
import PrivateProfileDescription from './PrivateProfileDescription';
import SearchMuver from './SearchMuver';
import RBSheet from 'react-native-raw-bottom-sheet';
import {getMetaData} from '../../../Components/VenddorActionSheet/VenddorSheetHelper';
import {getImage} from '../../../Libraries';
const Info = ({
  navigation,
  From,
  from,
  previousData,
  isFromPipeLine,
  onSaveChangeForReview,
  isFromVenddorViewProfile,
}) => {
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );
  const VenddorActionSheetRef = useRef<RBSheet>(null);
  const [modalType, setmodalType] =
    useState<Venddor_Action_ModalTypes>('Match');
  const [modalData, setmodalData] = useState(null);
  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );

  const addReviewToMuver = useSelector((state: IState) => state.MuverReview);

  const user = useSelector((state: IState) => state.user.user);

  const userDetailRequest = useSelector(
    (state: IState) => state.user.userdetail
  );
  const internet = useSelector((state: IState) => state.user.internet);
  const confirmUserPassword = useSelector(
    (state: IState) => state.user.confirmUserPassword
  );

  const getQuizTypeStatus = useSelector(
    (state: IState) => state.Quiz.getQuizTypeStatus
  );
  const [selectedMuverModalVisible, setselectedMuverModalVisible] =
    useState(false);
  const addEditReviews = useSelector(
    (state: IState) => state.MuverReview.addEditReviews
  );
  const setQuizForSell = useSelector(
    (state: IState) => state?.Quiz?.setQuizForSell
  );
  const getPrivateProfileInfo = useSelector(
    (state: IState) => state?.user?.getPrivateProfileInfo
  );
  const getAssociatedMember = useSelector(
    (state: IState) => state?.user?.getAssociatedMember
  );

  const [modalVisible, setmodalVisible] = useState(false);
  const [findMuverVisible, setfindMuverVisible] = useState(false);
  const [searchMuverVisible, setsearchMuverVisible] = useState(false);
  const [muverDetailsVisible, setmuverDetailsVisible] = useState(false);
  const [bestMatchVenddor, setBestMatchVenddor] = useState(false);
  const [editReview, setEditReview] = useState(false);
  const [connectMuverAlready, setConnectMuverAlready] = useState(false);
  const [connectVenddor, setConnectVenddor] = useState({});
  const waitForPictureToUpload = useRef(false);
  const [password, setpassword] = useState(null);
  const isDataChanged = useRef(false);
  const [muverDetails, setmuverDetails] = useState({});
  const [muverDetailsTemp, setmuverDetailsTemp] = useState({});
  const [isConnected, setisConnected] = useState(false);
  const [hideDl, sethideDl] = useState(true);
  const [hideSin, sethideSin] = useState(true);
  const [directSearchModal, setDirectSearchModal] = useState(false);
  const [viewFullImage, setviewFullImage] = useState(false);
  const [source, setSource] = useState('');
  const [isVenddor, setIsVenddor] = useState(false);
  const [isShowSin, setIsShowSin] = useState(false);
  const [profileData, setProfileData] = useState({});
  const [passwordConfirmationModal, setpasswordConfirmationModal] =
    useState(false);
  const [passwordConfirmationModalForSin, setpasswordConfirmationModalForSin] =
    useState(false);

  const [isReviewGivenToMember, setIsReviewGivenToMember] = useState(false);
  const [quizResult, setQuizResult] = useState({});
  const [data, setdata] = useState({
    joined: '',
    rating: null,
    reviews: null,
    userId: null,
    firstName: '',
    lastName: '',
    email: '',
    roleId: 5,
    imageUrl: '',
    isQuizAttempted: false,
    phoneNumber: null,
    primaryPhone: null,
    dateOfBirth: null,
    drivingLicence: null,
    gender: null,
    languageId: null,
    occupation: null,
    sin: null,
    licenseExpireyDate: null,
    isActivated: '',
    memberSince: '',
    lastActive: '',
    connectedMuver: [],
    accountNo: '',
    isPrivate: false,
  });
  const [address, setaddress] = useState({
    street: '',
    city: '',
    province: '',
  });
  const [reviewData, setreviewData] = useState({
    userFromId: user?.userId,
    rating: 0,
    Comments: '',
    reviewType: 2,
    reviewId: 0,
    UserToId: 0,
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });

  let payload = {
    pageNumber: 1,
    pageSize: 8,
    fromUserId: user?.userId,
    toUserId: null,
    userReviewType: UserReviewType?.ReviewsByMe,
  };

  let scrollToTopListener = useRef(null);
  const ref = useRef(null);

  const [VenddorbuttonList, setVenddorbuttonList] = useState([]);
  ///UseEffects>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

  useEffect(() => {
    if (previousData && From === ROUTE?.ASSOCIATEDMEMBERDETAIL) {
      if (isFromPipeLine || isFromVenddorViewProfile) {
        dispatch(UserActions.getAssociatedMemberRequest(previousData?.userId));
      }

      dispatch(QuizAction.getQuizTypeStatusRequest(previousData?.userId));
    }
  }, [previousData]);

  useEffect(() => {
    if (
      getAssociatedMember?.data &&
      From === ROUTE?.ASSOCIATEDMEMBERDETAIL &&
      previousData
    ) {
      setisConnected(true);
      setConnectVenddor(getAssociatedMember?.data);
    }
  }, [getAssociatedMember?.data]);

  useEffect(() => {
    if (
      getQuizTypeStatus?.data &&
      previousData &&
      From === ROUTE?.ASSOCIATEDMEMBERDETAIL
    ) {
      setQuizResult(getQuizTypeStatus?.data);
    }
  }, [getQuizTypeStatus?.data, previousData]);

  useEffect(() => {
    let list = [];
    if (From === ROUTE?.ASSOCIATEDMEMBERDETAIL) {
      list = [
        {
          id: 0,
          title: 'Call',
          onPress: () =>
            onCall(previousData?.cellNumber || profileData?.cellNumber),
          disable: !profileData?.cellNumber,
        },
        {
          id: 1,
          title: 'Message',
          onPress: onTextMuver,
          disable: false,
        },
        {
          id: 2,
          title: 'Quiz Results',
          onPress: TestQuizResult,
          disable: false,
        },
        {
          id: 3,
          title: 'LEAVE A REVIEW',
          onPress: giveAReview,
          disable: connectMuverAlready,
          // disable: true,
        },
      ];
    } else {
      list = [
        {
          id: 0,
          title: 'Call',
          onPress: () =>
            onCall(muverDetails?.cellNumber || muverDetails?.phoneNumber),
          disable: !muverDetails?.cellNumber,
        },
        {
          id: 1,
          title: 'Message',
          onPress: onTextMuver,
          disable: false,
        },
        {
          id: 2,
          title: 'UnMatch',
          onPress: () => onUnMatchedPressed(muverDetails),
          disable: false,
        },
        {
          id: 3,
          title: 'LEAVE A REVIEW',
          onPress: giveAReview,
          disable: connectMuverAlready,
        },
      ];
    }

    setVenddorbuttonList(list);
  }, [
    getPrivateProfileInfo?.data,
    user,
    addEditReviews,
    connectMuverAlready,
    quizResult,
    getQuizTypeStatus?.data,
    profileData,
    muverDetails,
  ]);

  useEffect(() => {
    if (From === ROUTE?.ASSOCIATEDMEMBERDETAIL) {
      setTimeout(() => {
        getMemberProfileFromVenddor();
      }, 100);
      return;
    } else {
      dispatch(UserActions.getPrivateProfileInfoRequest(user?.userId));
      dispatch(UserActions.userdetailRequest());
      dispatch(QuizAction.getQuizTypeStatusRequest(user?.userId));
    }
  }, [setQuizForSell, isReviewGivenToMember]);
  useEffect(() => {
    if (!internet) {
      return;
    }
    if (From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData) {
      setConnectMuverAlready(
        profileData?.isReviewGiven ||
          previousData?.isReviewGiven ||
          previousData?.isReviewGivenByCurrentUser
      );
      return;
    } else {
      if (
        user?.connectedMuver?.myReviewCount >= 1 &&
        user?.roleId !== UserRole?.venddor
      ) {
        setConnectMuverAlready(true);
      } else {
        setConnectMuverAlready(false);
      }
    }
  }, [
    addReviewToMuver?.data,
    user?.connectedMuver?.myReviewCount,
    previousData,
    profileData,
  ]);

  useEffect(() => {
    if (user && From !== ROUTE?.ASSOCIATEDMEMEBER && !previousData) {
      let u = data;
      user?.firstName
        ? (u.name = user?.firstName + ' ' + user?.lastName)
        : null;

      user?.userLoginHistory && user?.userLoginHistory[0]?.lastLoggedInDate
        ? (u.lastActive = getTimeDifference(
            user?.userLoginHistory[0]?.lastLoggedInDate
          ))
        : null;

      user?.memberSince
        ? (u.joined = '' + currentDate(user?.memberSince).year())
        : (u.joined = '');

      user?.memberSince
        ? (u.memberSince = '' + dateFormat(user?.memberSince))
        : (u.memberSince = '');

      user?.dateOfBirth
        ? (u.dateOfBirth = dateFormat(user?.dateOfBirth))
        : (u.dateOfBirth = '');

      u.isActivated = user?.isActivated ? 'Active' : 'Not Active';
      user?.roleId ? (u.role = ROLES[user?.roleId - 1]) : null;
      user?.languageId ? (u.language = LANGUAGES[user?.languageId - 1]) : null;

      user?.drivingLicence ? (u.drivingLicence = user?.drivingLicence) : null;
      user?.imageUrl ? (u.imageUrl = user?.imageUrl) : (u.imageUrl = '');
      u.rating = user?.rating || 0;
      u.primaryPhone = user?.cellNumber || '';

      u.accountNo = `ID ${user?.accountId}` || '';

      u.phoneNumber = user?.cellNumber || '';
      u.sin = user?.sin || '';
      u.occupation = user?.occupation || '';
      u.memberSince = dateFormat(user?.createdDate) || '';
      u.isPrivate = user?.isPrivate || false;
      u.firstName = user?.firstName || '';
      u.middleName = user?.middleName || '';
      u.lastName = user?.lastName || '';
      u.email = user?.email || '';

      if (user?.userAddresses?.length) {
        let myAdd = user?.userAddresses[0];

        let d = address;

        d.street = myAdd?.street;
        d.city = myAdd?.city;
        d.province = myAdd?.province;

        setaddress({...d});
      }

      if (user?.gender) {
        let gen = user?.gender === 1 ? 'Male' : 'Female';
        u.gender = gen;
      }

      if (user?.userAddresses) {
        let myAdd = user?.userAddresses[0];

        let add = address;

        if (user?.userAddresses) {
          myAdd.street ? add.street : '';
          myAdd.city ? add.city : '';
          myAdd.province ? add.province : '';
        }

        setaddress({...add});
      }

      if (user?.connectedMuver) {
        setisConnected(true);
        setmuverDetails(user?.connectedMuver);
      } else {
        setisConnected(false);
        setmuverDetails(null);
      }

      setdata({...u});
    }
    setmuverDetails;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, user?.isPrivate]);

  useEffect(() => {
    if (From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData) {
      let isCredentionalShow =
        previousData?.isPrivate === 'false'
          ? false
          : !previousData?.isPrivate
          ? false
          : true;
      setIsShowSin(isCredentionalShow);
    } else {
      let bol =
        user?.isPrivate === 'false' ? false : !user?.isPrivate ? false : true;
      setIsShowSin(bol);
    }
  }, [user?.isPrivate, previousData]);

  useEffect(() => {
    if (confirmUserPassword?.value?.value) {
      if (confirmUserPassword?.type === 2) {
        sethideDl(false);
      } else if (confirmUserPassword?.type === 1) {
        sethideSin(false);
      } else {
        sethideDl(true);
        sethideSin(true);
      }
    } else {
    }
  }, [confirmUserPassword]);

  useFocusEffect(
    useCallback(() => {
      scrollToTopListener.current = EventRegister.addEventListener(
        'scrollToTop',
        () => {
          if (ref.current) {
            // ref.current.scrollToOffset({y: 0, animated: true});
            ref.current.scrollTo({y: responsiveHeight(0), animated: true});
          }
        }
      );

      return () => {
        EventRegister.removeEventListener(scrollToTopListener.current);
      };
    }, [])
  );
  useEffect(() => {
    if (getPrivateProfileInfo?.data && From !== ROUTE?.ASSOCIATEDMEMBERDETAIL) {
      setProfileData(getPrivateProfileInfo?.data);
    }
  }, [getPrivateProfileInfo?.data]);

  ///Functionality >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

  const TestQuizResult = () => {
    if (quizResult?.quizType) {
      if (quizResult?.quizType === quizTypes?.purchase) {
        navigation.navigate(ROUTE.LifeStyleQuiz, {
          screen: ROUTE?.LifeStyleThirdStep,
          params: {
            data: previousData,
            from: 'pipeLine',
            userId: previousData?.userId,
            quizType: quizResult?.quizType,
            whereScreenNavigate: isFromPipeLine
              ? ROUTE?.MUVERPIPELINEGARAGE
              : ROUTE?.ASSOCIATEDMEMBERDETAIL,
          },
        });
      } else {
        navigation.navigate(ROUTE.LifeStyleQuiz, {
          screen: ROUTE?.LookingForSellStep2,
          params: {
            data: previousData,
            from: 'pipeLine',
            userId: previousData?.userId,
            quizType: quizResult?.quizType,
            whereScreenNavigate: isFromPipeLine
              ? ROUTE?.MUVERPIPELINEGARAGE
              : ROUTE?.ASSOCIATEDMEMBERDETAIL,
          },
        });
      }
    } else {
      catchError(
        `${
          previousData?.firstName || previousData?.name
        } has not yet submitted lifestyle quiz`,
        Toast_Types.info
      );
    }
  };

  const onUnMatchedPressed = (detail) => {
    setmodalType('UnMatch');
    setmodalData(getMetaData(connectedMuver, connectedMuver, 'UnMatch'));
    openSheet();

    // dispatch(UserActions.removeConnectedVenderRequest(detail));
  };
  const onChangeData = (data) => {
    isDataChanged.current = true;
    setreviewData({...reviewData, ...data});
  };

  const getMemberProfileFromVenddor = async () => {
    if (previousData?.userId) {
      let data = {
        userId: previousData?.userId,
        associateUserId: user?.userId,
        isFromPipeLine:
          (user?.roleId === UserRole?.venddealler && isFromPipeLine) ||
          (user?.roleId === UserRole?.venddor && isFromPipeLine)
            ? true
            : false,
      };
      const response = await getMemberProfileFromVenddorProfile(data);
      setProfileData(response?.result);
    }
  };

  const onSaveChanges = (change) => {
    if (!change) {
      closeEditReviewModal();
    } else {
      if (reviewData?.Comments && reviewData.rating) {
        let data = {
          UserToId:
            From === ROUTE?.ASSOCIATEDMEMBERDETAIL
              ? previousData?.userId
              : muverDetails?.userId,
        };
        if (isFromPipeLine) {
          onSaveChangeForReview({...reviewData, ...data});
          closeEditReviewModal();
          return;
        }
        setreviewData({...reviewData, ...data});
        let payload2 = {
          data: {...reviewData, ...data},
          muverAppliedFilters: muverAppliedFilters,
          MuverReviewGivenByMember: payload,
          FromProfileInfo: true,
        };
        dispatch(MuverActions.addEditReviewsRequest(payload2));
        setIsReviewGivenToMember(true);
        closeEditReviewModal();
      } else {
        catchError('Please first add reviews', Toast_Types.info);
      }
    }
  };

  const onFindMuver = () => {
    if (user?.connectedMuver && user?.roleId === UserRole?.member) {
      setmuverDetailsVisible(true);
      setmodalVisible(true);
      setmuverDetailsTemp({...muverDetails});
      setIsVenddor(true);
      setEditReview(false);
    } else {
      if (getQuizTypeStatus?.data?.isQuizGiven) {
        setmodalVisible(true), setBestMatchVenddor(true);
      } else {
        setmodalVisible(true), setEditReview(false);
        setfindMuverVisible(true);
        setIsVenddor(false);
      }
    }
  };
  const closeEditReviewModal = () => {
    setmodalVisible(false);
    setEditReview(false);
  };
  const giveAReview = () => {
    setEditReview(true);
    setfindMuverVisible(false);
    setmodalVisible(true);
  };
  const goToBack = () => {
    if (directSearchModal) {
      setsearchMuverVisible(false);
      setfindMuverVisible(false);
      setmodalVisible(false);
      setDirectSearchModal(false);
      return;
    } else {
      if (getQuizTypeStatus?.data?.isQuizGiven) {
        setBestMatchVenddor(false);
        setmodalVisible(false);
      } else {
        setfindMuverVisible(true);
        setsearchMuverVisible(false);
        setBestMatchVenddor(false);
      }
    }
  };

  const closeModal = () => {
    setmodalVisible(false);
    setBestMatchVenddor(false);
    setfindMuverVisible(false);
    setsearchMuverVisible(false);
    setmuverDetailsVisible(false);
    setselectedMuverModalVisible(false);
    setpasswordConfirmationModal(false);
    setpasswordConfirmationModalForSin(false);
    setviewFullImage(false);
    setEditReview(false);
  };

  const onDLEyePressed = () => {
    if (!hideDl) {
      sethideDl(true);
    } else {
      setpasswordConfirmationModal((p) => !p);
      setmodalVisible((p) => !p);
    }
  };
  const onSINEyePressed = () => {
    if (!hideSin) {
      sethideSin(true);
    } else {
      setpasswordConfirmationModalForSin((p) => !p);
      setmodalVisible((p) => !p);
    }
  };
  const confirmPasswordForDL = () => {
    const payload = {email: user?.email, password: password, type: 2};
    if (password) {
      dispatch(UserActions.confirmUserPasswordRequest(payload));
    }
    closeModal();
    setpassword(null);
  };
  const confirmPasswordForSin = () => {
    const payload = {email: user?.email, password: password, type: 1};
    if (password) {
      dispatch(UserActions.confirmUserPasswordRequest(payload));
    }

    closeModal();
    setpassword(null);
  };

  const addButton = (
    firstText: any,
    secondText: any,
    onPress: any,
    searchPressed: any
  ) => {
    return (
      <View style={styles?.addButtonStyle}>
        <TouchableOpacity style={styles.addButtonContainer} onPress={onPress}>
          <AddCircle
            height={ICON_SIZE.x2Large}
            width={ICON_SIZE.x2Large}
            fill={Colors.white}
          />

          <Text style={styles.addButtonBigText}>{firstText}</Text>
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.searchButton} onPress={searchPressed}>
          <Text style={styles.secontxt}>{secondText}</Text>
        </TouchableOpacity> */}
      </View>
    );
  };

  const onTapMuver = (muverDetails: any) => {
    if (muverDetails?.userId === user?.connectedMuver?.userId) {
      // setmuverDetails(muverDetails);
      setmuverDetailsTemp(muverDetails);

      // setisConnected(true);
      setsearchMuverVisible(false);
      setBestMatchVenddor(false);
      setmuverDetailsVisible(false);
      setselectedMuverModalVisible(true);
    } else {
      // setmuverDetails({...muverDetails});
      setmuverDetailsTemp({...muverDetails});
      setmuverDetailsVisible(true);
      setBestMatchVenddor(false);
      setsearchMuverVisible(false);
    }
  };

  const onBackFromMuverDetails = () => {
    if (isVenddor) {
      // navigation?.goBack();
      setmuverDetailsVisible(false);
      setmodalVisible(false);
      setIsVenddor(false);
    } else {
      if (directSearchModal) {
        setmuverDetailsVisible(false);
        setsearchMuverVisible(true);
      } else {
        setmuverDetailsVisible(false);
        setBestMatchVenddor(true);
      }
    }
  };
  const onBackFromConnectedMuver = () => {
    if (user?.connectedMuver) {
      setselectedMuverModalVisible(false);
      setmuverDetailsVisible(false);
      setmodalVisible(false);
    } else {
      if (muverDetails?.userId === user?.connectedMuver?.userId) {
        setselectedMuverModalVisible(false);
        setBestMatchVenddor(true);
      } else {
        setmuverDetailsVisible(true);
        setselectedMuverModalVisible(false);
      }
    }
  };

  const onConnectWithMuver = (muverData: any) => {
    setmuverDetails(muverData);
    dispatch(UserActions.connectMuverRequest(muverData));
    setselectedMuverModalVisible(true);
    setisConnected(true);
    setsearchMuverVisible(false);
    setmuverDetailsVisible(false);
  };

  const onRefresh = () => {
    if (From !== ROUTE?.ASSOCIATEDMEMBERDETAIL && !previousData && internet) {
      if (internet) {
        dispatch(UserActions.userdetailRequest());
        let data = {
          pageSize: 9,
          pageNumber: 2,
          searchFilter: {userId: user?.userId},
        };

        dispatch(UserActions.getMuverConnectedMemberRequest(data));
        dispatch(UserActions.getOnfidoStatusRequest(user?.userId));
        dispatch(QuizAction.getQuizTypeStatusRequest(user?.userId));
        dispatch(UserActions.getPrivateProfileInfoRequest(user?.userId));
      } else {
        catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
      }
    } else {
      if (previousData && user?.roleId === UserRole?.venddor) {
        dispatch(UserActions.getAssociatedMemberRequest(previousData?.userId));
      }
    }
  };

  const backhandler = () => {
    if (findMuverVisible === true) {
      setmodalVisible(false);
      setfindMuverVisible(false);
      return true;
    }
    if (bestMatchVenddor === true) {
      if (getQuizTypeStatus?.data?.isQuizGiven) {
        setBestMatchVenddor(false);
        setmodalVisible(false);
        return true;
      } else {
        setfindMuverVisible(true);
        setBestMatchVenddor(false);
        return true;
      }
    }
    if (searchMuverVisible === true) {
      if (directSearchModal) {
        setsearchMuverVisible(false);
        setfindMuverVisible(false);
        setmodalVisible(false);
        setDirectSearchModal(false);
      } else {
        setfindMuverVisible(true);
        setsearchMuverVisible(false);
        return true;
      }
    }
    if (muverDetailsVisible === true) {
      if (isVenddor) {
        setmodalVisible(false);
        setmuverDetailsVisible(false);
        return true;
      } else {
        setBestMatchVenddor(true);
        setmuverDetailsVisible(false);
        return true;
      }
    }
    if (selectedMuverModalVisible === true) {
      if (isVenddor) {
        setselectedMuverModalVisible(false);
        setmuverDetailsVisible(false);
        setmodalVisible(false);
        return true;
      } else {
        if (muverDetails?.userId === user?.connectedMuver?.userId) {
          setmuverDetailsVisible(false);
          setselectedMuverModalVisible(false);
          setBestMatchVenddor(true);
          return true;
        } else {
          setmuverDetailsVisible(true);
          setselectedMuverModalVisible(false);
          return true;
        }
      }
    }
    if (editReview === true) {
      closeModal();
    }
  };

  const letDoIt = () => {
    if (user?.roleId !== UserRole?.member) {
      navigation.navigate(ROUTE.LifeStyleQuiz, {
        screen: ROUTE?.LifeStyleThirdStep,
        params: {from: ROUTE?.ProfileInfo},
      });
    } else {
      navigation.navigate(ROUTE.LifeStyleQuiz, {
        screen: ROUTE?.LifeStyleQuizFirstStep,
        params: {from: ROUTE?.ProfileInfo},
      });
    }
    setfindMuverVisible(false);
    setmodalVisible(false);
  };
  const onEditPress = () => {
    navigation.navigate(ROUTE.PERSONALDETAILSCREEN, {
      screen: ROUTE.PERSONALDETAILSCREEN,
    });
  };
  const getImageFromPhone = async () => {
    if (waitForPictureToUpload.current) {
      return;
    }

    const imageResponse = await getImage();

    if (imageResponse.success) {
      waitForPictureToUpload.current = true;
      if (imageResponse?.imageData) {
        let d = data;
        d.imageUrl = imageResponse?.imageData;
        setdata({...d});
        let uploadData = {
          image: d.imageUrl,
          type: 5,
        };
        dispatch(
          UserActions.uploadProfilePictureRequest(
            uploadData,
            updateEveryTimeProfile
          )
        );
      }
    }
  };

  const updateEveryTimeProfile = () => {
    waitForPictureToUpload.current = false;
  };

  const onTextMuver = () => {
    let newData;
    if (!isFromPipeLine) {
      var firstName = previousData?.name.split(' ').slice(0, -1).join(' ');
      var lastName = previousData?.name.split(' ').slice(-1).join(' ');
      newData = {...profileData, firstName: firstName, lastName: lastName};
    }
    navigation.navigate(ROUTE.CHATROOM, {
      item:
        From === ROUTE?.ASSOCIATEDMEMBERDETAIL
          ? isFromPipeLine
            ? previousData
            : newData
          : muverDetails,
    });
  };
  const onPressToPreview = (image: any) => {
    setviewFullImage(true);
    //setmodalVisible(true);
    setSource(image);
  };

  const searchPressed = () => {
    setsearchMuverVisible(true);
    setmodalVisible(true);
    setBestMatchVenddor(false);
    setDirectSearchModal(true);
    setIsVenddor(false);
  };

  //style>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

  const openSheet = () => {
    VenddorActionSheetRef?.current?.open();
  };
  const closeSheet = () => {
    VenddorActionSheetRef?.current?.close();
  };

  const onButtonPress = (venddor) => {
    if (modalType === 'UnMatch') {
      dispatch(UserActions.removeConnectedVenderRequest(muverDetails));
    } else {
      onConnectWithMuver(data);
    }

    closeSheet();
  };

  return (
    <View style={styles.container}>
      <Loader loading={isFocused && confirmUserPassword?.loading} fullScreen />
      {From === ROUTE?.ASSOCIATEDMEMBERDETAIL ? (
        <Header
          type={'Setting_Header'}
          title={isFromPipeLine ? 'PipeLine' : 'Connected Members'}
          onBackPress={navigation?.goBack}
          style={styles?.headerStyle}
          iconStyle={styles?.iconStyle}
        />
      ) : null}
      {getPrivateProfileInfo?.loading ||
      (!getPrivateProfileInfo?.data && !isFromPipeLine) ||
      getQuizTypeStatus?.loading ||
      (previousData && getAssociatedMember?.loading) ? (
        <ReviewsLoader type={'NewProfile'} Length={1} />
      ) : (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          ref={ref}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.inScroll}
          keyboardShouldPersistTaps={'handled'}
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              progressBackgroundColor={Colors.tabBarColor}
              refreshing={userDetailRequest?.loading}
              onRefresh={onRefresh}
            />
          }>
          {(From !== ROUTE?.ASSOCIATEDMEMBERDETAIL && !previousData && data) ||
          (From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData) ? (
            <ProfileCard
              isEditShow={
                From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData
                  ? false
                  : true
              }
              onPressToUpdateProfile={getImageFromPhone}
              onPressToPreview={onPressToPreview}
              data={
                From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData
                  ? profileData || {}
                  : data || {}
              }
            />
          ) : null}

          {From === ROUTE?.ASSOCIATEDMEMBERDETAIL ? (
            <View style={styles?.buttonView}>
              <VenddorContactButton
                isLeaveAReviewShow={true}
                From={ROUTE?.ASSOCIATEDMEMBERDETAIL}
                data={VenddorbuttonList}
                descriptionStyle={styles?.leavAReviewStyle}
                containerStyle={styles?.containerStyles}
              />
            </View>
          ) : null}

          {From !== ROUTE?.ASSOCIATEDMEMBERDETAIL && !previousData ? (
            <TouchableOpacity onPress={onEditPress}>
              <LinearGradient
                colors={Colors.primaryGradient}
                start={{x: 0.2, y: 1}}
                style={styles?.editInfo}
                end={{x: 1, y: 0.5}}>
                <Text style={styles?.editInfoTextStyle}>Edit Info</Text>
              </LinearGradient>
            </TouchableOpacity>
          ) : null}

          <View style={[styles.dataContainer, styles?.firstCardStyle]}>
            {profileData ? (
              <PrivateProfileDescription
                profileData={profileData}
                user={user}
                previousData={previousData}
                hideDl={hideDl}
                hideSin={hideSin}
                confirmUserPassword={confirmUserPassword}
                isShowSin={isShowSin}
                onDLEyePressed={onDLEyePressed}
                onSINEyePressed={onSINEyePressed}
              />
            ) : null}
          </View>

          <MemberAccountAndAuth
            previousData={previousData}
            From={From && From}
            from={from ? from : previousData?.userId ? 'Member' : 'Profile'}
            navigation={navigation}
            connectedMemberId={previousData?.userId}
          />
          <View style={[styles?.dataContainer, styles?.driverLicense]}>
            <ItemContainer
              descriptionStyle={styles?.descriptionStyle}
              titleStyle={styles?.titleStyle}
              title={'Driver’s Licence'}
              description={''}>
              <UploadLicence
                style={styles?.driverLicenseView}
                hideHeading
                disabled
                item={
                  From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData
                    ? previousData
                    : (user?.roleId === UserRole?.venddor ||
                        user?.roleId === UserRole?.venddealler) &&
                      user
                }
              />
            </ItemContainer>
            {user?.roleId === UserRole?.member ||
            (isFromVenddorViewProfile && getAssociatedMember?.data) ||
            (isFromPipeLine && getAssociatedMember?.data) ? (
              <Text style={styles.cardTitle}>Connected Venddor</Text>
            ) : null}
            {addEditReviews?.loading ? (
              <ReviewsLoader
                type={'ProfileInfo'}
                Length={1}
                containerStyle={styles.containerStyle}
              />
            ) : isConnected &&
              (user?.roleId === UserRole?.member ||
                From === ROUTE?.ASSOCIATEDMEMBERDETAIL) ? (
              (From === ROUTE?.ASSOCIATEDMEMBERDETAIL &&
                getAssociatedMember?.data) ||
              (From !== ROUTE?.ASSOCIATEDMEMBERDETAIL && muverDetails) ? (
                <TouchableOpacity
                  disabled={true}
                  style={[
                    styles.cardContainer,
                    From === ROUTE?.ASSOCIATEDMEMBERDETAIL &&
                      previousData &&
                      styles?.connectedVenddorStyle,
                  ]}>
                  <>
                    <VenddorProfileDetail
                      onFindMuverPress={onFindMuver}
                      isLeaveAReviewShow={previousData ? false : true}
                      disabled={From === ROUTE?.ASSOCIATEDMEMBERDETAIL}
                      From={ROUTE?.ProfileInfo}
                      descriptionStyle={styles?.buttonStyle}
                      data={
                        From === ROUTE?.ASSOCIATEDMEMBERDETAIL && previousData
                          ? connectVenddor
                          : From !== ROUTE?.ASSOCIATEDMEMBERDETAIL
                          ? muverDetails
                          : {}
                      }
                      isModal
                      onTextMuver={onTextMuver}
                      VenddorbuttonList={VenddorbuttonList}
                    />
                    <VenddorActionSheet
                      closeSheet={closeSheet}
                      data={modalData}
                      type={modalType}
                      onButtonPress={onButtonPress}
                      ref={VenddorActionSheetRef}
                    />
                  </>
                </TouchableOpacity>
              ) : null
            ) : user?.roleId === UserRole?.member ? (
              addButton(
                'Connect with a Venddor',
                'Search Venddors',
                onFindMuver,
                searchPressed
              )
            ) : null}
          </View>

          {(user?.roleId === UserRole?.venddor &&
            !previousData?.userId &&
            From !== ROUTE?.ASSOCIATEDMEMBERDETAIL) ||
          (user?.roleId === UserRole?.venddealler && !isFromPipeLine) ? (
            <View style={[styles.dataContainer, styles?.connectedMemberView]}>
              <ConnectedMember
                titleStyle={styles?.connectedMemberStyle}
                From={ROUTE?.ProfileInfo}
              />
            </View>
          ) : null}
        </ScrollView>
      )}

      <Modal
        closeModal={closeModal}
        visible={modalVisible}
        backhandler={backhandler}>
        {editReview ? (
          <EditReview
            isNameSeperate={From === ROUTE?.ASSOCIATEDMEMBERDETAIL}
            closeModal={closeModal}
            item={
              From === ROUTE?.ASSOCIATEDMEMBERDETAIL
                ? previousData
                : muverDetails
            }
            reviewData={reviewData}
            onChangeData={onChangeData}
            onSaveChanges={onSaveChanges}
            userRole={user?.roleId}
            from={isFromPipeLine ? ROUTE?.MUVERPIPELINE : ROUTE?.ProfileInfo}
          />
        ) : null}

        {findMuverVisible ? (
          <FindMuverModal
            getQuizTypeStatus={getQuizTypeStatus?.data}
            letDoIt={letDoIt}
            closeModal={closeModal}
            searchMuvers={() => {
              setfindMuverVisible(false);
              setBestMatchVenddor(true);
            }}
          />
        ) : null}
        {bestMatchVenddor ? (
          <VenddorBestMatch
            onSelectMuver={onTapMuver}
            closeModal={closeModal}
            GoToBack={goToBack}
          />
        ) : null}

        {searchMuverVisible ? (
          <SearchMuver
            onSelectMuver={onTapMuver}
            closeModal={closeModal}
            GoToBack={goToBack}
          />
        ) : null}

        {muverDetailsVisible ? (
          <MuverDetail
            from={true}
            closeModal={onBackFromMuverDetails}
            isModal
            muverDetails={muverDetailsTemp}
            onConnectWithMuver={onConnectWithMuver}
            from={ROUTE.ProfileInfo}
            closeForChat={closeModal}
            closeDirectModal={closeModal}
            isVenddor={isVenddor}
          />
        ) : null}
        {selectedMuverModalVisible ? (
          <ConnectedMuver
            closeModal={onBackFromConnectedMuver}
            muverDetails={muverDetailsTemp}
            GoToNext={closeModal}
          />
        ) : null}
        {(passwordConfirmationModal || passwordConfirmationModalForSin) && (
          <ConfirmationModal
            type={'passwordConfirmation'}
            title={'Confirm Password'}
            LeftButtonTitle={'Confirm'}
            RightButtonTitle={'Close'}
            closeModal={closeModal}
            password={password}
            setPassword={(value) => setpassword(value)}
            onPressYes={() => {
              passwordConfirmationModal
                ? confirmPasswordForDL()
                : confirmPasswordForSin();
            }}
          />
        )}
      </Modal>
      {viewFullImage ? (
        <FUllScreenImageView imageSource={source} closeModal={closeModal} />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  dataContainer: {
    zIndex: 5,
    marginTop: responsiveHeight(1.5),
    backgroundColor: '#2C2A31',
    borderRadius: responsiveFontSize(2),
    width: responsiveWidth(96),
    padding: responsiveWidth(7),
    alignSelf: 'center',
  },
  driverLicenseView: {
    width: responsiveWidth(85),
    marginTop: responsiveHeight(2),
  },

  addButtonContainer: {
    alignSelf: 'center',
    width: '100%',
    alignItems: 'center',
    zIndex: 0,
    justifyContent: 'center',
    marginBottom: responsiveHeight(0.5),
  },

  searchButton: {
    alignSelf: 'center',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: FONT_SIZE.large,
  },
  addButtonBigText: {
    fontSize: FONT_SIZE.small,
    color: 'white',
    marginTop: '5%',
    textTransform: 'none',
    fontFamily: Fonts.bold,
  },
  disable: {
    opacity: 0.2,
  },
  containerStyle: {
    marginTop: responsiveHeight(2),
  },

  editInfo: {
    height: responsiveHeight(6.5),
    borderRadius: responsiveFontSize(1.8),
    alignItems: 'center',
    justifyContent: 'center',
  },
  inScroll: {
    paddingHorizontal: '5%',
    paddingBottom: responsiveHeight(5),
  },

  //Card
  cardContainer: {
    marginTop: responsiveHeight(4),
    width: responsiveWidth(96),
    alignSelf: 'center',
  },
  titleStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.bold,
  },
  cardTitle: {
    fontSize: FONT_SIZE.large,
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(4),
  },
  editInfoTextStyle: {
    color: Colors?.white,
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },
  addButtonStyle: {
    backgroundColor: 'rgba(255,255,255,0.019)',
    padding: responsiveFontSize(7),
    width: responsiveWidth(84),
    borderRadius: responsiveFontSize(1.8),
    alignSelf: 'center',
    marginTop: responsiveHeight(1.5),
  },
  driverLicense: {
    padding: responsiveWidth(6),
  },

  iconStyle: {
    marginLeft: responsiveWidth(3),
  },

  connectedMemberStyle: {
    marginTop: 0,
    marginBottom: 0,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts?.bold,
    marginLeft: responsiveWidth(2),
  },
  secontxt: {
    fontSize: FONT_SIZE.large,
    color: Colors.primaryButton,
    textTransform: 'capitalize',
    fontFamily: Fonts.bold,
  },
  firstCardStyle: {
    marginTop: responsiveHeight(3),
  },
  descriptionStyle: {
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.light,
  },
  buttonView: {
    width: responsiveWidth(96),
    alignSelf: 'center',
  },
  leavAReviewStyle: {
    backgroundColor: Colors?.transparent,
    width: responsiveWidth(94),
    alignSelf: 'center',
  },
  buttonStyle: {
    backgroundColor: Colors?.transparent,
    width: responsiveWidth(86.5),
    alignSelf: 'center',
  },
  headerStyle: {
    alignItems: 'center',
  },
  connectedVenddorStyle: {
    opacity: 0.3,
  },
  connectedMemberView: {
    height: responsiveHeight(35),
  },
  containerStyles: {paddingHorizontal: responsiveWidth(0)},
});
export default Info;
