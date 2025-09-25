import {cloneDeep, keyExtractor} from '../../../Utilities';
import React, {useEffect, useRef, useState, useCallback} from 'react';
import {Animated, RefreshControl, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AnimatedHeader,
  EmptyScreenMessage,
  Loader,
  MarketPlaceOptions,
  Modal,
} from '../../../Components';
import FooterComponent from '../../../Components/FooterComponent/FooterComponent';
import MarketPlaceLoader from '../../../Components/Loader/MarketPlaceLoader';
import {IOS, navigation} from '../../../Constants';
import {
  FunnelActions,
  MuverActions,
  UserActions,
  VehicleActions,
} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {catchError} from '../../../Utilities';
import MuverFilters from '../../Filters/MuversFilter';
import MuverDetail from '../../MuverDetails/MuverDetails';
import MuverCard from '../../MyProfile/Info/MuverCard';
import {useFocusEffect} from '@react-navigation/native';
import {EventRegister} from 'react-native-event-listeners';
import {useRecieveListner} from '../../../CustomHooks';
import {EventNames} from '../../../Constants/Enumerations';
import {IState} from '../../../Models';

const HEADER_HEIGHT = responsiveHeight(8.5);
const Muvers = ({loader}) => {
  const dispatch = useDispatch();
  const isListOnEnd = useRef(false);
  const ref = useRef(null);
  const internet = useSelector((state: IState) => state.user.internet);
  const user = useSelector((state: IState) => state.user.user);

  const marketPlaceMuvers = useSelector(
    (state: IState) => state.vehicle.marketPlaceMuvers
  );

  const muverFilterPayLoad = useSelector(
    (state: IState) => state.vehicle.muverFilterPayLoad
  );

  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );

  const [muverModal, setmuverModal] = useState(false);
  const [modalData, setmodalData] = useState(false);
  const [filterModal, setfilterModal] = useState(false);
  const [selectedMuverFilters, setselectedMuverFilters] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState(false);
  const closeMuverModal = () => {
    dispatch(MuverActions.getMuverReviewByMemberSuccess([]));
    setmuverModal(false);
  };
  const [scrollAnim] = useState(new Animated.Value(0));
  const [offsetAnim] = useState(new Animated.Value(0));

  const changeView = () => {
    if (ref?.current) {
      ref?.current?.scrollToOffset({
        offset: -HEADER_HEIGHT,
        animated: true,
      });
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  const renderItem = ({item}: any) => {
    const openMuverModal = () => {
      setmuverModal(true);
      setmodalData(item);
    };
    return (
      <MuverCard
        ratingType={'Rate'}
        item={item}
        onPress={openMuverModal}
        from={'Muver'}
      />
    );
  };

  const closeFilterModal = () => {
    setfilterModal(false);
  };
  const openFilterModal = () => {
    setfilterModal(true);
  };

  useEffect(() => {
    dispatch(UserActions.userdetailRequest());
    getData();
  }, []);

  const getData = () => {
    if (internet) {
      let applyThis = cloneDeep(muverFilterPayLoad);
      applyThis.filters.pageNumber = 1;
      dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThis, false));
    } else {
      catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
    }
  };

  const onRefresh = () => {
    setSearch(true);
    setSearchText('');
    getData();
  };

  const getChecked = () => {
    return (
      marketPlaceMuvers?.loading &&
      (marketPlaceMuvers?.data === null ||
        marketPlaceMuvers?.data?.length === 0)
    );
  };
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  const onConnectWithMuver = (muverData) => {
    dispatch(UserActions.connectMuverRequest(muverData));
    let newData = {
      IGT: false,
    };
    dispatch(FunnelActions.setIGotThisRedux(newData));
  };

  const onEndReached = ({distanceFromEnd}) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      marketPlaceMuvers?.loading ||
      marketPlaceMuvers?.paginationLoading ||
      marketPlaceMuvers?.noMoreData
    )
      return;
    let applyThis = cloneDeep(muverAppliedFilters);

    applyThis.filters.pageNumber = applyThis.filters.pageNumber + 1;
    applyThis.filters.searchFilter = searchText;
    dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThis, true));
    isListOnEnd.current = true;
  };

  const onApplyMuverFilters = (list) => {
    setselectedMuverFilters(list);
  };
  const onSearchPressed = (text) => {
    setSearchText(text);
  };

  return (
    <View style={styles.container}>
      {/* <Loader loading={connectMuver.loading} fullScreen /> */}
      {/* || initiateChat.loading */}
      <AnimatedHeader
        From={'Muver'}
        offsetAnim={offsetAnim}
        scrollAnim={scrollAnim}>
        <MarketPlaceOptions
          onFilterPressed={openFilterModal}
          onSearchPressed={onSearchPressed}
          type={'Muver'}
          search={search}
          setSearch={setSearch}
        />
      </AnimatedHeader>
      {getChecked() ? (
        <Loader loading={true} />
      ) : (
        <Animated.FlatList
          ref={ref}
          style={styles?.contentContainerTop}
          contentInset={{top: HEADER_HEIGHT}}
          contentOffset={{y: -HEADER_HEIGHT}}
          onEndReached={onEndReached}
          onMomentumScrollBegin={onScrollBegin}
          onEndReachedThreshold={0.9}
          initialNumToRender={10}
          onScroll={Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {y: scrollAnim},
                },
              },
            ],
            {useNativeDriver: true}
          )}
          contentContainerStyle={
            marketPlaceMuvers?.data && marketPlaceMuvers?.data?.length
              ? [LISTPADDINGBOTTOM, styles.contentContainerTop]
              : styles.contentContainer
          }
          // onEndReached={onEndReached}
          // onEndReachedThreshold={0.1}
          // onMomentumScrollBegin={onScrollBegin}

          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              refreshing={marketPlaceMuvers?.loading}
              onRefresh={onRefresh}
            />
          }
          showsVerticalScrollIndicator={false}
          data={marketPlaceMuvers?.data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListEmptyComponent={
            !loader && (
              <EmptyScreenMessage
                message={
                  !internet
                    ? EMPTY_List_MESSAGE.NO_INTERNET_ACCESS
                    : EMPTY_List_MESSAGE.NO_DATA
                }
              />
            )
          }
          ListFooterComponent={
            <FooterComponent
              loading={marketPlaceMuvers?.paginationLoading}
              loaderComponent={<MarketPlaceLoader />}
              haveNoMoreData={marketPlaceMuvers?.noMoreData}
              lessItemThanPageSize={muverAppliedFilters?.pageNumber > 1}
              dataSize={marketPlaceMuvers?.data?.length}
            />
          }
        />
      )}
      <Modal closeModal={closeMuverModal} visible={muverModal}>
        <MuverDetail
          from={false}
          isModal
          muverDetails={modalData}
          connectMuver={user?.connectedMuver}
          closeModal={closeMuverModal}
          onConnectWithMuver={onConnectWithMuver}
          navigation={navigation}
          from={ROUTE.MARKETPLACE}
        />
      </Modal>
      <Modal
        statusBarTranslucent
        visible={filterModal}
        closeModal={closeFilterModal}>
        <MuverFilters
          closeModal={closeFilterModal}
          marketPlaceFilters={selectedMuverFilters}
          setselectedMuverFilters={setselectedMuverFilters}
          onApplyFilter={onApplyMuverFilters}
        />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  contentContainerTop: {
    ...(!IOS ? {paddingTop: '10%'} : null),
  },
  contentContainer: {
    paddingHorizontal: '5%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    height: responsiveHeight(10),
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 10000,
  },
});

export default Muvers;
