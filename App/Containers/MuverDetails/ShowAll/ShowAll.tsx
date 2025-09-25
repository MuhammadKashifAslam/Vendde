import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {FooterComponent, Header, ReviewsLoader} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {MuverActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {cloneDeep, UserReviewType} from '../../../Utilities';
import ReviewRow from '../RecentReviews/ReviewRow';

export interface Props {
  closeModal(): void;
  title: string;
  list: any;
  listing: boolean;
  visible: boolean;
  data: any;
  backhandler(): void;
}

const ShowAll: React.FC<Props> = ({closeModal, title, data}) => {
  const [reviewByMember, setreviewByMember] = useState([]);
  const [page, setPage] = useState(0);
  const [isMoreDate, setIsMoreDate] = useState(false);
  const [payload, setPayload] = useState({});
  const isListOnEnd = useRef(false);
  const dispatch = useDispatch();

  const recentReviews = useSelector(
    (state: IState) => state.MuverReview.recentReviews
  );
  const getVenddorReview = useSelector(
    (state: IState) => state.MuverReview.getVenddorReview
  );

  useEffect(() => {
    let Reviewpayload = {
      pageNumber: 1,
      pageSize: 8,
      searchFilter: {
        userName: data,
        userReviewType: UserReviewType?.RecievedReviews,
      },
    };
    setPayload(Reviewpayload);
    setPage(1);
    if (data) {
      dispatch(MuverActions.getVenddorReviewRequest(Reviewpayload, false));
    }
  }, []);

  useEffect(() => {
    if (getVenddorReview?.data) {
      setreviewByMember(getVenddorReview?.data);
    } else {
      setreviewByMember([null]);
    }
  }, [getVenddorReview?.data]);

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}: any) => {
    return <ReviewRow showAllDetails item={item} />;
  };
  const onEndReached = ({distanceFromEnd}) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      getVenddorReview?.loading ||
      getVenddorReview?.paginationLoading ||
      getVenddorReview?.noMoreData
    )
      return;

    let applyThis = cloneDeep(payload);

    applyThis.pageNumber = applyThis?.pageNumber + 1;

    dispatch(MuverActions.getVenddorReviewRequest(applyThis, true));
    isListOnEnd.current = true;
    if (applyThis?.pageNumber > 1) {
      setTimeout(() => {
        setIsMoreDate(true);
      }, 1000);
    }

    setPayload(applyThis);
  };

  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  return (
    <View style={styles.container}>
      <Header
        iconStyle={styles?.iconStyle}
        onBackPress={closeModal}
        style={styles.header}
        title={title}
        titleStyle={styles?.titleStyle}
        type={'Venddor'}
      />
      <FlatList
        onEndReached={onEndReached}
        onEndReachedThreshold={0.1}
        onMomentumScrollBegin={onScrollBegin}
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={true}
        data={reviewByMember || []}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListFooterComponent={
          <FooterComponent
            loading={recentReviews?.loading}
            loaderComponent={
              <ReviewsLoader
                type={'ReviewCard'}
                containerStyle={styles.containerStyle}
                Length={5}
              />
            }
            haveNoMoreData={
              getVenddorReview?.noMoreData && payload?.pageNumber > 1
            }
          />
        }
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    height: '100%',
    backgroundColor: Colors.blackLight,
  },
  title: {
    color: Colors.white,
    alignSelf: 'center',
    fontSize: responsiveFontSize(2.2),
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    bottom: responsiveHeight(2),
  },
  iconStyle: {
    bottom: responsiveHeight(1),
    width: responsiveWidth(10),
    alignSelf: 'flex-start',
  },
  containerStyle: {
    bottom: responsiveHeight(5),
    backgroundColor: Colors.transparent,
  },
  contentContainerStyle: {
    width: '90%',
    alignSelf: 'center',
    ...LISTPADDINGBOTTOM,
  },
  header: {
    backgroundColor: Colors?.blackLight,
    fontSize: FONT_SIZE.x2Large,
    alignItems: 'center',
  },
  titleStyle: {
    fontSize: FONT_SIZE.x1Large,
    fontFamily: Fonts.bold,
    alignSelf: 'center',
    alignItems: 'center',
    textAlign: 'center',
    width: responsiveWidth(83),
    marginLeft: responsiveWidth(2),
    bottom: responsiveHeight(1),
  },
});

export default ShowAll;
