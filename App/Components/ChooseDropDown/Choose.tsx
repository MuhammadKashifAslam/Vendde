import React, {useEffect, useState} from 'react';
import {Text, TouchableOpacity, View, StyleSheet} from 'react-native';
import {VideoPlayer} from '../../Components';
import {Arrow} from '../../Images/SVGIcons/SvgIcons';
import {getCommaSeparatedValue} from '../../Utilities';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Fonts, Colors} from '../../Themes';
export interface Props {
  isCart?: any;
  type?: any;
  style?: any;
  onPressDelete?: any;
  onPressCheck?: any;
  isRemove?: any;
  disabled?: any;
  data?: any;
  Icon?: any;
}

const Button: React.FC<Props> = ({
  isCart,
  type,
  style,
  onPressDelete,
  onPressCheck,
  isRemove,
  disabled,
  data,
  Icon,
}) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [data]);
  return (
    <View style={[styles.mainContainer, style]}>
      <View style={[styles.container]}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TouchableOpacity
            disabled={isCart}
            style={{flexDirection: 'row'}}
            onPress={() => setOpen(!open)}>
            <Arrow
              style={{
                transform: [{rotateZ: open ? '270deg' : '90deg'}],
                padding: responsiveFontSize(1),
                marginHorizontal: responsiveWidth(2),
              }}
              height={responsiveFontSize(2)}
              width={responsiveFontSize(2)}
              fill={Colors.white}
            />
            <Text numberOfLines={1} style={styles.heading}>
              {data?.name}
            </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          disabled={disabled}
          onPress={() =>
            type === 'cart' || isRemove
              ? onPressDelete(data?.id, data?.type)
              : onPressCheck(data?.id, data?.type)
          }
          style={styles.right}>
          <Text style={styles.amount}>
            {data?.name === 'PPSA'
              ? '$' + getCommaSeparatedValue(data?.price, true, 2)
              : `$ ${getCommaSeparatedValue(data?.price)}`}
          </Text>
          <Icon
            color={disabled ? Colors.dimWhite : Colors.white}
            height={responsiveFontSize(3)}
            width={responsiveFontSize(3)}
          />
        </TouchableOpacity>
      </View>
      {open && (
        <>
          {data?.productsList ? (
            <View style={styles.bottomView}>
              {data.productsList.map((item: any, key: any) => {
                return (
                  <View style={styles.item} key={key}>
                    <Text style={styles.listText}>{item?.name}</Text>
                    <Text style={styles.listText}>{item?.value}</Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <View style={[styles.item, styles.description]}>
              <Text style={styles.listText}>{data?.description}</Text>
              <Text style={styles.listText}>{data?.value}</Text>
            </View>
          )}
          <VideoPlayer
            videoId={'https://player.vimeo.com/video/658801821?h=c3c29c1556'}
          />
        </>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  mainContainer: {
    paddingVertical: responsiveHeight(1.5),

    backgroundColor: Colors.primaryLight,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    width: responsiveWidth(90),
    height: responsiveHeight(4),
  },
  heading: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.ls,
    width: responsiveWidth(60),
  },
  right: {
    alignItems: 'center',
    width: responsiveWidth(22),
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  amount: {
    color: Colors.white,
    fontFamily: Fonts.bold,
    width: responsiveWidth(16),
    marginRight: responsiveWidth(2),
    textAlign: 'right',
    fontSize: FONT_SIZE.ls,
  },

  listText: {
    fontSize: FONT_SIZE.small,
    alignSelf: 'center',
    color: Colors.white,
    width: responsiveWidth(70),
  },
  item: {
    flexDirection: 'row',
    marginVertical: responsiveHeight(0.2),
    width: responsiveWidth(40),
    marginLeft: responsiveWidth(5),
    justifyContent: 'space-between',
  },
  description: {
    marginLeft: responsiveWidth(11),
    marginBottom: responsiveHeight(3),
  },
  bottomView: {
    backgroundColor: Colors.primaryLight,
    marginLeft: responsiveWidth(6),
    marginBottom: responsiveHeight(2),
  },
});

export default Button;
