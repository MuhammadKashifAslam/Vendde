import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {ArrowButton} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {Listing} from '../../Containers/MyCars/Listing';
import {Colors, Fonts} from '../../Themes';
import {getCommaSeparatedValue} from '../../Utilities';

export interface Props {
  item: any;
  isChecked: any;
  onPressPrevious(): void;
  onPressNext(): void;
  onPipeLineFilteredPressed(): void;
  ClearTextPressed(): void;
  onFilterdItemPressed(item: any): void;
  filteredPressed: any;
  isClear: any;
}
const carListComp: React.FC<Props> = ({
  index,
  lengthOfList,
  item,
  favourites,
  data2,
  onPressNext,
  onPressPrevious,
}: any) => {
  return (
    <View style={styles.container}>
      <View style={{alignSelf: 'center'}}>
        <Listing
          button={true}
          item={item}
          onPressNext={onPressNext}
          onPressPrevious={onPressPrevious}
        />
      </View>
      <View style={styles.dataView}>
        <TouchableOpacity
          onPress={onPressPrevious}
          style={styles.arrowButtonWrapper}>
          <View style={styles.filterdIconStyle}>
            {lengthOfList - index === lengthOfList ? null : (
              <ArrowButton
                size={responsiveFontSize(4)}
                type={'left'}
                color={Colors.lightText}
              />
            )}
          </View>
        </TouchableOpacity>
        <View style={styles.detailsWrapper}>
          <View style={styles?.carFaxView}>
            <Text numberOfLines={1} style={styles.vehicleName}>
              {data2 ? item?.year : item?.garageItem?.vin}
            </Text>
            <Text numberOfLines={1} style={styles.vehicleName}>
              {'  ' + item?.vehicleMake?.name + ' ' + item?.vehicleModel?.name}
            </Text>
          </View>
          <View style={styles.text_wrapper}>
            <Text numberOfLines={1} style={styles.vehicleType}>
              {getCommaSeparatedValue(item?.milage) + ' ' + item?.milageUnit}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onPressNext}
          style={styles.arrowButtonWrapper}>
          <View>
            {lengthOfList - index === 1 ? null : (
              <ArrowButton
                size={responsiveFontSize(4)}
                type={'right'}
                color={Colors.lightText}
              />
            )}
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  dataView: {
    marginVertical: '5%',
    marginHorizontal: '10%',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  filterdIconStyle: {
    marginTop: '5%',
  },
  ClearText: {
    color: 'white',
    marginRight: responsiveWidth(10),
    marginTop: '20%',
    fontFamily: Fonts.bold,
  },
  detailsWrapper: {
    // alignItems: 'center',
    flex: 5,
    justifyContent: 'space-evenly',
  },
  arrowButtonWrapper: {
    justifyContent: 'center',
    marginHorizontal: '5%',
    flex: 0.2,
    padding: '5%',
  },
  textStylee: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    marginLeft: responsiveWidth(5),
    marginTop: '0.5%',
  },
  filteredstyle: {
    marginTop: '4%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginLeft: responsiveWidth(7),
    bottom: responsiveHeight(1),
  },
  text_wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  vehicleName: {
    color: Colors.white,
    fontSize: FONT_SIZE.x1Large,
    fontWeight: 'bold',
    marginTop: '10%',
  },
  vehicleType: {
    color: Colors.lightText,
    fontWeight: 'bold',
    fontSize: FONT_SIZE.large,
  },
  carFaxView: {
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default carListComp;
