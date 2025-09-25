import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {TickWhite} from '../../Images/SVGIcons/SvgIcons';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  CARDBORDERRADIUS,
} from '../../Themes/Helpers';
import colors from '../../Themes/Colors';

export interface Props {
  item?: any;
  onPress?(item): void;
  selectedItem?: any;
  onEditpress?(): void;
  type?: any;
  circleStyle?: any;
  from?: any;
}

const TypesToJoinVendeInQuiz: React.FC<Props> = ({
  item,
  onPress,
  type,
  width,
  from,
}) => {
  const onColorPress = () => {
    onPress(item);
  };

  return type === 'textWithCircle' ? (
    <TouchableOpacity
      disabled={from === 'pipeLine' ? true : false}
      onPress={onColorPress}
      style={[
        styles.mainViewOfTextWithCircle,
        item?.checked && styles.colorChecked,
        {width: width ? width : '48%'},
      ]}>
      {/* <TouchableOpacity
        disabled={from === 'pipeLine' ? true : false}
        onPress={onColorPress}
        style={styles.mainTouchableOpacityStyle}>
        <TouchableOpacity
          disabled={from === 'pipeLine' ? true : false}
          onPress={onColorPress}
          style={[
            styles.button,
            item?.checked && styles.colorChecked,
            circleStyle,
          ]}>
          {item?.checked ? (
            <TickWhite width={FONT_SIZE.large} height={FONT_SIZE.x5Large} />
          ) : null}
        </TouchableOpacity>
      </TouchableOpacity> */}
      <Text style={styles.withCircleStyle}>{item?.value}</Text>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity
      disabled={from === 'pipeLine' ? true : false}
      onPress={onColorPress}
      style={[styles.ViewforAddress, item?.checked && styles.colorChecked]}>
      <Text style={styles.title}>{item?.type}</Text>
      <Text style={styles.name}>{item?.skills1}</Text>
      <Text style={styles.details}>{item?.skills2}</Text>
      <Text style={styles.details}>{item?.skills3}</Text>
    </TouchableOpacity>
    // <>
    //   {/* <TouchableOpacity
    //     disabled={from === 'pipeLine' ? true : false}
    //      style={styles.touchableOpcityStyleForWithoutCircle}
    //     onPress={onColorPress}>
    //     <TouchableOpacity
    //       disabled={from === 'pipeLine' ? true : false}
    //       onPress={onColorPress}
    //       style={[styles.button, item?.checked && styles.colorChecked]}>
    //       {item?.checked ? (
    //         <TickWhite width={FONT_SIZE.large} height={FONT_SIZE.x5Large} />
    //       ) : null}
    //     </TouchableOpacity>
    //   </TouchableOpacity> */}

    // </>
  );
};

const styles = StyleSheet.create({
  button: {
    width: responsiveFontSize(4),
    marginTop: '10%',
    height: responsiveFontSize(4),
    borderWidth: 0.5,
    borderColor: Colors?.greyText,
    borderRadius: responsiveFontSize(4) / 2,
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingTop: '5%',
  },
  colorChecked: {
    borderColor: Colors?.primaryButton,
  },
  contentView: {},

  name: {
    color: Colors?.white,
    paddingVertical: responsiveHeight(0.5),
  },
  title: {
    color: Colors?.white,
    marginBottom: responsiveHeight(1),
    fontFamily: Fonts.bold,
    fontSize: FONT_SIZE.x2Large,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  details: {
    color: Colors?.white,
    paddingVertical: responsiveHeight(0.3),
  },

  ViewforAddress: {
    width: responsiveWidth(90),
    padding: responsiveWidth(5),
    marginVertical: responsiveHeight(0.5),
    ...CARDBORDERRADIUS,
    borderWidth: responsiveWidth(0.7),
    borderColor: 'rgb(31,30,35)',
    // flex: 2,
    backgroundColor: 'rgb(31,30,35)',
    // paddingLeft: responsiveWidth(4),
  },

  withCircleStyle: {
    color: Colors?.white,
    padding: responsiveHeight(1),
    fontSize: FONT_SIZE.medium,
    textAlign: 'center',
    width: '95%',
  },
  mainViewOfTextWithCircle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderWidth: responsiveWidth(0.7),
    borderColor: 'rgb(31,30,35)',
    width: '45%',
    paddingVertical: responsiveWidth(2),
    ...BORDERRADIUSNew,
    textAlign: 'center',
    margin: responsiveWidth(1),
    backgroundColor: 'rgb(31,30,35)',
  },
  mainTouchableOpacityStyle: {
    height: responsiveHeight(6),
    width: responsiveWidth(14),
    alignItems: 'center',
    justifyContent: 'center',
  },
  touchableOpcityStyleForWithoutCircle: {
    height: responsiveHeight(6),
    width: responsiveWidth(12),
    alignItems: 'center',
  },
});

export default TypesToJoinVendeInQuiz;
