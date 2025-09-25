import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton} from '..';
import {MiddleText, SearchBar} from '..';
import {
  FONT_SIZE,
  ICON_SIZE,
  PipeLineFilterListSteps,
  PipeLineFilterList,
} from '../../Constants';
import {PinkTick, PipelineFiltr, Searchw} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
export interface Props {
  ClearTextPressed(): void;
  getData(
    type: any,
    id: any,
    searh: string,
    paginationFilter: any,
    allowCall: any
  ): void;
  isClear: any;
  searchValue?: any;
}
const PipeLineFilter: React.FC<Props> = ({
  ClearTextPressed,
  isClear,
  getData,
  searchValue,
}) => {
  const clearFilters = () => {
    const newArr = filterList.map((item, index) => {
      item.checked = false;
      return item;
    });
    setfilterList(newArr);

    ClearTextPressed();
  };
  const [isFiltered, setIsFiltered] = useState(true);

  const [filterText, setFilterText] = useState('');
  const [filterList, setfilterList] = useState(PipeLineFilterList);
  const [filterListSteps, setfilterListSteps] = useState(
    PipeLineFilterListSteps
  );

  const [selectedIndex, setselectedIndex] = useState(0);
  const [search, setSearch] = useState(false);
  useEffect(() => {
    if (filterText) {
      const timeoutId = setTimeout(
        () => getData?.('', '', filterText, '', true),
        300
      );
      return () => clearTimeout(timeoutId);
    } else {
      getData?.('', '', filterText, '', true);
    }
  }, [filterText]);

  useEffect(() => {
    if (searchValue) {
      setFilterText('');
    }
  }, [searchValue]);

  useEffect(() => {
    getData?.(
      'chronologicalsorting',
      filterList[selectedIndex].id,
      '',
      '',
      true
    );
  }, [selectedIndex]);

  const onChangeTextValue = (text) => {
    setFilterText(text);
  };

  const itemPressed = (selectedItem) => {
    const newArr = filterList.map((item, index) => {
      if (selectedItem.id === item.id) {
        item.checked = true;
      } else {
        item.checked = false;
      }
      return item;
    });
    setfilterList(newArr);
    getData?.(selectedItem.funnelId || selectedItem.value, '', '', '', true);
  };

  const listOfFilters = () => {
    return isClear
      ? null
      : filterList.map((item, index) => {
          return (
            <TouchableOpacity
              onPress={() => {
                itemPressed(item);
              }}
              style={styles.filteredstyle}>
              <item.Icon
                height={ICON_SIZE.m}
                width={ICON_SIZE.m}
                fill={item.checked ? Colors.primaryButtonLight : Colors.white}
              />
              <Text
                style={[
                  styles.textStyle,
                  {
                    color: item.checked
                      ? Colors.primaryButtonLight
                      : Colors.white,
                  },
                ]}>
                {item.title}
              </Text>
              {item.checked ? (
                <PinkTick
                  height={ICON_SIZE.s}
                  width={ICON_SIZE.s}
                  fill={Colors.primaryButton}
                  color={Colors.primaryButton}
                />
              ) : null}
            </TouchableOpacity>
          );
        });
  };

  const onPressNext = () => {
    if (selectedIndex <= filterListSteps.length) {
      setselectedIndex((p) => p + 1);
    }
  };
  /**
   * Function used to change filter according to the list
   */
  const onPressPrevious = () => {
    if (selectedIndex >= 0) {
      setselectedIndex((p) => p - 1);
    }
  };

  return (
    <View>
      {search ? (
        <View style={styles.container}>
          <SearchBar
            style={styles.searchBar}
            textInputStyle={styles.textInput}
            textInputContainer={styles.textInputContainer}
            value={filterText}
            withIcon
            onChangeText={onChangeTextValue}
            placeholder={'SEARCH...'}
          />
          <TouchableOpacity
            onPress={() => {
              setSearch(false);
            }}>
            <ArrowButton
              size={responsiveFontSize(4)}
              color={Colors.lightText}
              type={'left'}
            />
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => {
              setIsFiltered(true);
              setSearch(true);
            }}>
            <Searchw
              height={ICON_SIZE.l}
              width={ICON_SIZE.l}
              fill={Colors.white}
            />
          </TouchableOpacity>
          <View style={styles.arrowView}>
            {filterListSteps && filterListSteps[selectedIndex].id !== 0 && (
              <ArrowButton
                style={styles.arrowButtonWrapper}
                onPress={onPressPrevious}
                size={responsiveFontSize(4)}
                type={'left'}
                color={Colors.lightText}
              />
            )}
          </View>
          <View style={styles.nameStyle}>
            <Text numberOfLines={1} style={styles.vehicleName}>
              {filterListSteps && filterListSteps[selectedIndex].title}
            </Text>
          </View>
          <View style={styles.arrowView}>
            {filterListSteps && filterListSteps[selectedIndex].id !== 6 && (
              <ArrowButton
                onPress={onPressNext}
                style={styles.arrowButtonWrapper}
                size={responsiveFontSize(4)}
                type={'right'}
                color={Colors.lightText}
              />
            )}
          </View>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setIsFiltered(!isFiltered)}>
            <PipelineFiltr
              height={ICON_SIZE.l}
              width={ICON_SIZE.l}
              fill={Colors.black}
            />
          </TouchableOpacity>
        </View>
      )}
      <View
        style={{
          height: isFiltered ? 0 : responsiveHeight(90),
          backgroundColor: 'rgba(52, 52, 52, 0.5)',
        }}>
        {isFiltered ? null : (
          <View style={styles.bottomView}>
            <View style={styles.ViewFilteredPipeLine}>
              <MiddleText
                left
                isBold
                text={'FILTER BY'}
                style={styles.MiddleStyle}
              />
              <TouchableOpacity
                style={styles.clearButton}
                onPress={clearFilters}>
                <Text style={styles.clearText}>CLEAR</Text>
              </TouchableOpacity>
            </View>
            {listOfFilters()}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.tabbarColor,

    height: responsiveHeight(8),

    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  searchBar: {
    borderWidth: responsiveHeight(0.2),
    borderColor: Colors.grey,
    backgroundColor: Colors.skeletonBackground,
    width: responsiveWidth(88),
    height: responsiveFontSize(4.5),
    marginBottom: responsiveFontSize(2),
    borderRadius: responsiveFontSize(8),
  },
  textInput: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
  },
  textInputContainer: {
    flex: 1,
  },
  filterButton: {
    paddingHorizontal: '4.5%',
    marginTop: responsiveHeight(0.3),
  },
  nameStyle: {
    flex: 1,
  },
  bottomView: {
    backgroundColor: Colors.tabbarColor,
  },
  ViewFilteredPipeLine: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    alignSelf: 'center',
  },
  MiddleStyle: {
    marginLeft: responsiveWidth(8),
    fontSize: responsiveFontSize(1.45),
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
  },
  clearButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    color: 'white',
    marginRight: responsiveWidth(10),
    fontSize: responsiveFontSize(1.45),
    fontFamily: Fonts.bold,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
  arrowView: {
    height: responsiveFontSize(5),
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveFontSize(6),
  },
  arrowViewRight: {
    alignItems: 'flex-start',
  },
  arrowButtonWrapper: {
    height: responsiveFontSize(5),
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyle: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(5),
    marginRight: responsiveWidth(2),
    fontSize: FONT_SIZE.medium,
  },
  SearchBarStyle: {
    shadowColor: Colors.primary,
    borderRadius: 0,
    marginTop: 0,
    marginBottom: 0,
    width: responsiveWidth(100),
    backgroundColor: Colors.primary,
  },
  inputStyle: {
    fontSize: responsiveFontSize(1.65),
    fontFamily: Fonts.bold,
    width: responsiveWidth(90),
  },
  filteredstyle: {
    marginVertical: responsiveFontSize(1.5),
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: responsiveWidth(5),
    bottom: responsiveFontSize(1),
  },
  vehicleName: {
    color: Colors.white,
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: FONT_SIZE.small,
  },
});

const MemodFuncComponent = React.memo(PipeLineFilter);
export default MemodFuncComponent;
