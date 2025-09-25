import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  EditReview,
  Header,
  MiddleText,
  Modal,
  ReviewsLoader,
  VenddorActionSheet,
  VenddorProfileDetail,
} from '../../Components';
import {getMetaData} from '../../Components/VenddorActionSheet/VenddorSheetHelper';
import {FONT_SIZE, navigation, Toast_Types, UserRole} from '../../Constants';
import {MuverActions, UserActions} from '../../Constants/ActionNames';
import {SwitchVenddorConfirmation} from '../../Containers';
import {IState, Venddor_Action_ModalTypes} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUS, LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {
  catchError,
  cloneDeep,
  isEmptyObject,
  onCall,
  UserReviewType,
} from '../../Utilities';
import ActiveListing from './ActiveListing/ActiveListing';
import RecentReviews from './RecentReviews/RecentReviews';
export interface Props {
  route?: any;
  isModal?: any;
  muverDetails?: any;
  closeModal?: any;

  onConnectWithMuver?: any;
  from?: any;
  closeForChat?: any;
  isIGotThis?: any;

  closeDirectModal?: any;
  isVenddor?: any;
}
const MuverDetail: React.FC<Props> = ({
  route,
  isModal,
  muverDetails,
  closeModal,
  onConnectWithMuver,
  from,
  closeForChat,
  isIGotThis,
  closeDirectModal,
  isVenddor,
}) => {
  const [data, setdata] = useState({});
  const [modalVisible, setmodalVisible] = useState(false);
  const isDataChanged = useRef(false);
  const [switchVenddor, setswitchVenddor] = useState(false);
  const [connectMuverAlready, setConnectMuverAlready] = useState(false);
  const [VenddorbuttonList, setVenddorbuttonList] = useState([]);

  const recentReviews = useSelector(
    (state: IState) => state.MuverReview.recentReviews
  );
  const [muverId, setMuverId] = useState(0);

  const dispatch = useDispatch();
  const VenddorActionSheetRef = useRef<RBSheet>(null);
  const [modalType, setmodalType] =
    useState<Venddor_Action_ModalTypes>('Match');
  const [modalData, setmodalData] = useState(null);
  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );

  const connectedMuver = useSelector(
    (state: IState) => state?.user?.user?.connectedMuver
  );
  const addEditReviews = useSelector(
    (state: IState) => state.MuverReview.addEditReviews
  );
  const getVenddorsDetail = useSelector(
    (state: IState) => state?.user?.getVenddorsDetail
  );

  const removeConnectedVender = useSelector(
    (state: IState) => state?.user?.removeConnectedVender
  );
  const user = useSelector((state: IState) => state.user.user);
  const [editReview, seteditReview] = useState(false);
  let d;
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

  useEffect(() => {
    let list = [];
    if (isModal && data) {
      if (user?.connectedMuver?.userId === data?.userId) {
        if (
          user?.roleId !== UserRole?.venddealler &&
          user?.userId !== data?.userId
        ) {
          list = [
            {
              id: 0,
              title: 'Call',
              onPress: () => onCall(data?.cellNumber),
              disable: !data?.cellNumber,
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
              onPress: () => onUnMatchedPressed(data),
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
      } else if (
        (user?.roleId === UserRole?.venddor || user?.roleId) &&
        user?.userId !== data?.userId &&
        user?.roleId === UserRole?.member
      ) {
        list = [
          {
            id: 0,
            title: 'Call',
            onPress: () => onCall(data?.cellNumber),
            disable: !data?.cellNumber,
          },
          {
            id: 1,
            title: 'Message',
            onPress: onTextMuver,
            disable: false,
          },
          {
            id: 2,
            title: 'Match',
            onPress: onConnect,
            disable: false,
          },
        ];
      } else {
        if (user?.userId !== data?.userId) {
          list = [
            {
              id: 0,
              title: 'Call',
              onPress: () => onCall(data?.cellNumber),
              disable: !data?.cellNumber,
            },
            {
              id: 1,
              title: 'Message',
              onPress: onTextMuver,
              disable: false,
            },
          ];
        }
      }
    } else {
      list = [
        {
          id: 0,
          title: 'Call',
          onPress: () => onCall(data?.cellNumber),
          disable: !data?.cellNumber,
        },
        {
          id: 1,
          title: 'Message',
          onPress: onTextMuver,
          disable: false,
        },
      ];
    }
    setVenddorbuttonList(list);
  }, [data, user, addEditReviews]);

  useEffect(() => {
    d = isModal ? muverDetails : route?.params?.data;
    setdata(d);
    setMuverId(d?.userId);
  }, []);

  const onConnect = () => {
    if (connectedMuver && !isIGotThis) {
      setmodalData(getMetaData(data, connectedMuver, 'SwitchVenddor'));
      setmodalType('SwitchVenddor');
      openSheet();
      return;

      // setswitchVenddor(true);
      // setmodalVisible(true);
    } else {
      setmodalData(getMetaData(data, connectedMuver, 'Match'));
      setmodalType('Match');
      openSheet();

      return;
      // onConnectWithMuver(data || muverDetails);
    }
  };

  const onUnMatchedPressed = (detail) => {
    setmodalType('UnMatch');
    setmodalData(getMetaData(data, connectedMuver, 'UnMatch'));
    openSheet();
  };

  const giveAReview = () => {
    setmodalVisible(true);
    seteditReview(true);
  };

  useEffect(() => {
    payload.toUserId = d?.userId;
  }, [d]);
  useEffect(() => {
    if (user?.connectedMuver?.myReviewCount >= 1) {
      setConnectMuverAlready(true);
    } else {
      setConnectMuverAlready(false);
    }
  }, [connectedMuver?.data, user?.connectedMuver?.myReviewCount]);

  const onChangeData = (data) => {
    isDataChanged.current = true;
    setreviewData({...reviewData, ...data});
  };

  const onTextMuver = () => {
    if (from === ROUTE.ProfileInfo) {
      closeForChat();
    } else {
      closeModal();
    }
    navigation.navigate(ROUTE.CHATROOM, {item: data, from: from});
  };

  const closeEditReviewModal = () => {
    setmodalVisible(false);
    seteditReview(false);
  };
  const backhandler = () => {
    setmodalVisible(false);
  };
  const onSaveChanges = (value) => {
    if (!value) {
      closeEditReviewModal();
    } else {
      if (reviewData?.Comments && reviewData?.rating) {
        let applyThis = cloneDeep(muverAppliedFilters);
        applyThis.filters.pageNumber = 1;
        let newdata = {
          UserToId: data?.userId,
        };
        setreviewData({...reviewData, ...newdata});
        let payload2 = {
          data: {...reviewData, ...newdata},
          muverAppliedFilters: applyThis,
          MuverReviewGivenByMember: payload,
        };

        dispatch(MuverActions.addEditReviewsRequest(payload2));
        setTimeout(() => {
          dispatch(UserActions.getVenddorsDetailRequest(data?.userName));
        }, 100);

        closeEditReviewModal();
      } else {
        catchError('Please first add reviews', Toast_Types.info);
      }
    }
  };
  const onCloseSwitchModal = () => {
    setmodalVisible(false);
    setswitchVenddor(false);
  };

  const openSheet = () => {
    VenddorActionSheetRef?.current?.open();
  };
  const closeSheet = () => {
    VenddorActionSheetRef?.current?.close();
  };

  const onButtonPress = (venddor) => {
    if (modalType === 'UnMatch') {
      dispatch(UserActions.removeConnectedVenderRequest(data));
    } else {
      onConnectWithMuver(data);
    }

    closeSheet();
  };

  return (
    <View style={[styles.container, isModal ? styles.modalContainer : null]}>
      <Header
        style={styles?.titleStyle}
        titleStyle={styles?.textStyle}
        onBackPress={() => {
          isModal
            ? closeModal && !isVenddor
              ? closeModal()
              : closeDirectModal
              ? closeDirectModal()
              : navigation.goBack()
            : navigation.goBack();
        }}
        title={'Venddor Details'}
        {...(!isModal ? {type: 'Setting_Header'} : {type: 'venddor'})}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={LISTPADDINGBOTTOM}
        style={styles.scrollView}
        keyboardShouldPersistTaps={'handled'}>
        {isEmptyObject(data) ? null : (
          <>
            <VenddorProfileDetail
              style={styles?.mainViewVenddorDetailProfile}
              isLeaveAReviewShow={true}
              data={data}
              isModal={isModal}
              onTextMuver={onTextMuver}
              VenddorbuttonList={VenddorbuttonList}
              From={ROUTE?.MUVERDETAILS}
              user={user}
            />
            <VenddorActionSheet
              closeSheet={closeSheet}
              data={modalData}
              type={modalType}
              onButtonPress={onButtonPress}
              ref={VenddorActionSheetRef}
            />
          </>
        )}

        <View style={styles?.afterAboutView}>
          <MiddleText
            style={styles?.recentReviews}
            size={3}
            isBold
            textTransform={'capitalize'}
            left
            text={'About'}
          />
          {getVenddorsDetail?.data && getVenddorsDetail?.data?.description ? (
            <>
              <Text style={styles?.aboutText}>
                {getVenddorsDetail?.data?.description
                  ? getVenddorsDetail?.data?.description
                  : ''}
              </Text>
            </>
          ) : (
            <Text style={styles?.aboutText}>My bio is coming soon 🤓</Text>
          )}

          <ActiveListing
            data={
              data
                ? data
                : getVenddorsDetail?.data
                ? getVenddorsDetail?.data
                : null
            }
            From={'MuverList'}
            closeModal={
              from === ROUTE?.ProfileInfo ? closeDirectModal : closeModal
            }
            navigation={navigation}
          />

          <MiddleText
            style={styles?.recentReviews}
            textTransform={'capitalize'}
            size={3}
            isBold
            left
            text={'Reviews'}
          />

          {addEditReviews?.loading ? (
            <View style={styles.reviewLoaderStyle}>
              <ReviewsLoader Length={3} />
            </View>
          ) : (
            <RecentReviews
              data={data?.userName ? data?.userName : null}
              backhandler={backhandler}
              muverName={
                data?.venddorName ||
                data?.firstName + ' ' + data?.lastName ||
                getVenddorsDetail?.data?.name
              }
            />
          )}
        </View>
        <Modal
          closeModal={
            from === ROUTE?.ProfileInfo ? closeDirectModal : closeModal
          }
          visible={modalVisible}
          backhandler={backhandler}>
          {editReview && (
            <EditReview
              closeModal={closeModal}
              item={data}
              reviewData={reviewData}
              onChangeData={onChangeData}
              onSaveChanges={onSaveChanges}
              userRole={user?.roleId}
              from={ROUTE?.MUVERDETAILS}
            />
          )}
          {switchVenddor && (
            <SwitchVenddorConfirmation
              closeModal={onCloseSwitchModal}
              newConnectedMuver={data || muverDetails}
              onConnectWithMuver={onConnectWithMuver}
            />
          )}
        </Modal>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    height: '100%',
    justifyContent: 'space-between',
    backgroundColor: Colors.blackLight,
  },
  afterAboutView: {
    backgroundColor: Colors?.blackLight,
    paddingHorizontal: responsiveWidth(5),
  },

  disable: {
    backgroundColor: Colors.primaryBorderColor,
    opacity: 0.9,
    width: '95%',
    alignSelf: 'center',
    bottom: responsiveHeight(1),
  },
  containerStyle: {
    marginTop: responsiveHeight(0.5),
    margin: responsiveWidth(2),
    backgroundColor: 'transparent',
    flex: 1,
    width: '100%',
  },

  scrollView: {
    width: '100%',
    alignSelf: 'center',
  },
  reviewLoaderStyle: {bottom: responsiveHeight(4)},
  muverCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '5%',
    paddingHorizontal: responsiveWidth(5),
  },

  muverName: {
    fontSize: responsiveFontSize(3),
    color: 'white',
    fontFamily: Fonts.bold,
    marginTop: responsiveHeight(3),
  },
  muverDetails: {
    fontSize: responsiveFontSize(2),
    color: 'white',
  },
  mainViewVenddor: {
    backgroundColor: Colors?.blackLight,
    width: responsiveWidth(100),
  },

  muverDetial: {
    flex: 1,
    alignSelf: 'center',
    marginTop: responsiveHeight(3),
  },
  textInput: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.regular,
    color: Colors.white,
  },
  row: {flexDirection: 'row', marginBottom: '2%'},
  rightText: {
    fontSize: responsiveFontSize(1.7),
    flex: 1,
    color: Colors?.white,
    fontFamily: Fonts.light,
  },
  button: {
    backgroundColor: Colors.primaryButton,
    width: '95%',
    alignSelf: 'center',
    marginBottom: '2.5%',
    bottom: responsiveHeight(1.2),
    ...BORDERRADIUS,
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  aboutText: {
    color: Colors?.white,
    fontSize: FONT_SIZE.medium,
    bottom: responsiveHeight(1),
    paddingLeft: responsiveWidth(1),
  },
  //Card

  recentReviews: {
    marginTop: responsiveHeight(7),
  },
  titleStyle: {
    backgroundColor: Colors?.blackLight,
  },

  textStyle: {
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.large,
  },

  mainViewVenddorDetailProfile: {
    backgroundColor: Colors?.blackLight,
    width: responsiveWidth(100),
  },
  //Card
});

export default MuverDetail;
