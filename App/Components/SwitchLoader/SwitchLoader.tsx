import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {useDispatch} from 'react-redux';
import {AuthActions} from '../../Constants/ActionNames';
import {Colors} from '../../Themes';
import Loader from '../Loader/Loader';

const SwitchLoader = (props) => {
  const dispatch = useDispatch();
  useEffect(() => {
    setTimeout(() => {
      dispatch(AuthActions.switchLoader());
    }, 1500);
  }, []);
  return (
    <View style={styles.container}>
      <Loader loading={true} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
});

export default SwitchLoader;
