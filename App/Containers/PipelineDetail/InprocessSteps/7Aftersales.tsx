import React from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {Button, CheckDropDown} from '../../../Components';
import {Colors} from '../../../Themes';
import {Check} from '../../../Images/SVGIcons/SvgIcons';
export interface Props {
  afterSales?: any;
  onPressAfterSalesOpen?: any;
  onPressCheckAfterSales?: any;
}
const StepComponent: React.FC<Props> = ({
  afterSales,
  onPressAfterSalesOpen,
  onPressCheckAfterSales,
}) => {
  const renderAfterSales = (item: any, index: any) => {
    return (
      <CheckDropDown
        key={index}
        checked={item.status}
        text={item.description}
        item={item}
        style={styles.afterSale}
        onPressCheck={onPressCheckAfterSales}
        onpress={onPressAfterSalesOpen}
        dropDown={true}
        check={Check}
      />
    );
  };
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.afterSale}>
      {afterSales.map(renderAfterSales)}
      <Button disabled={true} title={'ARCHIVE DEAL'} style={styles.closeBtn} />
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  closeBtn: {
    margin: responsiveFontSize(2),
    height: responsiveFontSize(7),
  },
  afterSale: {
    backgroundColor: Colors.primary,
  },
});

export default StepComponent;
