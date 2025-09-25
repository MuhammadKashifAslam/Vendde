import {useFocusEffect} from '@react-navigation/native';
import React, {useCallback, useRef} from 'react';
import {EventRegister} from 'react-native-event-listeners';
import {FunnelTypes} from '../Redux/FunnelRedux';

const useRecieveListner = (fun: any, EventName: any) => {
  let recieverRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      recieverRef.current = EventRegister.addEventListener(
        EventName,

        fun && fun
      );
      return () => {
        EventRegister.removeEventListener(recieverRef.current);
      };
    }, [])
  );
  return null;
};

export default useRecieveListner;
