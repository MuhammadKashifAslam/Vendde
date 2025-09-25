import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE, newDateFormat} from '../../../Constants';
import {
  PendingCheck,
  PinkTick,
  UnCheck,
} from '../../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../../Themes';
export interface Props {
  createdDate?: any;
}
const StepComponent: React.FC<Props> = ({createdDate}) => {
  const item = [
    {
      id: 1,
      status: 'check',
      title: 'Payment & Delivery',
    },
    {
      id: 2,
      status: 'check',
      title: 'Upload Documents',
    },
    {
      id: 3,
      status: 'check',
      title: 'Listing Agreement',
    },
  ];
  /////////////MAIN RENDER/////////
  return (
    <>
      <View style={styles.list}>
        {item.map((item, index) => {
          let Check1 =
            item?.status === 'check'
              ? PinkTick
              : item?.status === 'pending'
              ? PendingCheck
              : UnCheck;
          return (
            <View style={styles.container}>
              <Check1 height={FONT_SIZE.x1Large} width={FONT_SIZE.x1Large} />
              <Text style={styles.heading}>{item?.title}</Text>
            </View>
          );
        })}
      </View>
      <Text style={styles.bottomText}>
        {'Completed On: ' + newDateFormat(createdDate)}
      </Text>
    </>
  );
};
/////////////STYLES/////////

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.optionsView,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: responsiveHeight(6),
    borderTopWidth: 1.5,
    borderColor: Colors.primary,
  },
  list: {
    paddingBottom: responsiveHeight(3),
  },
  heading: {
    color: Colors.white,
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    marginHorizontal: responsiveWidth(6),
    width: responsiveWidth(60),
  },
  bottomText: {
    fontSize: FONT_SIZE.ls,
    color: Colors.white,
    alignSelf: 'center',
    marginBottom: responsiveHeight(5),
    width: responsiveWidth(93),
    textAlign: 'right',
  },
});

export default StepComponent;
