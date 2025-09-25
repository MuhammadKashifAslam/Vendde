import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  EmptyScreenMessage,
  Modal,
  ReviewsLoader,
} from '../../../Components';
import {FONT_SIZE} from '../../../Constants';
import {MuverActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {Colors} from '../../../Themes';
import {BORDERRADIUS} from '../../../Themes/Helpers';
import {UserReviewType} from '../../../Utilities';
import ShowAll from '../ShowAll/ShowAll';
import ReviewRow from './ReviewRow';
export interface Props {
  data: any;
  muverName: any;
}

const RecentReviews: React.FC<Props> = ({data, muverName}) => {
  const [showAll, setshowAll] = useState(false);
  const [page, setPage] = useState(1);
  const [reviewByMember, setreviewByMember] = useState([]);
  const dispatch = useDispatch();
  const getVenddorReview = useSelector(
    (state: IState) => state.MuverReview.getVenddorReview
  );

  const closeModal = () => {
    setshowAll(false);
  };
  const setShowRecentReview = () => {
    setshowAll(true);
  };

  const clearData = () => {
    dispatch(MuverActions.getVenddorReviewSuccess(null));
  };

  useEffect(() => {
    let payLoad = {
      pageNumber: 1,
      pageSize: 8,
      searchFilter: {
        userName: data,
        userReviewType: UserReviewType?.RecievedReviews,
      },
    };
    setPage(1);
    if (data) {
      dispatch(MuverActions.getVenddorReviewRequest(payLoad, false));
    }

    return clearData;
  }, [data]);

  useEffect(() => {
    if (getVenddorReview?.data) {
      setreviewByMember(getVenddorReview?.data);
    }
  }, [getVenddorReview?.data]);

  const keyExtractor = (item, index) => index.toString();
  const renderItem = ({item}: any) => {
    return <ReviewRow item={item} showAllDetails />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.container}>
        {getVenddorReview?.loading ? (
          <View style={styles.reviewLoaderStyle}>
            <ReviewsLoader Length={3} />
          </View>
        ) : (
          <>
            <FlatList
              showsVerticalScrollIndicator={false}
              style={{bottom: responsiveHeight(2)}}
              data={reviewByMember.slice(0, 3) || []}
              keyExtractor={keyExtractor}
              renderItem={renderItem}
              ListEmptyComponent={
                <EmptyScreenMessage
                  textWraperStyle={styles.reviewToMember}
                  detailsStyle={styles?.headingStyle}
                  message={{
                    details:
                      getVenddorReview?.data?.length === 0
                        ? `${muverName} haven’t yet been reviewed`
                        : null,
                  }}
                />
              }
            />
            {getVenddorReview?.data && getVenddorReview?.totalItems > 3 && (
              <Button
                style={styles.button}
                title={`See all ${getVenddorReview?.totalItems} reviews`}
                titleStyle={styles.buttonTitle}
                onPress={setShowRecentReview}
              />
            )}
          </>
        )}
      </View>
      <Modal closeModal={closeModal} visible={showAll}>
        <ShowAll
          data={data ? data : null}
          visible={showAll}
          title={`${muverName ? muverName + "'s " : ''}Reviews`}
          closeModal={closeModal}
        />
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  button: {
    backgroundColor: Colors?.whiteWithLowOpacity,
    alignSelf: 'center',
    padding: responsiveFontSize(1.2),
    height: responsiveHeight(6),
    marginTop: '8%',
    width: '100%',
    ...BORDERRADIUS,
  },
  buttonTitle: {
    textTransform: 'none',
    fontSize: FONT_SIZE.small,
  },
  reviewLoaderStyle: {bottom: responsiveHeight(4)},

  reviewToMember: {},
  headingStyle: {
    color: Colors?.white,
    alignSelf: 'flex-start',
    textAlign: 'left',
  },
});

export default RecentReviews;
