import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CheckBoxList} from '../..';
import {SearchBar, TextInput} from '../../../../../Components';
import {FONT_SIZE} from '../../../../../Constants';
import {Colors, Fonts} from '../../../../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  styleGlobels,
} from '../../../../../Themes/Helpers';
import PriceRange from '../../Price/PriceRange';

export interface Props {
  onSearchTextChange(value: any): void;
  onRadiusChange(value: any, value2: any): void;
  onCheckBoxValueChange(value: any): void;
  locationLimit: any;
  onRemove(item: any): void;
  setlocationLimit(value: any): any;
  searchValue: string;
  radiusValue: number;
}

const Location: React.FC<Props> = ({
  onCheckBoxValueChange,
  onRadiusChange,
  onSearchTextChange,
  locationLimit,
  setlocationLimit,
  onRemove,
  searchValue,
  radiusValue,
}) => {
  return (
    <View style={styleGlobels?.container}>
      <View style={styles.searchWrapper}>
        {/* <Text style={styles.searchText}>Search</Text> */}

        <SearchBar
          style={styles.searchBar}
          textInputContainer={styles.textInputContainer}
          textInputStyle={styles.textInput}
          value={searchValue}
          withIcon
          onChangeText={onSearchTextChange}
          placeholderTextColor={Colors?.placeholderColor}
          placeholder={'Search'}
        />
      </View>
      <PriceRange
        isAddPlusWithMax
        disabled={
          locationLimit[1]?.checked && searchValue === '' ? false : true
        }
        disableRange={true}
        topViewStyle={styles.sliderTopStyle}
        label={'Radius in kms'}
        min={0}
        defaultValue={searchValue !== '' ? 0 : radiusValue}
        max={1000}
        includeLastValue
        commaSeperatedTextInput
        labelDataType={'Number'}
        labelType={'only Extreme'}
        size={responsiveFontSize(2)}
        onValueChange={onRadiusChange}
        unSelectedRailColor={Colors?.blackLight}
        textInputStyle={styles?.textInputStyle}
        labelStyle={styles?.labelmainStyle}
      />

      <CheckBoxList
        isNotChecked={true}
        style={styles.checkBoxList}
        list={locationLimit}
        setlist={setlocationLimit}
        onRemove={onRemove}
        onSelect={(value) => {
          onCheckBoxValueChange(value);
        }}
        labelStyle={styles?.labelStyle}
      />

      {/* <View style={styles.checkBoxWrapper}>
        <CheckBox
          checked={false}
          title={'Limit radius to province'}
          
        />

        <CheckBox
          checked={false}
          title={'EXPAND TO NATIONWIDE'}
          
        />
      </View> */}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  slider: {
    paddingHorizontal: '10%',
  },
  sliderTopStyle: {
    paddingHorizontal: '4%',
  },
  labelStyle: {
    fontSize: FONT_SIZE?.medium,
    fontFamily: Fonts?.regular,
    textTransform: 'none',
  },
  labelmainStyle: {
    textTransform: 'none',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '94%',
    alignSelf: 'center',
    paddingHorizontal: '2%',
    paddingTop: '5%',
    paddingRight: '4%',
  },
  searchText: {
    color: 'white',
    fontFamily: Fonts.bold,
    fontSize: responsiveFontSize(1.6),
    paddingVertical: '4%',

    textTransform: 'uppercase',
  },
  textInput: {
    color: Colors.darkText,
    fontSize: FONT_SIZE.small,
  },

  textInputContainer: {
    flex: 1,
  },
  checkBoxWrapper: {
    paddingHorizontal: '10%',
  },
  checkBoxList: {
    paddingTop: 0,
    backgroundColor: 'transparent',
    paddingHorizontal: '6%',
  },
  textInputStyle: {
    textAlign: 'left',
  },
  searchBar: {
    width: '100%',
    paddingLeft: responsiveWidth(2),
    alignSelf: 'center',
    height: responsiveHeight(6.5),
    backgroundColor: Colors.primary,
    ...BORDERRADIUSNew,
    marginTop: 0,
    marginBottom: 0,
  },
});

export default Location;
