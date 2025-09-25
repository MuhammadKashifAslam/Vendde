import React from 'react';
import {
  FlatList,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MyTouchableOpacity} from '../../Constants';
import {Fonts, Colors} from '../../Themes';
import {PICKER_STYLE} from '../../Themes/Helpers';

export interface Props {
  rightBig?: boolean;
  rightSmall?: boolean;
  equal?: boolean;
  options?: any;
  onOptionPressed?(item: any): void;
  type?: 'AddVehicle' | 'Other';
  longText?: boolean;
  style?: StyleProp<ViewStyle>;
  pickerWithRowShow: any;
}

const GetOptions: React.FC<Props> = ({
  options,
  rightBig,
  rightSmall,
  onOptionPressed,
  longText,
  type,
  equal,
  style,
  pickerWithRowShow,
}) => {
  const keyExtractor = (index: any) => index.toString();
  const renderItem = ({item, index}: any) => {
    return (
      <MyTouchableOpacity
        key={index}
        style={[styles.optionsButton, index === 0 && styles.firstItem]}
        onPress={() => {
          onOptionPressed(item);
        }}>
        <Text
          style={[
            styles.optionsButtonText,
            longText ? {fontSize: responsiveFontSize(1.2)} : null,
          ]}>
          {(item?.name + '').replace(/^\s+|\s+$/g, '')}
        </Text>
      </MyTouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.optionsWrapper,
        rightBig && styles.rightBig,

        type === 'AddVehicle' && styles.addVehicleOptions,
        rightSmall && styles.rightSmall,
        !pickerWithRowShow && equal && styles.equal,
        pickerWithRowShow && styles?.pickerWithRowStyle,
        style,
      ]}>
      <FlatList
        nestedScrollEnabled
        style={styles.flatList}
        showsVerticalScrollIndicator={false}
        data={options}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  optionsWrapper: {
    position: 'absolute',
    backgroundColor: Colors?.primaryBorderColor,
    width: '50%',
    zIndex: 4,
   
    top: responsiveHeight(9.7),
    maxHeight: responsiveHeight(45),
    marginTop: responsiveFontSize(0.5),
  },
  rightBig: {width: responsiveWidth(70)},
  rightSmall: {
    width: PICKER_STYLE.rightContainerAddVehicleSmall,
  },
  equal: {
    width: '50%',
  },

  addVehicleOptions: {
    width: PICKER_STYLE.rightContainerAddVehicle,
    alignSelf: 'center',
  },
  flex: {flex: 1},
  optionsButton: {
    backgroundColor: Colors?.skeletonHighlight,
    paddingVertical: responsiveHeight(1.2),
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
    marginTop: '0.6%',
  },
  optionsButtonText: {
    color: Colors?.white,
    textAlign: 'center',
    textTransform: 'uppercase',
    fontFamily: Fonts.bold,
    fontSize: responsiveHeight(1.5),
  },
  flatList: {flexGrow: 0},
  firstItem: {marginTop: 0},
  pickerWithRowStyle: {
    width: responsiveWidth(44),
  },
});

const MemodFuncComponent = React.memo(GetOptions);
export default MemodFuncComponent;
