import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
//eslint-disable-next-line
import {IState} from '../../Models';
import {Colors} from '../../Themes';

const CheckInternet = () => {
  const internet = useSelector((state: IState) => state?.user?.internet);
  if (internet) {
    return <></>;
  }
  return (
    <View style={styles.container}>
      <Text style={styles.textColor}>No Internet Access</Text>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primaryButtonDark,
    width: '100%',
    alignItems: 'center',
    paddingVertical: '1.5%',
  },
  textColor: {
    color: Colors.white,
  },
});

export default CheckInternet;
