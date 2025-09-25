import {cloneDeep, keyExtractor} from '../../../Utilities';
import React, {useEffect, useRef, useState} from 'react';
import {FlatList, RefreshControl, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  EmptyScreenMessage,
  FooterComponent,
  Header,
  Loader,
  TextInput,
  SearchBar,
} from '../../../Components';
import MarketPlaceLoader from '../../../Components/Loader/MuvologistPipelineLineLoader';
import {FONT_SIZE} from '../../../Constants';
import {VehicleActions} from '../../../Constants/ActionNames';
import {EMPTY_List_MESSAGE} from '../../../Constants/EmptyListMessages';
// eslint-disable-next-line
import {IState} from '../../../Models';
import {Colors, Fonts} from '../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../../Themes/Helpers';
import {catchError} from '../../../Utilities';
import MuverCard from './MuverCard';
import {Searchw} from '../../../Images/SVGIcons/SvgIcons';
import {ROUTE} from '../../../Navigation/RouteNames';
export interface Props {
  closeModal?(): void;
  GoToBack?(): void;
  // navigation: any;
  onSelectMuver?(muver: any): void;
  from?: any;
  data?: any;
}
const SearchMuver: React.FC<Props> = ({
  onSelectMuver,
  GoToBack,
  from,
  data,
}) => {
  const internet = useSelector((state: IState) => state.user.internet);
  const marketPlaceMuvers = useSelector(
    (state: IState) => state.vehicle.marketPlaceMuvers
  );
  const filtersPayLoad = useSelector(
    (state: IState) => state.vehicle.filtersPayLoad
  );
  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );
  const dispatch = useDispatch();
  const isListOnEnd = useRef(false);
  const [search, setSearch] = useState('');
  const onEndReached = ({distanceFromEnd}: any) => {
    if (
      distanceFromEnd <= 0 ||
      isListOnEnd.current ||
      marketPlaceMuvers?.loading ||
      marketPlaceMuvers?.paginationLoading ||
      marketPlaceMuvers?.noMoreData
    )
      return;
    let applyThis = cloneDeep(muverAppliedFilters);
    applyThis.filters.pageNumber = applyThis?.filters?.pageNumber + 1;
    applyThis.filters.searchFilter = search;
    dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThis, true));
    isListOnEnd.current = true;
  };
  const onRefresh = () => {
    let applyThis = cloneDeep(muverAppliedFilters);
    applyThis.filters.pageNumber = 1;
    setSearch('');
    dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThis, false));
  };

  const onScrollBegin = () => {
    isListOnEnd.current = false;
  };
  const renderItem = ({item}: any) => {
    return (
      <MuverCard
        ratingType={'Rate'}
        onPress={onSelectMuver}
        item={item}
        from={'Muver'}
      />
    );
  };

  const searchVendor = (text: any) => {
    setSearch(text);
    let payLoad = cloneDeep(muverAppliedFilters);
    if (text?.replace(/^\s+|\s+$/g, '') === '') {
      payLoad.filters.searchFilter = '';
      dispatch(VehicleActions.getMarketPlaceMuversRequest(payLoad));
    }
  };
  const searchAllVenddor = (text: any) => {
    let payLoad = cloneDeep(muverAppliedFilters);
    if (search?.replace(/^\s+|\s+$/g, '') === '') {
      dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    } else {
      payLoad.filters.searchFilter = search?.replace(/^\s+|\s+$/g, '');
      dispatch(VehicleActions.getMarketPlaceMuversRequest(payLoad));
    }
  };
  useEffect(() => {
    if (internet) {
      let applyThis = cloneDeep(muverAppliedFilters);
      applyThis.filters.pageNumber = 1;
      dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThis, false));
    } else {
      catchError(EMPTY_List_MESSAGE.NO_INTERNET_ACCESS.heading);
    }
  }, []);
  useEffect(() => {
    if (search) {
      const timeoutId = setTimeout(() => searchAllVenddor(search), 300);
      return () => clearTimeout(timeoutId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <View style={styles.container}>
      <Header
        onBackPress={GoToBack}
        style={[
          styles.header,
          from === ROUTE?.ValuationStep2Confirmation
            ? styles?.headerStyle
            : null,
        ]}
        translucent
        title={
          from === ROUTE?.ValuationStep2Confirmation
            ? 'Consign'
            : 'Find a Venddor'
        }
        isNestedTitle={
          from === ROUTE?.ValuationStep2Confirmation
            ? data?.year + ' ' + data?.makeName + ' ' + data?.modelName
            : ''
        }
      />

      <AvoideKeyBoard>
        {!marketPlaceMuvers?.data ? (
          <Loader loading={marketPlaceMuvers?.loading} />
        ) : (
          <FlatList
            contentContainerStyle={LISTPADDINGBOTTOM}
            ListHeaderComponent={
              <>
                <Text style={[styles.text, styles.text1]}>
                  To list a vehicle on the marketplace, you need to be matched
                  with a Venddor. Let’s get that fixed!
                </Text>

                <SearchBar
                  style={styles.searchBar}
                  textInputContainer={styles.textInputContainer}
                  textInputStyle={styles.textInput}
                  value={search}
                  withIcon
                  onChangeText={searchVendor}
                  placeholderTextColor={Colors?.placeholderColor}
                  placeholder={'Search Venddor by name'}
                />
              </>
            }
            showsVerticalScrollIndicator={false}
            data={marketPlaceMuvers?.data}
            refreshControl={
              <RefreshControl
                tintColor={Colors.white}
                colors={[Colors.white]}
                progressBackgroundColor={Colors.tabBarColor}
                refreshing={marketPlaceMuvers?.loading}
                onRefresh={onRefresh}
              />
            }
            ListEmptyComponent={
              <EmptyScreenMessage
                textWraperStyle={styles.textWrapperStyle}
                message={{
                  details:
                    marketPlaceMuvers?.data?.length === 0
                      ? `${search} Venddor not found.`
                      : null,
                }}
              />
            }
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.1}
            onMomentumScrollBegin={onScrollBegin}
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
      </AvoideKeyBoard>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
    width: responsiveWidth(100),
  },
  textInputContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: Colors.transparent,
    marginLeft: responsiveWidth(1),
  },
  textWrapperStyle: {
    marginTop: responsiveHeight(20),
  },
  searchBar: {
    width: '90%',
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    height: responsiveHeight(7),
    ...BORDERRADIUSNew,
    borderWidth: responsiveFontSize(0.06),
    borderColor: Colors.primaryBorderColor,
    backgroundColor: Colors?.transparent,
    marginTop: 0,
    marginBottom: responsiveHeight(4),
  },
  textInput: {
    color: Colors.darkText,
  },

  text: {
    textAlign: 'center',
    color: Colors.white,
    width: '90%',
    alignSelf: 'center',
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.medium,
  },
  headerStyle: {
    backgroundColor: '#242227',
    paddingVertical: responsiveHeight(1),
  },

  text1: {
    marginVertical: '7%',
  },

  textInputView: {
    width: '90%',
    alignSelf: 'center',
    marginVertical: responsiveHeight(2),
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: responsiveFontSize(0.1),
    borderColor: Colors.primaryBorderColor,
    ...BORDERRADIUSNew,
  },
});

export default SearchMuver;
