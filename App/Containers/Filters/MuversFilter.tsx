import {cloneDeep} from '../../Utilities';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddVehiclePicker,
  Button,
  GradientButton,
  Header,
  Loader,
  ToggleButton,
} from '../../Components';
import {UserActions, VehicleActions} from '../../Constants/ActionNames';
import {CloseEye, Eye} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts, Images} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  styleGlobels,
} from '../../Themes/Helpers';
import {LOCATION_FILTER, PICKER_TITLES} from '../../Utilities';
import {CheckBoxList, Location} from './FiltersComponents';
import SelectedFilterSlider from './SelectedFilterSlider/SelectedFilterSlider';
import {IState} from '../../Models';
import {FONT_SIZE} from '../../Constants';

const MuverFilters = ({
  closeModal,
  onApplyFilter,
  marketPlaceFilters,
  setselectedMuverFilters,
}) => {
  const dispatch = useDispatch();
  const muverFilterPayLoad = useSelector(
    (state: IState) => state.vehicle.muverFilterPayLoad
  );
  const addAlertsRequest = useSelector(
    (state: IState) => state.user.addAlertsRequest
  );

  const muverAppliedFilters = useSelector(
    (state: IState) => state.vehicle.muverAppliedFilters
  );

  const [search, setsearch] = useState('');
  const [radius, setradius] = useState('');
  const [openAllPicker, setopenAllPicker] = useState(false);
  const [selectedFiltersMuvers, setselectedFiltersMuvers] = useState([]);
  const [defaultValue, setDefaultValue] = useState(0);
  const [locationLimit, setlocationLimit] = useState([
    {
      id: 0,
      name: 'Limit radius to Province',
      checked: false,
    },
    {
      id: 1,
      name: 'Expand Nationwide',
      checked: true,
    },
  ]);
  const [starRating, setstarRating] = useState([
    {
      id: 4,
      name: '5 Stars rating only',
      checked: false,
    },
  ]);

  const [languages, setlanguages] = useState([
    {
      id: 0,
      name: 'English',
      checked: false,
    },
    {
      id: 1,
      name: 'FRENCH',
      checked: false,
    },
    // {
    //   id: 2,
    //   name: 'ESPAÑOL',
    //   checked: false,
    // },
  ]);

  const [quiz, setquiz] = useState([
    {
      id: 0,
      name: 'Do not include quiz results in search',
      checked: false,
    },
  ]);

  const keyExtractor = (item, index) => index.toString();

  const findList = (data) => {
    let list;
    let setList;
    let alsoMatchValue = false;

    if (data.title === PICKER_TITLES.STAR_RATING) {
      list = starRating;
      setList = setstarRating;
    } else if (data.title === PICKER_TITLES.Language) {
      list = languages;
      setList = setlanguages;
    } else if (data.title === PICKER_TITLES.QUIZ_RESULTS) {
      list = quiz;
      setList = setquiz;
    }
    if (data.title === LOCATION_FILTER.LIMIT_LOCATION) {
      list = locationLimit;
      setList = setlocationLimit;
    }

    return {
      list,
      setList,
      alsoMatchValue,
    };
  };

  useEffect(() => {
    let filters = cloneDeep(marketPlaceFilters);
    if (filters.length > 0) {
      for (const data of filters) {
        if (LOCATION_FILTER.RADIUS === data?.title) {
          setradius(data?.item?.name);
        } else if (LOCATION_FILTER.search === data?.title) {
          setsearch(data?.item?.name);
        } else if (data?.item?.name === 'Limit Radius To Province') {
          locationLimit[0].checked = true;
          locationLimit[1].checked = false;
        } else {
          checkPreSelectedFilters(data);
        }
      }
      setselectedFiltersMuvers(marketPlaceFilters);
    }
    // else {
    //   changeSelectedFilters(LOCATION_FILTER.LIMIT_LOCATION, locationLimit[1]);
    // }
  }, []);

  const findAndUpdateList = (data, clearAll) => {
    let found = findList(data);
    let list = found?.list;
    let setList = found.setList;
    let alsoMatchValue = found?.alsoMatchValue;

    if (list) {
      const newArr = list.map((item) => {
        if (alsoMatchValue) {
          if (item?.data) {
            const newSubList = item?.data.map((item) => {
              if (item?.name === data?.item.name) {
                item.checked = false;
              }

              return item;
            });
            item.data = newSubList;
          } else {
            if (item?.id === data?.item?.id) {
              item.checked = false;
            }
          }
        } else {
          if (clearAll) {
            if (item?.name === data?.item?.name) {
              item.checked = false;
            }
          } else {
            item.checked = false;
          }
        }

        return item;
      });

      setList([...newArr]);
    }
  };
  const renderselectedFiltersItem = ({item: data, index: dataIndex}: any) => {
    const onselectedFiltersPress = () => {
      findAndUpdateList(data, false);

      const filteredList = selectedFiltersMuvers?.filter((item, index) => {
        return index !== dataIndex;
      });

      setselectedFiltersMuvers(filteredList);
    };

    return (
      <Button
        onPress={onselectedFiltersPress}
        style={styles.selectedFilterbutton}
        title={data?.item?.name}
        type={'rowButton'}
        titleStyle={styles.selectedFilterbuttonText}
        iconStyle={styles.filterButtonCloseIconStyle}
        icon={Images.close}
      />
    );
  };

  const changeSelectedFilters = (title, value, alsoMatchValue) => {
    //alsoMatch will decide to check nestedList or not like body
    let newValue = {
      title: title,
      item: value,
    };
    let valueChanged = false;

    const newArr = selectedFiltersMuvers.map((item) => {
      if (alsoMatchValue) {
        if (item?.item?.name === value?.name) {
          valueChanged = true;
        }
      } else {
        if (item?.title === title) {
          item.item = value;
          valueChanged = true;
        }
      }

      return item;
    });
    if (valueChanged) {
      if (title === 'Search') {
        if (!newValue?.item?.name) {
          const filteredList = selectedFiltersMuvers?.filter((item, index) => {
            return item?.title !== 'Search';
          });
          setselectedFiltersMuvers([...filteredList]);
        } else {
          const filteredList = selectedFiltersMuvers?.filter((item, index) => {
            return item?.title !== 'Radius';
          });

          setselectedFiltersMuvers([...filteredList]);
        }
      } else if (title === 'LimitLocation') {
        if (selectedFiltersMuvers?.length >= 1) {
          const filteredList = selectedFiltersMuvers?.filter((item, index) => {
            return item?.title === 'LimitLocation';
          });
          setselectedFiltersMuvers([...filteredList]);
        }
      } else {
        setselectedFiltersMuvers([...newArr]);
      }
    } else {
      if (
        newValue?.item?.name === 'Limit radius to province' ||
        newValue?.item?.name === radius
      ) {
        if (selectedFiltersMuvers?.length >= 1) {
          selectedFiltersMuvers.splice(0, 1, newValue);
        } else {
          setselectedFiltersMuvers([...selectedFiltersMuvers, newValue]);
        }
      } else {
        setselectedFiltersMuvers([...selectedFiltersMuvers, newValue]);
      }
    }
  };

  const onRemove = (title, value) => {
    const newArr = selectedFiltersMuvers?.filter((item) => {
      if (item?.title === title) {
        if (item?.item?.name === value?.name) {
          return false;
        }
      }

      return true;
    });

    setselectedFiltersMuvers([...newArr]);
  };

  const onApply = () => {
    onApplyFilter(selectedFiltersMuvers);
    let applyThisFilter = makeSelectedFilterObject(
      cloneDeep(muverAppliedFilters)
    );
    dispatch(VehicleActions.getMarketPlaceMuversRequest(applyThisFilter));
    dispatch(VehicleActions.applyMuverFilters(applyThisFilter));

    closeModal();
  };

  const makeSelectedFilterObject = (applyThisFilter) => {
    applyThisFilter.filters.language = null;
    // applyThisFilter.filters.language = [];
    selectedFiltersMuvers.forEach((item) => {
      if (item.title === LOCATION_FILTER.search) {
        applyThisFilter.filters.locationFilter.location = item?.item?.name;
        applyThisFilter.filters.locationFilter.range = 0;
        applyThisFilter.filters.locationFilter.limitProvince = false;
        applyThisFilter.filters.filterType = 28;

        return;
      }

      if (item.title === LOCATION_FILTER.RADIUS) {
        applyThisFilter.filters.locationFilter.range = item?.item?.name;
        applyThisFilter.filters.filterType = 28;
        return;
      }

      if (item.title === LOCATION_FILTER.LIMIT_LOCATION) {
        if (item.item.id === 0) {
          applyThisFilter.filters.locationFilter.limitProvince = true;
          applyThisFilter.filters.locationFilter.nationWide = false;
          applyThisFilter.filters.filterType = 28;
          applyThisFilter.filters.locationFilter.range = 0;
        } else {
          applyThisFilter.filters.locationFilter.limitProvince = false;
          applyThisFilter.filters.locationFilter.nationWide = true;
          applyThisFilter.filters.filterType = 28;
        }

        return;
      }

      if (item.title === PICKER_TITLES.STAR_RATING) {
        applyThisFilter.filters.rating = item?.item?.id + 1;
        return;
      }

      if (item.title === PICKER_TITLES.Language) {
        if (!applyThisFilter?.filters?.language) {
          applyThisFilter.filters.language = [];
        }
        applyThisFilter.filters.language.push(item?.item?.id + 1);
        return;
      }
      if (item.title === PICKER_TITLES.QUIZ_RESULTS) {
        applyThisFilter.filters.quiz = true;
        return;
      }
    });
    return applyThisFilter;
  };

  const onclearAllPressed = () => {
    setDefaultValue(0);
    selectedFiltersMuvers.forEach((selectedItem) => {
      findAndUpdateList(selectedItem, true);
    });
    setselectedMuverFilters && setselectedMuverFilters([]);

    setradius('');
    setsearch('');
    dispatch(VehicleActions.getMarketPlaceMuversRequest(muverFilterPayLoad));
    dispatch(VehicleActions.applyMuverFilters(muverFilterPayLoad));
    closeModal();
  };

  const checkPreSelectedFilters = (data) => {
    let found = findList(data);
    let list = found?.list;
    let setList = found?.setList;

    if (list) {
      const newArr = list.map((item) => {
        if (item.name === data?.item?.name) {
          item.checked = true;
        }

        return item;
      });

      setList([...newArr]);
    } else {
    }
  };

  const onGetAlertPressed = () => {
    let applyThisFilter = makeSelectedFilterObject(
      cloneDeep(muverAppliedFilters)
    );

    dispatch(UserActions.addAlertsRequest(applyThisFilter.filters));
  };

  const filters = () => {
    return (
      <View style={styles?.styleSheet}>
        <TouchableOpacity
          style={styles.getAlertButton}
          onPress={onGetAlertPressed}>
          {/* <Image
            style={styles.bellIcon}
            resizeMethod={'scale'}
            resizeMode={'stretch'}
            source={Images.bell}
          /> */}

          <Text style={styles.alertText}>Get Alerts</Text>
        </TouchableOpacity>

        <FlatList
          style={styles.flatList}
          showsVerticalScrollIndicator={false}
          data={selectedFiltersMuvers}
          numColumns={4}
          columnWrapperStyle={styles.columnWrapperStyle}
          keyExtractor={keyExtractor}
          renderItem={renderselectedFiltersItem}
        />

        <GradientButton
          color={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.1)']}
          title={'Clear all'}
          onPress={onclearAllPressed}
          titleStyle={styles?.buttonTitle}
          style={styles.clearAll}
        />
      </View>
    );
  };

  const getLength = () => {
    let length = 0;
    length = selectedFiltersMuvers?.length;
    return length;
  };

  const onEyePressed = () => {
    setopenAllPicker((p) => !p);
  };

  return (
    <View style={styles.container}>
      <Loader fullScreen loading={addAlertsRequest?.loading} />

      <Header
        style={styles?.header}
        titleStyle={styles?.headerTextStyle}
        title={'Filters'}
        type={'Setting_Header'}
        onBackPress={closeModal}
        rightComponent={
          <ToggleButton
            size={responsiveFontSize(2.4)}
            onPress={onEyePressed}
            FirstIcon={Eye}
            SecondIcon={CloseEye}
          />
        }
      />

      <ScrollView
        disableScrollViewPanResponder={true}
        contentContainerStyle={{paddingBottom: responsiveHeight(10)}}
        keyboardShouldPersistTaps={'handled'}>
        <View style={styles.inScroll}>
          <AddVehiclePicker
            delay={100}
            style={styles?.filterHeader}
            openPicker={openAllPicker}
            title={PICKER_TITLES.LOCATION}
            type={'FilterPicker'}
            component={
              <Location
                locationLimit={locationLimit}
                setlocationLimit={setlocationLimit}
                searchValue={search}
                radiusValue={radius}
                onSearchTextChange={(value) => {
                  let data = {
                    id: 0,
                    name: value,
                  };
                  changeSelectedFilters(LOCATION_FILTER.search, data);
                  setsearch(value);
                  locationLimit[1].checked = true;
                  locationLimit[0].checked = false;
                }}
                onRadiusChange={(low, high) => {
                  let data = {
                    id: 0,
                    name: high,
                  };

                  changeSelectedFilters(LOCATION_FILTER.RADIUS, data);
                  setradius(high);
                }}
                onRemove={(item) => {
                  onRemove(LOCATION_FILTER.LIMIT_LOCATION, item);
                }}
                onCheckBoxValueChange={(value) => {
                  changeSelectedFilters(LOCATION_FILTER.LIMIT_LOCATION, value);
                }}
              />
            }
          />

          <AddVehiclePicker
            delay={200 * 2}
            style={styles?.FilterStyle}
            openPicker={openAllPicker}
            title={PICKER_TITLES.STAR_RATING}
            type={'FilterPicker'}
            component={
              <CheckBoxList
                list={starRating}
                rating
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.STAR_RATING, item);
                }}
                setlist={setstarRating}
                onSelect={(value) => {
                  changeSelectedFilters(PICKER_TITLES.STAR_RATING, value);
                }}
                style={[styleGlobels?.container, {paddingHorizontal: '4.5%'}]}
              />
            }
          />

          <AddVehiclePicker
            delay={200 * 3}
            style={styles?.FilterStyle}
            openPicker={openAllPicker}
            title={PICKER_TITLES.Language}
            type={'FilterPicker'}
            component={
              <CheckBoxList
                list={languages}
                allowMultiple
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.Language, item);
                }}
                setlist={setlanguages}
                onSelect={(value) => {
                  changeSelectedFilters(PICKER_TITLES.Language, value, true);
                }}
                style={[styleGlobels?.container, {paddingHorizontal: '4.5%'}]}
                labelStyle={styles?.labelStyle}
              />
            }
          />

          {/* <AddVehiclePicker
            delay={200 * 3}
            style={styles?.FilterStyle}
            openPicker={openAllPicker}
            title={PICKER_TITLES.QUIZ_RESULTS}
            type={'FilterPicker'}
            component={
              <CheckBoxList
                onRemove={(item) => {
                  onRemove(PICKER_TITLES.QUIZ_RESULTS, item);
                }}
                list={quiz}
                setlist={setquiz}
                onSelect={(value) => {
                  changeSelectedFilters(PICKER_TITLES.QUIZ_RESULTS, value);
                }}
              />
            }
          /> */}
        </View>
      </ScrollView>

      {getLength() ? (
        <SelectedFilterSlider
          onGetAlertPressed={onGetAlertPressed}
          onClearAllPressed={onclearAllPressed}
          component={filters()}
        />
      ) : null}
      <View style={styles?.filterView}>
        <GradientButton
          style={styles.applyFilterButton}
          title={`Apply filters ${getLength() > 0 ? `(${getLength()})` : ''}`}
          onPress={onApply}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: Colors.blackLight,
    paddingBottom: responsiveHeight(2),
  },
  filterView: {
    paddingVertical: responsiveHeight(2),
    backgroundColor: Colors?.garageRow,
  },
  clearAll: {
    alignSelf: 'center',
    paddingVertical: responsiveFontSize(2),
    width: responsiveWidth(92),
    marginBottom: responsiveHeight(1),
    ...BORDERRADIUSNew,
  },
  applyFilterButton: {
    backgroundColor: Colors.primaryBorderColor,
    width: '92%',
    alignSelf: 'center',
    ...BORDERRADIUSNew,
  },

  flatList: {
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  columnWrapperStyle: {flexWrap: 'wrap', flex: 1},

  selectedFilterbutton: {
    borderColor: Colors.dimWhite,
    backgroundColor: 'rgba(255,255,255,0.1)',
    margin: '0.8%',
    height: responsiveHeight(5.5),
    paddingHorizontal: responsiveWidth(3),
    ...BORDERRADIUSNew,
    color: Colors?.white,
  },

  selectedFilterbuttonText: {
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts?.regular,
  },
  filterButtonCloseIconStyle: {
    marginLeft: '4%',
    height: responsiveHeight(1.2),
    width: responsiveWidth(2),
  },
  //
  getAlertButton: {
    flexDirection: 'row',
    paddingBottom: '5%',
    marginTop: responsiveFontSize(2),
    alignSelf: 'center',
  },
  FilterStyle: {
    height: responsiveHeight(6),
  },
  bellIcon: {height: responsiveFontSize(4), width: responsiveFontSize(4)},
  alertText: {
    fontSize: FONT_SIZE?.x1Large,
    fontFamily: Fonts.bold,
    color: Colors.white,
    textTransform: 'capitalize',
    alignSelf: 'center',
  },
  buttonTitle: {
    textTransform: 'none',
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.bold,
  },
  filterHeader: {
    height: responsiveHeight(6),
    marginTop: responsiveHeight(0.1),
  },
  headerTextStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
  },
  header: {
    backgroundColor: Colors?.settingHeader,
  },
  inScroll: {
    paddingVertical: responsiveHeight(2),
  },
  styleSheet: {
    flex: 1,
    backgroundColor: Colors?.garageRow,
  },
  labelStyle: {
    textTransform: 'capitalize',
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
  },
});

export default MuverFilters;
