import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {
  responsiveHeight,
  responsiveWidth,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';
import {getCommaSeparatedValue} from '../../Utilities';

interface Props {
  item?: any;
  from?: any;
  index?: any;
}

const StatisticsDesign: React.FC<Props> = ({item, from, index}) => {
  let Icon = item?.icon;
  return (
    <View style={styles.container}>
      <View style={styles?.mainView}>
        {item?.value !== 'N/A' ? (
          <Text style={styles?.textStyle}>
            {[
              from !== 'Compatative' && index === 1
                ? item?.value + ' Days'
                : index === 2
                ? `$${getCommaSeparatedValue(item?.value)}`
                : index === 3
                ? getCommaSeparatedValue(item?.value) + ' ' + 'KM'
                : item?.value,
            ]}
          </Text>
        ) : (
          <Text style={styles?.textStyle}>{'N/A'}</Text>
        )}

        <View>
          {from !== 'Compatative' && (
            <Icon
              height={responsiveHeight(2.4)}
              width={responsiveFontSize(5)}
              fill={Colors.white}
            />
          )}
        </View>
      </View>
      <Text
        style={[
          styles?.titleStyle,
          item?.title === 'MDS' && item?.value !== 'N/A' && styles?.MDS,
        ]}>
        {item?.title}
      </Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors?.transparent,
    alignItems: 'center',
  },
  mainView: {
    flexDirection: 'row',
    marginTop: responsiveHeight(10),
    justifyContent: 'center',
    width: responsiveWidth(40),
  },
  dot: {
    padding: responsiveHeight(0.3),
  },
  textStyle: {
    fontSize: FONT_SIZE.x1Large,
    fontWeight: 'bold',
    color: Colors?.white,
    bottom: responsiveHeight(0.5),
    textAlign: 'center',
  },
  iconStyle: {
    paddingTop: responsiveHeight(0.5),
  },
  titleStyle: {
    fontSize: FONT_SIZE.medium,
    fontWeight: '300',
    color: Colors?.white,
    paddingTop: responsiveHeight(1),
    width: responsiveWidth(40),
    alignSelf: 'center',
    textAlign: 'center',
  },
  MDS: {
    paddingRight: responsiveWidth(1),
  },
});

export default StatisticsDesign;
