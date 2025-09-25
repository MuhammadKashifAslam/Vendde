import React from 'react';
import {StyleSheet, View} from 'react-native';

import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import Heading from '../../Components/Heading/Heading';
import {BecomeVenddorStep2Data} from './MeteDataBecomeAVenddor';

import {BecomeVenddorList} from './';

export interface Props {}

const BecomeAVenddor: React.FC<Props> = ({}) => {
  return (
    <View style={styles.container}>
      <Heading title={BecomeVenddorStep2Data.title} />
      <BecomeVenddorList list={BecomeVenddorStep2Data.list} />
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    marginTop: responsiveHeight(10),
    backgroundColor: 'rgba(37,35,41, 1)',
    borderRadius: responsiveFontSize(2),
    overflow: 'hidden',
  },
  title: {
    marginBottom: responsiveHeight(7),
  },
});

export default BecomeAVenddor;
