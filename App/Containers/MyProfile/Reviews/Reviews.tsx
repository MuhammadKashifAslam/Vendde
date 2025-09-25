import React, {useEffect, useRef, useState, useCallback} from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useFocusEffect} from '@react-navigation/native';
import {EventRegister} from 'react-native-event-listeners';

import {useDispatch, useSelector} from 'react-redux';
import {
  EditReview,
  EmptyScreenMessage,
  FooterComponent,
  Loader,
  Modal,
  ReviewsLoader,
} from '../../../Components';
import {FONT_SIZE, Toast_Types} from '../../../Constants';
import {MuverActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {RecievedReviews, SendReviews} from '../../../Images/SVGIcons/SvgIcons';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {globalStylesTextTab, LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {catchError, UserReviewType} from '../../../Utilities';
import ReviewsCard from './ReviewsCard';
import {useRecieveListner} from '../../../CustomHooks';
import {EventNames} from '../../../Constants/Enumerations';

const size = responsiveFontSize(3);

export interface Props {}

const TabButton = ({title, text, selected, onPress}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.tabButton, selected ? styles.selectedTab : null]}>
      <Text style={globalStylesTextTab.title}>{title}</Text>
      <Text style={globalStylesTextTab.title}>{' ' + text}</Text>
    </TouchableOpacity>
  );
};

const Reviews: React.FC<Props> = ({}) => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state.user.user);
  const internet = useSelector((state: IState) => state.user.internet);
  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );
  const getUserReviews = useSelector(
    (state: IState) => state.MuverReview.getUserReviews
  );
  const addEditReviews = useSelector(
    (state: IState) => state.MuverReview.addEditReviews
  );
  const receivedReviews = useSelector(
    (state: IState) => state.MuverReview.receivedReviews
  );

  const [selected, setselected] = useState(0);
  const [refresh, setrefresh] = useState(false);
  const [modalVisible, setmodalVisible] = useState(false);
  const [isMoreDate, setIsMoreDate] = useState(false);
  const [fromUserReview, setFromUserReview] = useState([]);
  const [receivedReview, setreceivedReview] = useState([]);
  const isDataChanged = useRef(false);
  const [isBackButtonPressed, setIsBackButtonPressed] = useState(false);
  const isListOnEnd = useRef(false);

  const [payload, setPayload] = useState({});

  const closeModal = () => {
    setmodalVisible(false);
    setIsBackButtonPressed(false);
  };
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

  const reviewToModalEdit = useRef({});

  const keyExtractor = (item, index) => index.toString();
  const ref = useRef(null);

  const changeView = () => {
    if (ref.current) {
      ref.current.scrollToOffset({y: 0, animated: true});
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  const renderItem = ({item}: any) => {
    return (
      <ReviewsCard
        item={item}
        onPress={onPressToOpenEditModal}
        user={user?.roleId}
        selected={selected}
      />
    );
  };

  useEffect(() => {
    let payload = {
      pageNumber: 1,
      pageSize: 10,
      fromUserId: selected === 0 ? user?.userId : null,
      toUserId: selected === 1 ? user?.userId : null,
      userReviewType:
        selected === 0
          ? UserReviewType?.ReviewsByMe
          : UserReviewType?.RecievedReviews,
    };
    setPayload(payload);
    if (selected === 0 && fromUserReview?.length === 0) {
      dispatch(MuverActions.getUserReviewsRequest(payload));
    } else if (selected === 1 && receivedReview?.length === 0) {
      dispatch(MuverActions.receivedReviewsRequest(payload));
    }
  }, [selected]);
  useEffect(() => {
    if (selected === 0) {
      setFromUserReview(getUserReviews?.data);
    } else {
      setreceivedReview(receivedReviews?.data);
    }
  }, [getUserReviews?.data, receivedReviews?.data]);

  const onRefresh = () => {
    payload.pageNumber = 1;
    setIsMoreDate(false);
    if (selected === 0) {
      dispatch(MuverActions.getUserReviewsRequest(payload, false));
    } else {
      dispatch(MuverActions.receivedReviewsRequest(payload, false));
    }
  };
  const getChecked = () => {
    return (
      receivedReviews?.loading ||
      getUserReviews?.loading ||
      addEditReviews?.loading
    );
  };
  const onEndReached = ({distanceFromEnd}) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      getUserReviews?.loading ||
      receivedReviews?.loading ||
      receivedReviews?.paginationLoading ||
      receivedReviews?.noMoreData ||
      getUserReviews?.paginationLoading ||
      getUserReviews?.noMoreData
    )
      return;

    payload.pageNumber = payload.pageNumber + 1;

    dispatch(MuverActions.getUserReviewsRequest(payload, true));
    isListOnEnd.current = true;
  };

  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  const onPressToOpenEditModal = (item) => {
    reviewToModalEdit.current = item;
    let data = {
      UserToId: item?.user?.userId,
      reviewType: 2,
    };
    setreviewData({...reviewData, ...data});
    setmodalVisible(true);
  };
  const closeEditReviewModal = () => {
    setreviewData(null);
    setmodalVisible(false);
  };
  const onChangeData = (data) => {
    isDataChanged.current = true;
    setreviewData({...reviewData, ...data});
  };

  const backhandler = () => {
    setIsBackButtonPressed(true);
  };

  const onChangeStateBackHandler = () => {
    setIsBackButtonPressed(false);
  };

  const onSaveChanges = (change) => {
    if (!change) {
      closeEditReviewModal();
    } else {
      if (reviewData?.Comments && reviewData.rating) {
        payload.pageNumber = 1;
        let payload2 = {
          data: reviewData,
          muverAppliedFilters: muverAppliedFilters,
          MuverReviewGivenByMember: payload,
        };
        dispatch(MuverActions.addEditReviewsRequest(payload2));
        closeEditReviewModal();
      } else {
        catchError('Please first add reviews', Toast_Types.info);
      }
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TabButton
          title={'Sent'}
          text={
            getUserReviews?.totalItems ? `(${getUserReviews?.totalItems})` : ''
          }
          selected={selected === 0}
          onPress={() => {
            setselected(0);
          }}
        />

        <TabButton
          title={'Received'}
          text={
            receivedReviews?.totalItems
              ? `(${receivedReviews?.totalItems})`
              : ''
          }
          selected={selected === 1}
          onPress={() => {
            setselected(1);
          }}
        />
      </View>
      {selected === 1 ? (
        getChecked() && !receivedReviews?.data ? (
          <ReviewsLoader
            Length={3}
            type={'ReviewCard'}
            containerStyle={styles.containerStyle}
          />
        ) : (
          <FlatList
            refreshControl={
              <RefreshControl
                tintColor={Colors.white}
                colors={[Colors.white]}
                progressBackgroundColor={Colors.tabBarColor}
                refreshing={refresh}
                onRefresh={onRefresh}
              />
            }
            style={styles?.flatListStyle}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.5}
            onMomentumScrollBegin={onScrollBegin}
            contentContainerStyle={LISTPADDINGBOTTOM}
            showsVerticalScrollIndicator={false}
            data={receivedReview}
            extraData={receivedReview}
            keyExtractor={keyExtractor}
            renderItem={renderItem}
            ListEmptyComponent={
              <EmptyScreenMessage
                textWraperStyle={styles.reviewToMember}
                message={
                  !internet
                    ? EMPTY_List_MESSAGE.NO_INTERNET_ACCESS
                    : {
                        details:
                          receivedReview?.length === 0 &&
                          !receivedReviews?.loading
                            ? 'You haven’t yet been reviewed'
                            : null,
                      }
                }
              />
            }
            ListFooterComponent={
              getUserReviews?.paginationLoading && <Loader loading={true} />
            }
          />
        )
      ) : getChecked() ? (
        <ReviewsLoader
          Length={3}
          type={'ReviewCard'}
          containerStyle={styles.containerStyle}
        />
      ) : (
        <FlatList
          ref={ref}
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              progressBackgroundColor={Colors.tabBarColor}
              refreshing={refresh}
              onRefresh={onRefresh}
            />
          }
          style={styles?.flatListStyle}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.1}
          onMomentumScrollBegin={onScrollBegin}
          contentContainerStyle={LISTPADDINGBOTTOM}
          showsVerticalScrollIndicator={false}
          data={fromUserReview}
          keyExtractor={keyExtractor}
          extraData={fromUserReview}
          renderItem={renderItem}
          ListFooterComponent={
            <FooterComponent
              loading={getUserReviews?.paginationLoading}
              loaderComponent={
                <ReviewsLoader
                  type={'ReviewCard'}
                  containerStyle={styles.containerStyle}
                  Length={5}
                />
              }
              haveNoMoreData={getUserReviews?.noMoreData}
              lessItemThanPageSize={isMoreDate}
            />
          }
          ListEmptyComponent={
            <EmptyScreenMessage
              detailsStyle={styles.reviewStyle}
              message={{
                details:
                  fromUserReview?.length === 0 && !getUserReviews?.loading
                    ? 'You haven’t yet been reviewed'
                    : null,
              }}
            />
          }
        />
      )}

      <Modal
        visible={modalVisible}
        closeModal={closeModal}
        backhandler={backhandler}>
        <EditReview
          closeModal={closeModal}
          item={reviewToModalEdit.current}
          reviewData={reviewData}
          onChangeData={onChangeData}
          onSaveChanges={onSaveChanges}
          userRole={user?.roleId}
          selected={selected}
          isBackButtonPressed={isBackButtonPressed}
          onChangeStateBackHandler={onChangeStateBackHandler}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tabButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '50%',
    height: responsiveHeight(7),
  },
  reviewStyle: {
    marginTop: responsiveHeight(30),
  },
  selectedTab: {
    borderBottomColor: Colors.primaryButton,
    borderBottomWidth: responsiveHeight(0.4),
  },
  reviewToMember: {
    marginTop: responsiveHeight(30),
  },
  containerStyle: {
    marginTop: responsiveHeight(2),
  },
  title: {
    color: Colors?.white,
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
  },
  flatListStyle: {
    marginTop: responsiveHeight(3),
  },
});

export default Reviews;
