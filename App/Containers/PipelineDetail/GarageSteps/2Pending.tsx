import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Button} from '../../../Components';
import {dateFormat, FONT_SIZE} from '../../../Constants';
import {CheckGreen, UnCheck} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
import {getCommaSeparatedValue} from '../../../Utilities';

export interface Props {
  userType?: any;
  item?: any;
  selectedItem?: any;
  status?: any;
  ValueMyVehicle?: any;
  modifyDeal?: any;
}
const StepComponent: React.FC<Props> = ({
  userType,
  item,
  status,
  ValueMyVehicle,
}) => {
  const Row = (item: any, indx: any) => {
    let Check1 = item?.value ? CheckGreen : UnCheck;
    return (
      <View style={[styles.container, styles.container2]}>
        <Text style={styles.textLeft}>{item?.title}</Text>
        {item.isCheck ? (
          <View style={styles.dateView}>
            <Check1
              height={FONT_SIZE.large}
              width={FONT_SIZE.large}
              fill={'red'}
              color={'red'}
            />
          </View>
        ) : (
          <View style={{flexDirection: 'row'}}>
            {item.isDollar && <Text style={styles.dollar}>{'$'}</Text>}
            <Text
              style={[
                styles.textRight,
                {
                  width: !item.isDollar
                    ? responsiveWidth(25)
                    : responsiveWidth(25),
                },
              ]}>
              {item?.value > 0
                ? item?.isDate
                  ? dateFormat(item?.value)
                  : getCommaSeparatedValue(item?.value)
                : item?.value + ''}
            </Text>
          </View>
        )}
      </View>
    );
  };
  /////////////MAIN RENDER/////////
  return (
    <View style={styles.mainContainer}>
      {item.map(Row)}
      {userType === 2 && status <= 2 ? (
        <Button
          disabled={status > 2}
          onPress={ValueMyVehicle}
          title={'REVIEW VALUATION'}
          style={[
            styles.btn,
            {
              backgroundColor:
                status > 2 ? Colors.dimWhite : Colors.primaryButton,
            },
          ]}
        />
      ) : null}
    </View>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  mainContainer: {paddingVertical: responsiveFontSize(5)},
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveFontSize(10),
    borderColor: Colors.primary,
  },
  dateView: {
    flexDirection: 'row',
    marginLeft: responsiveWidth(26),
  },
  container2: {
    height: responsiveFontSize(4.5),
    justifyContent: 'space-between',
    width: responsiveWidth(93),
    alignSelf: 'center',
  },
  flatList: {
    paddingVertical: responsiveFontSize(5),
  },
  dollar: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    textAlign: 'right',
  },
  textRight: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(15),
    textAlign: 'right',
  },
  textLeft: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: responsiveWidth(60),
  },
  btn: {
    width: responsiveWidth(93),
    backgroundColor: Colors.primaryButton,
    alignSelf: 'center',
    marginVertical: responsiveFontSize(4),
    height: responsiveFontSize(7),
  },
  unlock: {
    width: responsiveWidth(93),
    alignSelf: 'center',
    marginBottom: responsiveFontSize(5),
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: responsiveFontSize(3),
  },
  unlockText: {
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.extraSmall,
  },
});

export default StepComponent;
