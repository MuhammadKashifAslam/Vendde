import React, {useEffect, useRef, useState} from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Equifax,
  Image,
  ItemContainer,
  Loader,
  Modal,
  UploadLicence,
  Button,
} from '../../Components';
import {
  currentDate,
  dateFormat,
  DatePlaceHolder,
  FONT_SIZE,
  FunnelTypes,
  ICON_SIZE,
  navigation,
  PipeLineType,
  Toast_Types,
  UserRole,
} from '../../Constants';
import {
  EquiFaxActions,
  MuverActions,
  QuizAction,
  UserActions,
} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
import {Chat, CloseEye, Eye, Phone} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {
  catchError,
  cloneDeep,
  getTimeDifference,
  LANGUAGES,
  onCall,
  quizTypes,
  ROLES,
} from '../../Utilities';
import EditReview from '../EditReviewsModal/EditReview';
import Flinks from '../Flinks/Flinks';
import OnFido from '../OnFido/Onfido';
import PipeLineHeader from '../PipeLineHeader/PipeLineHeader';
import Rating from '../Rating/Rating';

const LINE_HEIGHT = responsiveFontSize(4.5);
const LINE_HEIGHT_ADDRESS = responsiveFontSize(2.5);
const PipeLineProfileView = ({closeModal, memberId}: any) => {
  const dispatch = useDispatch();

  const userDetailRequest = useSelector(
    (state: IState) => state.user.userdetail
  );
  const internet = useSelector((state: IState) => state.user.internet);

  const confirmUserPassword = useSelector(
    (state: IState) => state.user.confirmUserPassword
  );
  const pipeLineOverViewDetails = useSelector(
    (state: IState) => state.pipeline.pipeLineOverViewDetails
  );
  const pipeLineDetailInProcess = useSelector(
    (state: IState) => state.pipeline.pipeLineDetailInProcess
  );

  const user = useSelector((state: IState) => state.user.user);
  const selectedPipelineMember = useSelector(
    (state: IState) => state.pipeline.selectedPipelineMember
  );
  const [memberData, setMemberData] = useState({
    userId: 0,
    firstName: '',
    lastName: '',
    lastLoginDate: '',
    createdDate: '',
    dateOfBirth: '',
    isActive: '',
    roleId: '',
    languageId: '',
    drivingLicence: '',
    phoneNumber: '',
    middleName: '',
    averageRating: '',
    cellNumber: '',
    imageUrl: '',
    userAddress: '',
    accountId: '',
    occupation: '',
    gender: '',
    isPrivate: '',
    rating: '',
  });
  const [connectMuverAlready, setConnectMuverAlready] = useState(false);
  const getQuizTypeStatus = useSelector(
    (state: IState) => state.Quiz.getQuizTypeStatus
  );
  const [modalVisible, setmodalVisible] = useState(false);
  const isDataChanged = useRef(false);
  const [ismemberdata, setIsMemberData] = useState(false);
  const [isgarage, setIsgarage] = useState('');
  const [memberOnfidoClear, setOnfidoMemberClear] = useState(false);
  const [resultType, setResultType] = useState('');
  const [numberOfAccounts, setNumberOfAccounts] = useState(0);
  const [data, setdata] = useState({
    joined: '',
    name: '',
    role: '',
    language: '',
    primaryPhone: '',
    middleName: '',
    rating: 4.5,
    reviews: 2,
    userId: 88,
    firstName: '',
    lastName: '',
    email: '',
    roleId: 5,
    imageUrl: '',
    isQuizAttempted: false,
    phoneNumber: null,
    dateOfBirth: '',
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
    isPrivate: null,
  });
  const [address, setaddress] = useState({
    street: '',
    city: '',
    province: '',
    Contact: '',
  });

  const [reviewData, setreviewData] = useState({
    rating: 0,
    Comments: '',
    reviewType: 2,
    reviewId: 0,
    firstName: '',
    imageUrl2: '',
    imageUrl3: '',
    imageUrl4: '',
    imageUrl5: '',
  });

  useEffect(() => {
    if (memberData) {
      dispatch(EquiFaxActions.getPreQualificationRequest(memberData?.userId));
      dispatch(QuizAction.getQuizTypeStatusRequest(memberData?.userId));
      // dispatch(UserActions.getUserAttributeRequest(memberData?.userId));

      setIsMemberData(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memberData]);

  useEffect(() => {
    if (
      selectedPipelineMember?.funnelTypeId === FunnelTypes.Consign ||
      selectedPipelineMember?.funnelTypeId === FunnelTypes.Sell
    ) {
      setMemberData(pipeLineOverViewDetails?.data?.member);
      setIsgarage(PipeLineType.Garage);
      if (pipeLineOverViewDetails?.data?.member?.isReviewGivenByCurrentUser) {
        setConnectMuverAlready(true);
      } else {
        setConnectMuverAlready(false);
      }
    } else {
      setMemberData(pipeLineDetailInProcess?.data?.member);
      setIsgarage('Filter');
      if (pipeLineDetailInProcess?.data?.member?.isReviewGivenByCurrentUser) {
        setConnectMuverAlready(true);
      } else {
        setConnectMuverAlready(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pipeLineOverViewDetails, pipeLineDetailInProcess]);

  useEffect(() => {
    if (memberData) {
      let u = data;

      memberData?.firstName
        ? (u.name = memberData?.firstName + ' ' + memberData?.lastName)
        : null;
      memberData?.lastLoginDate
        ? (u.lastActive = getTimeDifference(memberData?.lastLoginDate))
        : null;
      memberData?.createdDate
        ? (u.joined = '' + currentDate(memberData?.createdDate).year())
        : (u.joined = '');
      memberData?.createdDate
        ? (u.memberSince = '' + dateFormat(memberData?.createdDate))
        : (u.memberSince = '');
      memberData?.dateOfBirth
        ? (u.dateOfBirth = dateFormat(memberData?.dateOfBirth))
        : (u.dateOfBirth = '');
      u.isActivated = memberData?.isActive ? 'Active' : 'Not Active';
      memberData?.roleId ? (u.role = ROLES[memberData?.roleId - 1]) : null;
      memberData?.languageId
        ? (u.language = LANGUAGES[memberData?.languageId - 1])
        : null;
      memberData?.drivingLicence
        ? (u.drivingLicence = memberData?.drivingLicence)
        : null;
      memberData?.rating ? (u.rating = memberData?.averageRating) : 0;
      memberData?.imageUrl ? (u.imageUrl = memberData?.imageUrl) : null;
      u.rating = memberData?.averageRating || 0;
      u.primaryPhone = memberData?.cellNumber || '';
      u.accountNo = `ID ${memberData?.accountId}` || '';
      u.phoneNumber = memberData?.phoneNumber || '';
      u.sin = memberData?.sin || '';
      u.occupation = memberData?.occupation || '';
      u.memberSince = dateFormat(memberData?.createdDate) || '';
      u.isPrivate = memberData?.isPrivate || null;
      u.firstName = memberData?.firstName || '';
      u.middleName = memberData?.middleName || '';
      u.lastName = memberData?.lastName || '';
      u.email = memberData?.email || '';
      if (memberData?.userAddress) {
        let myAdd = memberData?.userAddress;
        let d = address;
        d.street = myAdd.street;
        d.city = myAdd.city;
        d.province = myAdd.province;
        setaddress({...d});
      }
      if (memberData?.gender) {
        let gen = memberData?.gender === 1 ? 'Male' : 'Female';
        u.gender = gen;
      }
      setdata({...u});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [memberData, pipeLineOverViewDetails?.data?.member?.rating]);

  const TestQuizResult = () => {
    if (getQuizTypeStatus?.data?.quizType) {
      if (getQuizTypeStatus?.data?.quizType === quizTypes?.purchase) {
        navigation.navigate(ROUTE.LifeStyleQuiz, {
          screen: ROUTE?.LifeStyleThirdStep,
          params: {
            from: 'pipeLine',
            userId: memberData?.userId,
            quizType: getQuizTypeStatus?.data?.quizType,
          },
        });
        closeModal();
      } else {
        navigation.navigate(ROUTE.LifeStyleQuiz, {
          screen: ROUTE?.LookingForSellStep2,
          params: {
            from: 'pipeLine',
            userId: memberData?.userId,
            quizType: getQuizTypeStatus?.data?.quizType,
          },
        });
        closeModal();
      }
    } else {
      catchError(`Quiz not submitted by ${memberData?.firstName} yet`);
    }
  };

  const onTextMuver = () => {
    closeModal();
    navigation.navigate(ROUTE.CHATROOM, {item: memberData});
  };

  const giveAReview = () => {
    setmodalVisible(true);
  };

  const onFidoResult = (data: any) => {
    setOnfidoMemberClear(data?.result?.isVerified);
    setResultType(data?.result?.resultType);
  };

  const block1 = () => {
    return (
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Rating</Text>
          <Text style={styles.smallText}>Phone Number</Text>
          <Text style={styles.smallText}>Email</Text>
          <Text style={styles.smallText}>Address</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text numberOfLines={1} style={styles.textInput}>
            {memberData?.averageRating ? memberData?.averageRating : 0}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.phoneNumber ? data?.phoneNumber : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.email ? data?.email : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {address?.street ? address?.street : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.addressStyle}>
            {address?.city ? address?.city : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.addressStyle}>
            {address?.province ? address?.province : 'N/A'}
          </Text>
        </View>
      </View>
    );
  };

  const block2 = () => {
    return (
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>D.O.B</Text>
          <Text style={styles.smallText}>Member Since</Text>
          <Text style={styles.smallText}>DL#</Text>
          <Text style={styles.smallText}>SIN</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !data?.dateOfBirth && styles.disabledTextInput,
            ]}>
            {data?.dateOfBirth || DatePlaceHolder}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.memberSince || 'N/A'}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !data?.drivingLicence && styles.disabledTextInput,
            ]}>
            {data.isPrivate
              ? data?.drivingLicence
              : data?.drivingLicence
              ? '*************'
              : 'N/A'}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.textInput, !data?.sin && styles.disabledTextInput]}>
            {data.isPrivate
              ? data?.sin
                ? data?.sin
                : 'N/A'
              : data?.sin
              ? '*************'
              : 'N/A'}
          </Text>
        </View>
        <View style={styles.rightView}>
          <Text style={styles.smallText}> </Text>
          {data?.drivingLicence ? (
            <TouchableOpacity
              disabled={!data?.isPrivate}
              style={[
                styles.toggleButton,
                !data?.isPrivate && styles?.opacityLow,
              ]}>
              {data?.isPrivate === true ? (
                <Eye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              ) : (
                <CloseEye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.toggleButton} />
          )}
          {data?.sin ? (
            <TouchableOpacity
              disabled={!data?.isPrivate}
              style={[
                styles.toggleButton,
                !data?.isPrivate && styles?.opacityLow,
              ]}>
              {data?.isPrivate === true ? (
                <Eye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              ) : (
                <CloseEye
                  width={FONT_SIZE.large}
                  height={FONT_SIZE.large}
                  fill={Colors.lightText}
                />
              )}
            </TouchableOpacity>
          ) : (
            <View style={styles.toggleButton} />
          )}
        </View>
      </View>
    );
  };
  const block2Extra = () => {
    return (
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Gender</Text>
          <Text style={styles.smallText}>Language</Text>
          <Text style={styles.smallText}>Occupation</Text>
          <Text style={styles.smallText}>Never Contact</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.gender ? data?.gender : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.language ? data?.language : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {data?.occupation ? data?.occupation : 'N/A'}
          </Text>
          <Text numberOfLines={1} style={styles.textInput}>
            {address?.Contact ? address?.Contact : 'N/A'}
          </Text>
        </View>
      </View>
    );
  };

  const block3 = () => {
    return (
      <View style={styles.blockContainer}>
        <View style={styles.leftView}>
          <Text style={styles.smallText}>Account Status</Text>
          <Text style={styles.smallText}>Account Type</Text>
          <Text style={styles.smallText}>Last Active</Text>
          <Text style={styles.smallText}>Account #</Text>
        </View>
        <View style={[styles.middleView]}>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !data?.isActivated && styles.disabledTextInput,
            ]}>
            {data?.isActivated || 'Active Status'}
          </Text>
          <Text
            numberOfLines={1}
            style={[styles.textInput, !data?.role && styles.disabledTextInput]}>
            {data?.role || 'Your Role'}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !data?.lastActive && styles.disabledTextInput,
            ]}>
            {data?.lastActive ? data?.lastActive : 'N/A'}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              styles.textInput,
              !data?.accountNo && styles.disabledTextInput,
            ]}>
            {data?.accountNo || 'Account Number'}
          </Text>
        </View>
      </View>
    );
  };
  const onChangeData = (data: any) => {
    isDataChanged.current = true;
    setreviewData({...reviewData, ...data});
  };
  const onSaveChanges = (change: any) => {
    if (!change) {
      closeModal();
    } else {
      if (reviewData?.Comments && reviewData.rating) {
        let newpayload =
          isgarage === PipeLineType.Garage
            ? cloneDeep(pipeLineOverViewDetails?.data?.member)
            : cloneDeep(pipeLineDetailInProcess?.data?.member);
        newpayload.isReviewGivenByCurrentUser = true;
        newpayload.averageRating = memberData?.averageRating
          ? (reviewData?.rating + memberData?.averageRating) / 2
          : reviewData?.rating;

        let newdata = {
          UserToId: memberData?.userId,
        };

        setreviewData({...reviewData, ...newdata});
        dispatch(
          MuverActions.isEditReviewsRequest(
            {...reviewData, ...newdata},
            isgarage,
            newpayload
          )
        );
        closeModal();
      } else {
        catchError('Please first add reviews', Toast_Types.info);
      }
    }
  };

  const card = (item: any) => {
    return (
      <View style={styles.cardContainer}>
        <TouchableOpacity style={styles.touchableStyle} disabled={true}>
          <Text style={styles.cardTitle}>
            {user?.roleId === UserRole?.venddor ||
            user?.roleId === UserRole?.venddealler
              ? ''
              : 'Your Venddor'}
          </Text>

          <Image
            placeHolderType={'User'}
            style={styles.cardImage}
            size={responsiveFontSize(12)}
            circular
            source={{uri: item?.imageUrl}}
          />

          <Text style={styles.cardName}>
            {item?.firstName + ' ' + item?.lastName}
          </Text>
          {item?.userAddress?.province ? (
            <Text style={styles.cardProvince}>{item?.userAddress?.city}</Text>
          ) : null}

          <Rating
            rating={item?.averageRating ? item?.averageRating : 0}
            type={'Text'}
            size={responsiveFontSize(2)}
            disabled
          />
        </TouchableOpacity>

        <View style={styles.cardActionWrapper}>
          <TouchableOpacity
            style={styles.cardActionButton}
            onPress={() => onCall(memberData?.cellNumber)}>
            <Phone
              height={ICON_SIZE.xl}
              width={ICON_SIZE.xl}
              fill={Colors.white}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cardActionButton}
            onPress={onTextMuver}>
            <Chat
              height={ICON_SIZE.xl}
              width={ICON_SIZE.xl}
              fill={Colors.white}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const onRefresh = () => {
    if (internet) {
      dispatch(UserActions.userdetailRequest());
      let data = {
        pageSize: 9,
        pageNumber: 2,
      };
      dispatch(UserActions.getMuverConnectedMemberRequest(data));
    } else {
      catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
    }
  };

  const setFlinksStatus = (data: any) => {
    setNumberOfAccounts(data?.numberOfAccounts);
  };

  return (
    <View style={styles.container}>
      <Loader loading={confirmUserPassword?.loading} fullScreen />
      <PipeLineHeader
        from={'nestedHeader'}
        style={styles?.headerStyle}
        imageStyle={styles?.image}
        item={selectedPipelineMember}
        onBackPress={closeModal}
        title={'Scarlett Johanson'}
        subTitle={'Montreal, QC'}
      />
      <ScrollView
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
        {ismemberdata && card(memberData)}
        <View style={styles.dataContainer}>
          {block1()}
          {block2()}
          {block2Extra()}
          {block3()}
        </View>
        {ismemberdata && (
          <View style={styles?.buttonView}>
            <Button
              disabled={connectMuverAlready}
              title={'Leave A Review'}
              onPress={giveAReview}
              style={[connectMuverAlready && styles.disable]}
            />
            <Button
              title={'Quiz results'}
              onPress={TestQuizResult}
              style={styles.button}
            />
          </View>
        )}
        <ItemContainer style={styles.viewContainer}>
          {ismemberdata ? (
            <Equifax
              from={'PipeLine'}
              previousData={memberData}
              equifaxStyle={styles?.equifaxStyle}
              type={'meter'}
              bgColor={Colors.primary}
              navigation={navigation}
              memberId={memberId}
              descriptionStyle={styles?.description}
            />
          ) : null}
        </ItemContainer>
        <ItemContainer
          style={styles?.viewContainer}
          descriptionStyle={styles?.description}
          title={'Payment Information'}
          description={
            'Safely link your financial institution to Vendde for faster and more convenient transactions.'
          }>
          {ismemberdata && (
            <>
              <Flinks
                setFlinksStatus={setFlinksStatus}
                from={'pipeLine'}
                data={memberData}
              />
              <Text style={styles.noOfAccounts}>
                <Text style={styles.noOfAccountConnected}>
                  {numberOfAccounts}
                </Text>{' '}
                account
                {`${numberOfAccounts > 1 ? 's ' : ' '}`}
                connected
              </Text>
            </>
          )}

          <View style={styles?.licenseStyle}>
            {ismemberdata && (
              <>
                <OnFido
                  isDisabled
                  memberData={memberData?.userId}
                  type={'pipeLine'}
                  onFidoResult={onFidoResult}
                />
                <Text style={styles?.textStyle}>
                  {memberOnfidoClear
                    ? resultType === 'rejected'
                      ? 'Identity Verification - Rejected'
                      : 'Identity Verification - Clear' ||
                        'Identity Verification - Clear'
                    : 'Identity Verification - Not Verified '}
                </Text>
              </>
            )}
          </View>
        </ItemContainer>
        {ismemberdata && (
          <ItemContainer
            style={styles?.licenseStyle}
            descriptionStyle={styles?.driverLicense}
            title={'Driver’s Licence'}
            description={
              'Upload your Driver’s License to auto-import information and enable transactions on the platform.'
            }>
            <UploadLicence hideHeading disabled item={memberData} />
          </ItemContainer>
        )}
      </ScrollView>
      <Modal closeModal={closeModal} visible={modalVisible}>
        {/* <BankDetails closeModal={closeModal} /> */}
        <EditReview
          closeModal={closeModal}
          item={memberData}
          onChangeData={onChangeData}
          onSaveChanges={onSaveChanges}
          userRole={user?.roleId}
          from={ROUTE?.MUVERPIPELINE}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flex: 1,
  },

  dataContainer: {
    zIndex: 5,
    marginTop: responsiveHeight(4),
  },
  headerStyle: {
    backgroundColor: Colors.optionsView,
    alignSelf: 'center',
    width: responsiveWidth(100),
    bottom: responsiveHeight(2),
  },
  opacityLow: {
    opacity: 0.5,
  },
  disable: {
    backgroundColor: Colors.primaryBorderColor,
    opacity: 0.9,
    width: '95%',
    alignSelf: 'center',
    bottom: responsiveHeight(1),
  },
  licenseStyle: {
    marginTop: responsiveHeight(8),
  },
  noOfAccounts: {
    color: 'white',
    fontFamily: Fonts.light,
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
  },
  noOfAccountConnected: {
    color: Colors.lightYellow,
    fontFamily: Fonts.light,
    textDecorationLine: 'underline',
    fontSize: FONT_SIZE.small,
  },

  viewContainer: {
    marginTop: responsiveHeight(12),
  },
  cardActionButton: {
    paddingHorizontal: '5%',
    alignItems: 'center',

    ...BORDERRADIUS,
  },
  textStyle: {
    color: Colors.flinksConnectedColor,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(1),
    textTransform: 'uppercase',
    textAlign: 'right',
    fontFamily: Fonts.bold,
  },

  image: {
    marginRight: responsiveWidth(4),
  },
  buttonView: {
    flex: 1,
    marginTop: responsiveFontSize(8),
  },
  description: {
    fontSize: responsiveScreenFontSize(1.5),
    width: '100%',
    lineHeight: responsiveFontSize(2),
  },
  driverLicense: {
    fontSize: responsiveScreenFontSize(1.5),
    width: '100%',
    lineHeight: responsiveFontSize(2),
  },
  flinksContainerStyle: {
    marginTop: responsiveHeight(14),
  },
  touchableStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  DriverLicenseView: {
    paddingTop: responsiveHeight(8),
  },
  cardTitle: {
    fontSize: FONT_SIZE.small,
    color: Colors.lightText,
    fontFamily: Fonts.bold,
    paddingBottom: '7%',
    textTransform: 'uppercase',
  },

  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    borderColor: Colors?.gray,
  },
  cardName: {
    fontSize: FONT_SIZE.large,
    color: 'white',
    paddingTop: '5%',
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
  },
  cardProvince: {
    fontSize: FONT_SIZE.extraSmall,
    color: Colors.white,
    fontFamily: Fonts.bold,
    paddingBottom: '5%',
    textTransform: 'uppercase',
  },
  button: {
    backgroundColor: Colors?.transparent,
    borderColor: Colors?.primaryButton,
    borderWidth: responsiveFontSize(0.2),
    marginTop: responsiveHeight(2),
  },

  cardActionWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(3),
    flex: 1,
  },
  disable: {
    opacity: 0.2,
  },

  cardActionButton: {
    paddingHorizontal: '5%',
    alignItems: 'center',
    ...BORDERRADIUS,
  },

  cardActionButtonIcon: {
    height: responsiveFontSize(3),
    width: responsiveFontSize(3),
    marginVertical: responsiveFontSize(1),
  },

  smallText: {
    color: Colors.lightText,
    fontSize: FONT_SIZE.medium,
    lineHeight: LINE_HEIGHT,
    fontFamily: Fonts.regular,
  },
  cardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginBottom: responsiveHeight(1),
    bottom: responsiveHeight(2),
  },

  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
    lineHeight: LINE_HEIGHT,
  },
  disabledTextInput: {
    color: Colors.white,
  },
  addressStyle: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
    lineHeight: LINE_HEIGHT_ADDRESS,
    bottom: responsiveHeight(0.5),
  },
  blockContainer: {
    flexDirection: 'row',
    marginBottom: '4%',
    zIndex: 5,
  },
  leftView: {
    width: '35%',
  },

  middleView: {
    marginRight: '3%',
    paddingHorizontal: '2%',
    paddingBottom: '1%',
    ...BORDERRADIUS,
    zIndex: 5,
    flex: 1,
  },
  rightView: {
    marginRight: '3%',
    paddingHorizontal: '2%',
    paddingBottom: '1%',
    ...BORDERRADIUS,
    marginTop: responsiveHeight(4.2),
    zIndex: 5,
  },
  toggleButton: {
    height: LINE_HEIGHT,
    width: LINE_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },

  inScroll: {
    paddingHorizontal: '5%',
    paddingBottom: responsiveHeight(15),
  },
});

export default PipeLineProfileView;
