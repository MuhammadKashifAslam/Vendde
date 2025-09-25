import React from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {MiddleText, TimePick} from '../';

export interface Props {
  list?: any;
  setselectedItemForTime?: any;
  selectedItemForTime?: any;
  style?: any;
  hideHeading?: boolean;
  itemStyle?: StyleProp<ViewStyle>;
  selectedStyle?: string;
  from?: boolean;
  unSelectedStyle?: string;
}

const PreferredPickUpTime: React.FC<Props> = ({
  list,
  setselectedItemForTime,
  selectedItemForTime,
  style,
  hideHeading,
  itemStyle,
  selectedStyle,
  unSelectedStyle,
  from,
}) => {
  const renderItemForTime = (item: any) => {
    const onPressHandler = () => {
      setselectedItemForTime(item?.id);
    };

    return (
      <TimePick
        selectedStyle={selectedStyle}
        unSelectedStyle={unSelectedStyle}
        item={item}
        style={[itemStyle]}
        selectedItemForTime={selectedItemForTime}
        onPress={onPressHandler}
      />
    );
  };
  return (
    <>
      {hideHeading ? null : (
        <MiddleText
          left
          isBold
          style={[styles.preferredTime, style]}
          text={
            from === 'TradePurchase'
              ? 'Select your preferred delivery time'
              : 'Select your preferred pickup time'
          }
        />
      )}
      <View style={styles.list}>{list.map(renderItemForTime)}</View>
    </>
  );
};

const styles = StyleSheet.create({
  preferredTime: {
    fontSize: responsiveFontSize(1.9),
    paddingLeft: responsiveWidth(2),
    paddingTop: responsiveHeight(4),
    textTransform: 'none',
  },
  list: {
    // paddingVertical: responsiveHeight(1),
  },
});
export default PreferredPickUpTime;
