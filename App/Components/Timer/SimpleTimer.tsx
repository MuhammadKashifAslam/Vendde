import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {responsiveHeight} from 'react-native-responsive-dimensions';
import {FONT_SIZE} from '../../Constants';
import {Colors} from '../../Themes';

export interface Props {
  Minutes: any;
  onEndReach(): void;
}

const SimpleTimer: React.FC<Props> = ({Minutes, onEndReach}) => {
  let twoMin = 60 * Minutes;
  const intervalRef = useRef<any>();
  const [Timer, setTimer] = useState('02 min : 00 sec');

  useEffect(() => {
    let minutes, seconds;
    intervalRef.current = setInterval(function () {
      minutes = parseInt(twoMin / 60, 10);
      seconds = parseInt(twoMin % 60, 10);
      minutes = minutes < 10 ? '0' + minutes : minutes;
      seconds = seconds < 10 ? '0' + seconds : seconds;
      setTimer(minutes + ' min :' + ' ' + seconds + ' sec');

      if (--twoMin < 0) {
        onEndReach?.();
      } else if (twoMin === 0) {
        setTimer('00 min : 00 sec');
        onEndReach?.();
      }
    }, 1000);
    return stopTimer;
  }, []);

  const stopTimer = () => {
    intervalRef?.current ? clearTimeout(intervalRef?.current) : null;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.timerText}>{Timer}</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    paddingTop: responsiveHeight(2),
  },
  timerText: {
    color: Colors.white,
    fontSize: FONT_SIZE.x1Large,
  },
});

export default SimpleTimer;
