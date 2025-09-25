import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {
  responsiveFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Arrow, PinkTick, UnCheck} from '../../Images/SVGIcons/SvgIcons';
import {Fonts, Colors} from '../../Themes';
export interface Props {
  style?: any;
  checked?: any;
  onpress?: any;
  list?: any;
  onPressCheck?: any;
  text?: any;
  item?: any;
  dropDown?: any;
  check?: any;
}
const Button: React.FC<Props> = ({
  style,
  checked,
  onpress,
  list,
  onPressCheck,
  text,
  item,
  check = PinkTick,
  dropDown,
}) => {
  let Icon = checked ? check : UnCheck;

  const onPress = () => {
    onPressCheck(item);
  };

  return (
    <>
      <View style={[styles.container, style]}>
        <TouchableOpacity disabled={item?.status} onPress={onPress}>
          <Icon
            color={'red'}
            height={responsiveFontSize(3)}
            width={responsiveFontSize(3)}
          />
        </TouchableOpacity>
        <Text style={styles.heading}>
          {item?.title ? item?.title : 'Dummy'}
        </Text>

        <TouchableOpacity
          onPress={() => onpress(item?.id)}
          style={{
            width: responsiveWidth(6.5),
            transform: [{rotate: item?.open ? '270deg' : '90deg'}],
          }}>
          {dropDown ? <Arrow fill={Colors.white} /> : null}
        </TouchableOpacity>
      </View>
      {item?.open ? (
        <View>
          {text ? (
            <Text style={styles.openedText}>
              {item.description ? item.description : ' '}
            </Text>
          ) : (
            <View>
              {list.map((item: any, key: any) => {
                return (
                  <View style={styles.item} key={key}>
                    <Text style={styles.listText}>{item?.name}</Text>
                    <Text style={styles.listText}>{item?.value}</Text>
                  </View>
                );
              })}
              <View style={[styles.item, styles.item1]}>
                <Text style={styles.listText}>{'Alberta essentials'}</Text>
                <Text style={styles.listText}>{list[0].value}</Text>
              </View>
            </View>
          )}
        </View>
      ) : null}
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: responsiveWidth(100),
    height: responsiveFontSize(11),
    paddingLeft: responsiveWidth(2),
  },
  heading: {
    color: Colors.white,
    marginHorizontal: responsiveWidth(6),
    fontSize: FONT_SIZE.medium,
    fontFamily: Fonts.bold,
    width: responsiveWidth(65),
  },
  openedText: {
    fontSize: FONT_SIZE.small,
    width: responsiveWidth(100),
    paddingHorizontal: responsiveWidth(7),
    alignSelf: 'center',
    lineHeight: responsiveFontSize(2),
    color: Colors.white,
    backgroundColor: Colors.primary,
  },
  listText: {
    fontSize: FONT_SIZE.medium,
    alignSelf: 'center',
    color: Colors.white,
    fontFamily: Fonts.bold,
  },
  item: {
    flexDirection: 'row',
    marginVertical: responsiveFontSize(1),
    width: responsiveWidth(82),
    alignSelf: 'center',
    justifyContent: 'space-between',
  },
  item1: {
    width: responsiveWidth(100),
    paddingHorizontal: responsiveFontSize(5),
    paddingVertical: responsiveFontSize(3),
    paddingBottom: 0,
    borderTopWidth: 1,
    borderColor: Colors.greyText,
  },
});

export default Button;
