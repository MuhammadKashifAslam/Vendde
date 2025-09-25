//OLD TODO:
import React, {useEffect, useRef, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

interface Props {
  Minutes?: any;
  onEndReach?(): void;
  type?: 'vertical';
  style?: StyleProp<ViewStyle>;
  digitStyle?: StyleProp<TextStyle>;
  textStyle?: StyleProp<TextStyle>;
  time?: string;
}

const VerticalTimerItem = ({digit, text}) => {
  return (
    <View style={styles.verticalItemWrapper}>
      <Text style={styles.digit}>{digit}</Text>
      <Text style={styles.timerText}>{text}</Text>
    </View>
  );
};

const VerticalTimer: React.FC<Props> = ({time, onEndReach}) => {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const intervalRef = useRef();

  const deadline = time;

  const getTime = () => {
    let toTime = Date.parse(deadline);
    let currentTime = Date.now();

    if (toTime < currentTime) {
      onEndReach();
      clearInterval(intervalRef.current);
      return;
    }
    const timeInSecond = toTime - currentTime;
    setDays(Math.floor(timeInSecond / (1000 * 60 * 60 * 24)));
    setHours(Math.floor((timeInSecond / (1000 * 60 * 60)) % 24));
    setMinutes(Math.floor((timeInSecond / 1000 / 60) % 60));
    setSeconds(Math.floor((timeInSecond / 1000) % 60));
  };

  useEffect(() => {
    if (!deadline) {
      return;
    }
    if (Date.parse(deadline) < Date.now()) {
      onEndReach();
      return;
    }
    intervalRef.current = setInterval(() => getTime(), 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const getPruralText = (text, length) => {
    return `${text}${length && length > 1 ? 's' : ''}`;
  };

  return (
    <View style={styles.container}>
      {days ? (
        <>
          <VerticalTimerItem digit={days} text={getPruralText('Day', days)} />
          <Text style={styles.divider}>:</Text>
        </>
      ) : null}
      <VerticalTimerItem digit={hours} text={getPruralText('Hour', hours)} />
      <Text style={styles.divider}>:</Text>
      <VerticalTimerItem
        digit={minutes}
        text={getPruralText('Minute', minutes)}
      />
      <Text style={styles.divider}>:</Text>
      <VerticalTimerItem
        digit={seconds}
        text={getPruralText('Second', seconds)}
      />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '5%',
    width: '95%',
    height: responsiveHeight(15),
    alignSelf: 'center',
    backgroundColor: 'rgba(38,37,42, 0.8)',
    ...BORDERRADIUSNew,
  },

  verticalItemWrapper: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    height: '100%',
  },
  divider: {
    color: Colors?.darkText,
    fontFamily: Fonts?.bold,
    fontSize: FONT_SIZE?.x8Large,
    textAlign: 'center',
    alignSelf: 'center',
    marginBottom: '10%',
  },
  digit: {
    color: Colors?.darkText,
    fontFamily: Fonts?.bold,
    fontSize: FONT_SIZE?.x8Large,
  },
  timerText: {
    color: Colors?.placeholderColor,
    fontFamily: Fonts?.regular,
    fontSize: FONT_SIZE?.medium,
    marginTop: '15%',
  },
});

export default VerticalTimer;
