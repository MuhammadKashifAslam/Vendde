import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';

import {
  AnimatedHeader,
  ArrowButton,
  EmptyScreenMessage,
  FooterComponent,
  ListingCard,
  Loader,
  MarketPlaceOptions,
  Modal,
} from '../../../Components';
import MarketPlaceLoader from '../../../Components/Loader/MarketPlaceLoader';
import {IOS, navigation} from '../../../Constants';
import {
  ChatActions,
  FunnelActions,
  VehicleActions,
} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
import {EventNames} from '../../../Constants/Enumerations';
import {ChatContext} from '../../../Context';
import {useRecieveListner} from '../../../CustomHooks';
import {IState} from '../../../Models';
import {ROUTE} from '../../../Navigation/RouteNames';
import {Colors} from '../../../Themes';
import {ELEVATION, LISTPADDINGBOTTOM} from '../../../Themes/Helpers';
import {cloneDeep, keyExtractor} from '../../../Utilities';
import ListingsFilters from '../../Filters/ListingFilters';

const HEADER_HEIGHT = responsiveHeight(8.5);
const getItemLayout = (data, index) => ({
  length: responsiveHeight(44),
  offset: responsiveHeight(43) * index,
  index,
});
const Listings = ({loader, From}) => {
  const ChatContextState: any = useContext(ChatContext);

  const firstTime = useRef(true);
  const flatlistRef = useRef<FlatList>();

  const [filterModal, setfilterModal] = useState(false);
  const [selectedListingFilters, setselectedListingFilters] = useState([]);
  const isListOnEnd = useRef(false);
  const [searchText, setSearchText] = useState('');
  const [search, setSearch] = useState(false);
  const dispatch = useDispatch();
  const marketPlaceListing = useSelector(
    (state: IState) => state.vehicle.marketPlaceListing
  );
  const userId = useSelector((state: IState) => state?.user?.user?.userId);
  const appliedFilters = useSelector(
    (state: IState) => state.vehicle.appliedFilters
  );
  const reloadMarketPlace = useSelector(
    (state: IState) => state.vehicle.reloadMarketPlace
  );
  const toggleFavorite = useSelector(
    (state: IState) => state.vehicle.toggleFavorite
  );
  const filtersPayLoad = useSelector(
    (state: IState) => state.vehicle.filtersPayLoad
  );
  const [onTopReached, setonTopReached] = useState(true);
  const [scrollAnim] = useState(new Animated.Value(0));
  const [offsetAnim] = useState(new Animated.Value(0));
  const [pullRefresh, setPullRefresh] = useState(false);
  const initiateChat = useSelector(
    (state: IState) => state?.chat?.initiateChat
  );
  const closeFilterModal = () => {
    setfilterModal(false);
  };
  const openFilterModal = () => {
    setfilterModal(true);
  };
  const onSearchPressed = (text) => {
    setSearchText(text);
  };
  const onListItemPressed = useCallback((item) => {
    dispatch(VehicleActions.getMarketPlaceDetailByGarageIdSuccess([]));
    navigation.navigate(ROUTE.ListingVehicleDetails, {
      data: {
        ...item,
        ///TODO:
        isAttachCarFaxReport: true,
      },
      from: From,
    });
    dispatch(
      FunnelActions.setVehicleForTrade({
        ...item,
        ///TODO:
        isAttachCarFaxReport: true,
      })
    );
  }, []);

  const renderItem = ({item, index}: any) => {
    return (
      <ListingCard
        index={index}
        key={item?.id}
        item={item}
        From={From}
        userId={userId}
        onPress={onListItemPressed}
      />
    );
  };

  const getChatToken = () => {
    const payload = {
      userId: userId,
      param: null,
    };
    dispatch(ChatActions.initiateChatRequest(payload));
  };

  useEffect(() => {
    getData();
  }, [toggleFavorite, reloadMarketPlace]);
  useEffect(() => {
    getChatToken();
  }, [userId]);
  // useEffect(() => {
  //   if (firstTime.current) {
  //     firstTime.current = false;
  //   } else {
  //     ChatContextState.getChatClient();
  //   }
  // }, [initiateChat?.token]);

  const changeView = () => {
    if (flatlistRef.current) {
      setonTopReached(false);
      flatlistRef.current.scrollToOffset({
        offset: -HEADER_HEIGHT,
        animated: true,
      });
    }
  };

  const useRecieve = useRecieveListner(changeView, EventNames?.scrollToTop);

  const onRefresh = () => {
    setSearch(true);
    setPullRefresh(true);

    getData();
  };

  const getData = () => {
    let applyThis = cloneDeep(filtersPayLoad);
    applyThis.filters.pageNumber = 1;
    setselectedListingFilters([]);

    dispatch(VehicleActions.getMarketPlaceListingRequest(applyThis));
  };
  const getChecked = () => {
    return (
      marketPlaceListing?.loading &&
      (marketPlaceListing?.data === null ||
        marketPlaceListing?.data?.length === 0)
    );
  };
  const onEndReached = ({distanceFromEnd, distancefromTop}) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      marketPlaceListing?.loading ||
      marketPlaceListing?.paginationLoading ||
      marketPlaceListing?.noMoreData
    )
      return;

    let applyThis = cloneDeep(appliedFilters);
    applyThis.filters.pageNumber = applyThis.filters.pageNumber + 1;
    applyThis.filters.searchFilter = searchText;
    dispatch(VehicleActions.getMarketPlaceListingRequest(applyThis, true));
    isListOnEnd.current = true;
  };

  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };
  const onPressToTop = () => {
    // flatlistRef.current.scrollToIndex({ // kashif commit this one because on Ios it not scroll to fully top
    //   animated: true,
    //   index: 0,
    // });
    if (flatlistRef.current) {
      setonTopReached(false);
      flatlistRef.current.scrollToOffset({
        offset: -HEADER_HEIGHT,
        animated: true,
      });
    }
    // getData();
    setonTopReached(false);
  };
  const onScrollEnd = (e) => {
    let isReachedToTop = e.nativeEvent.contentOffset.y;
    if (isReachedToTop < 2000 && appliedFilters?.filters?.pageNumber > 1) {
      setonTopReached(false);
    }
    if (isReachedToTop > 2000) {
      setonTopReached(true);
    }
  };

  const onApplyListingFilters = (list) => {
    setselectedListingFilters(list);
    //getData();
  };

  return (
    <View style={styles.container}>
      <AnimatedHeader
        From={From}
        offsetAnim={offsetAnim}
        scrollAnim={scrollAnim}>
        <MarketPlaceOptions
          onFilterPressed={openFilterModal}
          onSearchPressed={onSearchPressed}
          type={'Listing'}
          search={search}
          setSearch={setSearch}
        />
      </AnimatedHeader>
      {getChecked() ? (
        <Loader loading={true} />
      ) : (
        <Animated.FlatList
          ref={flatlistRef}
          contentInset={{top: HEADER_HEIGHT}}
          contentOffset={{y: -HEADER_HEIGHT}}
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
          onMomentumScrollEnd={onScrollEnd}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.9}
          getItemLayout={getItemLayout}
          onMomentumScrollBegin={onScrollBegin}
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              style={styles?.checkIndex}
              progressViewOffset={HEADER_HEIGHT}
              refreshing={marketPlaceListing?.loading}
              onRefresh={onRefresh}
            />
          }
          contentContainerStyle={
            marketPlaceListing?.data && marketPlaceListing?.data?.length
              ? styles?.searchMarketPlace
              : styles.contentContainer
          }
          showsVerticalScrollIndicator={false}
          data={marketPlaceListing?.data}
          keyExtractor={keyExtractor}
          renderItem={renderItem}
          ListEmptyComponent={
            loader ? null : (
              <EmptyScreenMessage message={EMPTY_List_MESSAGE.NO_DATA} />
            )
          }
          ListFooterComponent={
            <FooterComponent
              loading={marketPlaceListing?.paginationLoading}
              loaderComponent={<MarketPlaceLoader />}
              haveNoMoreData={marketPlaceListing?.noMoreData}
              lessItemThanPageSize={appliedFilters?.filters?.pageNumber > 1}
              dataSize={marketPlaceListing?.data?.length}
            />
          }
        />
      )}
      {appliedFilters?.filters?.pageNumber > 1 && onTopReached && (
        <View style={styles.animatedView}>
          <TouchableOpacity style={styles.addButton} onPress={onPressToTop}>
            <ArrowButton
              type={'up'}
              size={responsiveFontSize(4)}
              color={Colors.white}
            />
          </TouchableOpacity>
        </View>
      )}

      <Modal
        statusBarTranslucent
        visible={filterModal}
        closeModal={closeFilterModal}>
        <ListingsFilters
          isMuver={false}
          closeModal={closeFilterModal}
          marketPlaceFilters={selectedListingFilters}
          setselectedListingFilters={setselectedListingFilters}
          onApplyFilter={onApplyListingFilters}
          From={From}
          navigation={navigation}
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
  contentContainer: {
    paddingHorizontal: '5%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  animatedView: {
    position: 'absolute',
    alignSelf: 'flex-end',
    bottom: responsiveFontSize(2),
    right: responsiveFontSize(2),
    height: responsiveFontSize(6),
    width: responsiveFontSize(6),
  },
  addButton: {
    height: responsiveFontSize(6),
    width: responsiveFontSize(6),
    borderRadius: responsiveFontSize(6) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...ELEVATION,
    backgroundColor: Colors.primaryButton,
  },

  searchMarketPlace: {
    ...LISTPADDINGBOTTOM,
    ...(!IOS ? {paddingTop: responsiveHeight(10)} : null),
    ...(!IOS ? {paddingTop: responsiveHeight(10)} : null),
  },
  checkIndex: {},
});

export default Listings;
