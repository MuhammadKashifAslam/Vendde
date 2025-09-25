import React, {useEffect, useRef, useState} from 'react';
import {Animated, RefreshControl, StyleSheet, View} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {useDispatch} from 'react-redux';
import {AnimatedHeader, FooterComponent, PipeLineFilter} from '../';
import {IOS, PIPELINE} from '../../Constants';
import {PipeLineActions} from '../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../Constants/EmptyListMessages';
import {Colors} from '../../Themes';
import {LISTPADDINGBOTTOM} from '../../Themes/Helpers';
import {cloneDeep, keyExtractor} from '../../Utilities';
import EmptyScreenMessage from '../EmptyListMessage/EmptyListMessage';
import MuvologistPipelineLineLoader from '../Loader/MuvologistPipelineLineLoader';

const HEADER_HEIGHT = responsiveHeight(10);
export interface Props {
  renderItem: any;
  tab: any;
  data: any;
}
const OverView: React.FC<Props> = ({renderItem, tab, data}) => {
  const [scrollAnim] = useState(new Animated.Value(0));
  const [offsetAnim] = useState(new Animated.Value(0));
  const [isFiltered, setIsFiltered] = useState(true);
  const [isClear, setIsClear] = useState(false);
  const [search, setSearch] = useState('');
  const [searchValue, setSearchValue] = useState(false);
  const isListOnEnd = useRef(false);
  const page = useRef(1);
  const dispatch = useDispatch();
  const incr = useRef(true);

  const getData = (
    type: string | number,
    id: string | number,
    searh = '',
    paginationFilter: string | number,
    allowCall: any
  ) => {
    searh && setSearch(searh);
    if (incr.current || allowCall) {
      incr.current = false;
      let typen = type;
      typen = typeof type === 'number' ? 'FunnelType' : type;
      id = typeof type === 'number' ? type : id;
      let filter = {
        pageNumber: 1,
        pageSize: 1000,
        searchFilter: {
          endDate: null,
          filterType: tab,
          sortActive: typen,
          sortDirection: id ? id : 'desc',
          startDate: null,
          userType: 0,
          wildSearch: searh,
        },
      };
      if (tab === PIPELINE.VENDEEPOOLTAB) {
        dispatch(
          PipeLineActions.pipeLineVendeeOverviewRequest(
            paginationFilter || filter,
            paginationFilter
          )
        );
      }
      if (tab === PIPELINE.MEMBERTAB) {
        dispatch(
          PipeLineActions.pipeLineMemberOverviewRequest(
            paginationFilter || filter,
            paginationFilter
          )
        );
      }
      if (tab === PIPELINE.VENDORTAB) {
        dispatch(
          PipeLineActions.pipeLineVendorOverviewRequest(
            paginationFilter || filter,
            paginationFilter
          )
        );
      }
      if (tab === PIPELINE.MUVER) {
        dispatch(
          PipeLineActions.pipeLineOverViewRequest(
            paginationFilter || filter,
            paginationFilter
          )
        );
      }
    }
  };
  useEffect(() => {
    getDefaultData();
  }, []);

  const getDefaultData = () => {
    incr.current = true;
    getData('LASTCOM', '', '', '', '');
  };

  /**
   * Function used for pull to refresh data
   */
  const onRefresh = () => {
    setSearch('');
    setSearchValue(true);
    page.current = 1;
    getDefaultData();
  };

  /**
   * Function used to clear filters
   */
  const clearFilters = () => {
    setIsFiltered(!isFiltered);
    if (isClear === true) {
      setIsClear(false);
    } else {
      setIsClear(false);
    }
    getDefaultData();
  };

  const onEndReached = (distanceFromEnd: any) => {
    if (
      distanceFromEnd <= 0 ||
      data?.loading ||
      data?.paginationLoading ||
      data?.noMoreData ||
      true
    ) {
      return;
    }

    let newdata = cloneDeep(data);
    // incr.current = true;
    page.current = page.current + 1;
    newdata.payload.pageNumber = page.current;
    newdata.payload.searchFilter.wildSearch = search;
    //  getData('', '', search ? search : '', newdata.payload);
    isListOnEnd.current = true;
  };

  /**
   * Check for scroll to Start
   */
  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };

  ///////////MAIN RENDER//////////////
  return (
    <View style={styles.containerItem}>
      <AnimatedHeader scrollAnim={scrollAnim} offsetAnim={offsetAnim}>
        <PipeLineFilter
          ClearTextPressed={clearFilters}
          isClear={isClear}
          getData={getData}
          searchValue={searchValue}
        />
      </AnimatedHeader>
      {data?.loading ? (
        <MuvologistPipelineLineLoader items={5} />
      ) : (
        <Animated.FlatList
          style={IOS && {paddingTop: responsiveHeight(7)}}
          onMomentumScrollBegin={onScrollBegin}
          onEndReachedThreshold={0.9}
          onEndReached={onEndReached}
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
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              tintColor={Colors.white}
              colors={[Colors.white]}
              refreshing={data?.loading}
              onRefresh={onRefresh}
              progressViewOffset={HEADER_HEIGHT}
            />
          }
          contentContainerStyle={
            data?.data && data?.data.length
              ? styles?.searchMarketPlace
              : styles.contentContainer
          }
          data={data?.data}
          ListEmptyComponent={
            <EmptyScreenMessage message={EMPTY_List_MESSAGE.NO_DATA} />
          }
          ListFooterComponent={
            <FooterComponent
              loading={data?.paginationLoading}
              loaderComponent={<MuvologistPipelineLineLoader items={2} />}
              haveNoMoreData={data?.noMoreData}
              lessItemThanPageSize={data?.payload?.pageNumber > 1}
              dataSize={data?.data?.length}
            />
          }
          keyExtractor={keyExtractor}
          renderItem={renderItem}
        />
      )}
    </View>
  );
};

export default OverView;
const styles = StyleSheet.create({
  containerItem: {
    flex: 1,
    backgroundColor: Colors.primaryLight,
  },
  contentContainer: {
    paddingHorizontal: '5%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchMarketPlace: {
    ...LISTPADDINGBOTTOM,
    ...(!IOS ? {paddingTop: responsiveHeight(8)} : null),
  },
});
