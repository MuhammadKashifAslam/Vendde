import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  responsiveWidth,
  useResponsiveFontSize,
} from 'react-native-responsive-dimensions';
import {Image} from '../';
import {Colors} from '../../Themes';

export interface Props {
  uriMember?: any;
  uriMuver?: any;
}
const TwoSideChat: React.FC<Props> = ({uriMember, uriMuver}) => {
  return (
    <View style={styles.MuvlogistChat}>
      <Image
        source={{uri: uriMuver}}
        style={styles.chatStyleImage}
        size={useResponsiveFontSize(3.3)}
        placeHolderType={'User'}
        circular
      />
      <Image
        source={{uri: uriMember}}
        style={styles.chatStyleSecondImage}
        size={useResponsiveFontSize(3.3)}
        placeHolderType={'User'}
        circular
      />
    </View>
  );
};
const styles = StyleSheet.create({
  MuvlogistChat: {
    width: responsiveWidth(15),
    flexDirection: 'row',
  },
  chatStyleImage: {
    marginLeft: responsiveWidth(6.5),
    backgroundColor: Colors.lightGrey,
  },
  chatStyleSecondImage: {
    position: 'absolute',
  },
});

export default TwoSideChat;
