import React from 'react';
import {StyleSheet, Text} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {CheckDropDown} from '../../../Components';
import {FONT_SIZE, newDateFormat} from '../../../Constants';
import {Colors} from '../../../Themes';
export interface Props {
  inFunnelList?: any;
  onPressCheck?: any;
  updatedDate?: any;
}
const StepComponent: React.FC<Props> = ({
  inFunnelList,
  onPressCheck,
  updatedDate,
}) => {
  const renderInFunnel = (item: any, index: any) => {
    return (
      <CheckDropDown
        key={index}
        checked={item.status}
        text={item.description}
        item={item}
        onPressCheck={onPressCheck}
        style={styles.dropDown}
      />
    );
  };

  /////////////MAIN RENDER/////////
  return (
    <>
      {inFunnelList.map(renderInFunnel)}
      <Text style={styles.dateStyle}>
        {'Last Updated: ' + newDateFormat(updatedDate)}
      </Text>
    </>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  dateStyle: {
    color: 'white',
    textAlign: 'right',
    fontSize: FONT_SIZE.small,
    padding: responsiveWidth(4),
    backgroundColor: Colors.primary,
  },
  dropDown: {backgroundColor: Colors.optionsView, marginBottom: 1},
  flatList: {
    paddingBottom: responsiveHeight(3),
  },
});

export default StepComponent;
