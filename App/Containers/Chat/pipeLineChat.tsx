import {useFocusEffect} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import {responsiveFontSize} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {IState} from '../../Models';
import ChatRoom from './ChatRoom';
const PipeLineChat = ({route, navigation}) => {
  const firstTime = useRef(true);

  const selectedPipeLine = useSelector(
    (state: IState) => state?.pipeline?.selectedPipeLine
  );
  const setSelectedMemberPipeline = useSelector(
    (state: IState) => state?.pipeline?.setSelectedMemberPipeline
  );
  const [blackOut, setblackOut] = useState(false);
  useFocusEffect(() => {
    setblackOut(false);
  }, []);

  useEffect(() => {
    if (selectedPipeLine) {
      if (firstTime.current) {
        firstTime.current = false;
      } else {
        setblackOut(true);
      }
    }
  }, [setSelectedMemberPipeline, selectedPipeLine]);

  return blackOut ? (
    <View style={styles.container} />
  ) : (
    <View style={styles.container}>
      <ChatRoom route={route} navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',

    // paddingBottom: IOS ? responsiveHeight(10) : responsiveHeight(5),

    fontSize: responsiveFontSize(3),
  },
});

export default PipeLineChat;
