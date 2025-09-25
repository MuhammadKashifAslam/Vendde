import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button, CheckDropDown} from '../../../Components';
import {Check} from '../../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../../Themes';
export interface Props {
  data?: any;
  onPressAfterSaleOpen?: any;
  onPressCheckAfterSales: any;
}
const StepComponent: React.FC<Props> = ({
  data,
  onPressCheckAfterSales,
  onPressAfterSaleOpen,
}) => {
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.container}>
      {data.map((item: any, index: any) => {
        return (
          <CheckDropDown
            style={styles.fundingRow}
            checked={item?.status}
            text={item?.title}
            item={item}
            onPressCheck={(i: any) => onPressCheckAfterSales(i)}
            onpress={() => onPressAfterSaleOpen(item?.id)}
            dropDown={true}
            check={Check}
          />
        );
      })}

      <Button disabled={true} title={'ARCHIVE DEAL'} style={[styles.btn]} />
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    paddingBottom: responsiveFontSize(5),
    backgroundColor: Colors.primary,
  },
  fundingRow: {
    backgroundColor: Colors.primary,
  },

  btn: {
    width: responsiveWidth(90),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveFontSize(5),
    height: responsiveFontSize(6),
  },
});

export default StepComponent;
