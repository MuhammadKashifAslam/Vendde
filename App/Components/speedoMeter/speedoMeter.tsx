import React, {useEffect, useState} from 'react';
import {
  ImageProps,
  ImageStyle,
  StyleProp,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import RNSpeedometer from 'react-native-speedometer';
import {useSelector} from 'react-redux';
import {FONT_SIZE} from '../../Constants';
import {SpeedoMeter} from '../../Images/SVGIcons/SvgIcons';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import colors from '../../Themes/Colors';

export interface Props extends ImageProps {
  style?: StyleProp<ImageStyle>;
  size?: number;
  speed: number;
  innerCircleColor?: string;
  labelColor?: string;
  creditScore?: string;
  iscreditScore?: boolean;
  from?: any;
  color?: any;
  getMemberScoreFromVenddor: any;
}

const Image: React.FC<Props> = ({
  size,
  speed,
  color,
  style,
  innerCircleColor,
  labelColor,
  creditScore,
  iscreditScore,
  from,
  getMemberScoreFromVenddor,
  ...restProps
}) => {
  const [range, setRange] = useState(0);
  const eqScore = useSelector(
    (state: IState) => state?.user?.getUserAttribute?.data
  );
  const getScore = useSelector((state: IState) => state?.user?.getScore?.data);

  useEffect(() => {
    if (speed > 800) {
      setRange(100);
    }
    if (speed > 700 && speed < 799) {
      setRange(72);
    }
    if (speed > 600 && speed < 699) {
      setRange(58);
    }
    if (speed > 500 && speed < 599) {
      setRange(43);
    }
    if (speed > 400 && speed < 499) {
      setRange(28);
    }
    if (speed < 400) {
      setRange(0);
    }
  }, [speed]);
  return speed ? (
    <View>
      <View style={styles.SpeedoMeter}>
        <View style={styles?.mainViewOfSpeedo}>
          <SpeedoMeter height={size} width={size} fill={Colors.white} />
        </View>
        <RNSpeedometer
          needleImage={require('./pin.png')}
          // TODO: why inline require?
          imageStyle={{
            zIndex: 10,
          }}
          labelNoteStyle={{color: null}}
          labelStyle={{
            color: 'transparent',
          }}
          outerCircleStyle={{
            backgroundColor: colors.transparent,
          }}
          labels={[
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
            {
              activeBarColor: innerCircleColor
                ? innerCircleColor
                : color
                ? color
                : Colors.grey,
            },
          ]}
          innerCircleStyle={{
            width: 0,
            backgroundColor: innerCircleColor
              ? innerCircleColor
              : // : Colors.primaryLight,
              color
              ? color
              : Colors.grey,
          }}
          value={range}
          size={size}
        />
        {creditScore ? (
          <Text
            style={[
              styles.creditScore,
              iscreditScore && styles?.creditScoreDesign,
            ]}>
            credit Score: <Text style={styles.bold}>{creditScore}</Text>
          </Text>
        ) : null}
        <Text style={styles.apr}>
          {eqScore.eqRateStart + '% - ' + eqScore.eqRateEnd}%
        </Text>
      </View>
    </View>
  ) : null;
};

// styles
const styles = StyleSheet.create({
  credit: {
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    color: Colors.lightText,
    marginTop: responsiveFontSize(11),
  },
  SpeedoMeter: {
    alignSelf: 'center',
    marginTop: responsiveFontSize(12),
    justifyContent: 'center',

    alignItems: 'center',
  },
  apr: {
    color: Colors.white,
    bottom: responsiveHeight(-12),
    alignSelf: 'center',
    fontSize: FONT_SIZE.x5Large,
    width: responsiveWidth(80),
    textAlign: 'center',
    fontFamily: Fonts.bold,
    position: 'absolute',
    zIndex: 9,
  },
  mainViewOfSpeedo: {
    position: 'absolute',
    zIndex: 1,
  },
  creditScoreDesign: {
    bottom: -responsiveFontSize(5),
    color: Colors.lightText,
    fontFamily: Fonts.bold,
  },

  line: {
    position: 'absolute',
    margin: responsiveFontSize(3),
  },
  creditScore: {
    textAlign: 'center',
    bottom: -responsiveFontSize(6),
    position: 'absolute',
    color: Colors.white,
    fontFamily: Fonts.regular,
    fontSize: FONT_SIZE.extraSmall,
    textTransform: 'uppercase',
  },
  bold: {
    fontFamily: Fonts.bold,
    color: Colors.white,
    fontSize: FONT_SIZE.extraSmall,
  },
});

export default Image;
