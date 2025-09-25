import React, {useEffect, useState} from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {ICON_SIZE, PlaceHolders} from '../../Constants';
import {FilterIcon} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import VehicleActions from '../../Redux/VehicleRedux';
import {Colors} from '../../Themes';
import {ELEVATION} from '../../Themes/Helpers';
import {cloneDeep} from '../../Utilities';
import SearchBar from '../SearchBar/SearchBar';
export interface Props {
  onSearchPressed?(text: any): void;
  onFilterPressed?(): void;
  type?: 'Muver' | 'Listing';
  search?: Boolean;
  setSearch?: any;
}

const MarketPlaceOptions: React.FC<Props> = ({
  onFilterPressed,
  type,
  onSearchPressed,
  search,
  setSearch,
}) => {
  const [searchValue, setsearchValue] = useState('');
  const [searchText, setSearchText] = useState('');
  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );
  const filtersPayLoad = useSelector(
    (state: IState) => state.vehicle.filtersPayLoad
  );
  const dispatch = useDispatch();
  const handleOnChange = (text) => {
    setsearchValue(text);
    if (type === 'Listing') {
      onListingSearch(text);
      onSearchPressed(text);
    } else {
      onMuverSearch(text);
    }
  };

  useEffect(() => {
    if (search) {
      setSearchText('');
      setsearchValue('');
      setSearch(false);
    }
  }, [search]);

  useEffect(() => {
    if (setSearchText) {
      setsearchValue('');
    }
  }, [setSearchText]);

  useEffect(() => {
    if (searchText) {
      const timeoutId = setTimeout(
        () => (type === 'Listing' ? searchComplete() : muverSearchComplete()),
        200
      );
      return () => clearTimeout(timeoutId);
    }
  }, [searchText]);
  const onMuverSearch = (text) => {
    setSearchText(text);

    let payLoad = cloneDeep(muverAppliedFilters);
    if (text?.replace(/^\s+|\s+$/g, '') === '') {
      payLoad.filters.searchFilter = '';
      dispatch(VehicleActions.getMarketPlaceMuversRequest(payLoad));
    }
  };
  const muverSearchComplete = () => {
    let payLoad = cloneDeep(muverAppliedFilters);
    if (searchText?.replace(/^\s+|\s+$/g, '') === '') {
      dispatch(VehicleActions.getMarketPlaceMuversRequest(payLoad));
    } else {
      payLoad.filters.searchFilter = searchText?.replace(/^\s+|\s+$/g, '');
      dispatch(VehicleActions.getMarketPlaceMuversRequest(payLoad));
    }
  };

  const onListingSearch = async (text) => {
    setSearchText(text);
    let payLoad = cloneDeep(filtersPayLoad);
    if (text?.replace(/^\s+|\s+$/g, '') === '') {
      dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    }
  };
  const searchComplete = () => {
    // Keyboard.dismiss();
    let payLoad = cloneDeep(filtersPayLoad);
    if (searchText?.replace(/^\s+|\s+$/g, '') === '') {
      dispatch(VehicleActions.getMarketPlaceListingRequest(payLoad));
    } else {
      payLoad.filters.searchFilter = searchText?.replace(/^\s+|\s+$/g, '');
      dispatch(VehicleActions.getMarketPlaceListingSearchRequest(payLoad));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles?.mainView}>
        <SearchBar
          style={styles.searchBar}
          textInputContainer={styles.textInputContainer}
          textInputStyle={styles.textInput}
          value={searchValue}
          withIcon
          onChangeText={handleOnChange}
          placeholderTextColor={Colors?.placeholderColor}
          placeholder={
            type === 'Listing'
              ? PlaceHolders.searchVehicle
              : PlaceHolders?.searchMember
          }
        />

        <TouchableOpacity style={styles.filterButton} onPress={onFilterPressed}>
          <FilterIcon
            fill={Colors.white}
            height={responsiveFontSize(2.5)}
            width={responsiveFontSize(2.5)}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
  },

  searchBar: {
    width: '80%',
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    height: '100%',
    backgroundColor: Colors.transparent,
    marginTop: 0,
    marginBottom: 0,
  },

  textInputContainer: {
    flex: 1,
  },
  textInput: {
    color: Colors.darkText,
  },

  mainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',

    height: responsiveHeight(7),
    ...ELEVATION,
    backgroundColor: Colors.searchbarBackground,
  },
  filterButton: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: '5%',
    height: '100%',
  },
});

export default MarketPlaceOptions;
