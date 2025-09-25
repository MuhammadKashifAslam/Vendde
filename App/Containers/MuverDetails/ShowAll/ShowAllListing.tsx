import React, {useEffect, useRef, useState} from 'react';
import {FlatList, StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  FooterComponent,
  Header,
  ListingCard,
  ReviewsLoader,
} from '../../../Components';
import {FONT_SIZE, IOS} from '../../../Constants';
import {UserActions} from '../../../Constants/ActionNames';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {LISTPADDINGBOTTOM, STATUSBARHEIGHT} from '../../../Themes/Helpers';
import {cloneDeep} from '../../../Utilities';

export interface Props {
  closeModal(): void;
  title: string;
  list: any;
  listing: boolean;
  visible: boolean;
  data: any;
  backhandler(): void;
  MuverImage: any;
  navigation: any;
  alsoCloseMuverDetail(): void;
  reloadList?(): void;
  userId: any;
}

const ShowAllListing: React.FC<Props> = ({
  list,
  closeModal,
  title,
  data,
  MuverImage,
  navigation,
  reloadList,
  alsoCloseMuverDetail,
  userId,
}) => {
  const dispatch = useDispatch();
  const getMuverReviewByMember = useSelector(
    (state: IState) => state?.MuverReview?.getMuverReviewByMember
  );
  const getVenddorListingVehicle = useSelector(
    (state: IState) => state?.user?.getVenddorListingVehicle
  );
  const [payload, setPayload] = useState({});

  useEffect(() => {
    let listingPayload = {
      searchFilter: {
        userName: data?.userName && data?.userName,
      },
      pageNumber: 1,
      searchtext: '',
      pageSize: 4,
    };

    setPayload(listingPayload);
  }, [data]);

  const isListOnEnd = useRef(false);
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  const keyExtractor = (item, index) => index.toString();

  const onEndReached = ({distanceFromEnd}) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      getVenddorListingVehicle?.loading ||
      getVenddorListingVehicle?.paginationLoading ||
      getVenddorListingVehicle?.noMoreData
    )
      return;
    let applyThis = payload;

    applyThis.pageNumber = applyThis?.pageNumber + 1;
    dispatch(UserActions.getVenddorListingVehicleRequest(applyThis, true));
    setPayload(applyThis);
    isListOnEnd.current = true;
  };

  const onPressToGo = (item) => {
    closeModal();
    alsoCloseMuverDetail();
    navigation.navigate(ROUTE.ListingVehicleDetails, {
      data: {
        ...item,
      },
      from: ROUTE?.MUVERDETAILS,
    });
  };

  const renderListingItem = ({item}: any) => {
    return (
      <ListingCard
        reloadList={reloadList}
        From={ROUTE?.MUVERDETAILS}
        MuverImage={MuverImage}
        item={item}
        onPress={onPressToGo}
        userId={userId}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        onBackPress={closeModal}
        style={[IOS ? styles.header : styles?.AndroidHeader]}
        title={title}
        titleStyle={styles?.titleStyle}
      />
      <FlatList
        contentContainerStyle={styles.contentContainerStyle}
        showsVerticalScrollIndicator={true}
        data={list || []}
        keyExtractor={keyExtractor}
        renderItem={renderListingItem}
        onEndReached={onEndReached}
        onMomentumScrollBegin={onScrollBegin}
        onEndReachedThreshold={0.9}
        ListFooterComponent={
          <FooterComponent
            loading={getMuverReviewByMember?.loading}
            loaderComponent={
              <ReviewsLoader
                type={'ReviewCard'}
                containerStyle={styles.containerStyle}
                Length={5}
              />
            }
            haveNoMoreData={
              getMuverReviewByMember?.noMoreData && payload?.pageNumber > 1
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
    flex: 1,
    width: responsiveWidth(100),
    backgroundColor: Colors.primary,
  },
  title: {
    color: Colors.white,
    alignSelf: 'center',
    fontSize: responsiveFontSize(5),
    textTransform: 'uppercase',
  },

  header: {
    backgroundColor: Colors?.primary,
  },
  AndroidHeader: {
    backgroundColor: Colors?.primary,
    width: responsiveWidth(100),
    bottom: responsiveHeight(1),
  },
  containerStyle: {
    backgroundColor: Colors.transparent,
  },
  contentContainerStyle: {
    // width: '90%',
    alignSelf: 'center',
    paddingBottom: responsiveHeight(5),
    ...LISTPADDINGBOTTOM,
  },
  titleStyle: {
    fontSize: FONT_SIZE.x1Large,
    fontWeight: 'bold',
  },
});

export default ShowAllListing;
