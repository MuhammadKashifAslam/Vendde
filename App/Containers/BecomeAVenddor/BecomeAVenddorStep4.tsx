import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {BecomeVenddorList} from '.';
import Heading from '../../Components/Heading/Heading';
import {Colors} from '../../Themes';
import {BecomeVenddorStep4Data} from './MeteDataBecomeAVenddor';

export interface Props {}

const BecomeAVenddor: React.FC<Props> = ({}) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Heading
          style={styles.title}
          step={'04'}
          title={BecomeVenddorStep4Data.title}
        />
        <BecomeVenddorList list={BecomeVenddorStep4Data.list} />
      </View>
    </View>
  );
};

BecomeAVenddor.defaultProps = {};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#282333',
  },
  innerContainer: {
    flex: 1,

    paddingHorizontal: '5%',

    borderBottomLeftRadius: responsiveFontSize(3),
    borderBottomRightRadius: responsiveFontSize(3),
    backgroundColor: 'rgba(124, 109, 163, 0.5)',
  },

  title: {
    marginVertical: responsiveHeight(5),
  },
});

export default BecomeAVenddor;
