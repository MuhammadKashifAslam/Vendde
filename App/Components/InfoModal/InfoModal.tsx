import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Colors, Fonts} from '../../Themes';

export interface Props {
  type?: 'MYCARS' | 'FAVOURITE' | 'LISTED';

  text: string;
}

const InfoModal: React.FC<Props> = ({
  type,

  text,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.headingWrapper}>
        <Text
          style={{
            color: Colors.white,
            fontFamily: Fonts.type.bold,
            fontWeight: 'bold',
          }}>
          {'Estimated Delivery Date'}
        </Text>
      </View>
      <View style={styles.contentWrapper}>
        <Text
          style={{
            color: Colors.white,
            fontFamily: Fonts.light,
            fontSize: Fonts.size.small,
            lineHeight: responsiveHeight(2.5),
          }}>
          {text}
        </Text>
      </View>
    </View>
  );
};

InfoModal.defaultProps = {
  type: 'MYCARS',
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: responsiveWidth(90),
    // height: responsiveHeight(25),
    backgroundColor: Colors?.greyText,
    borderRadius: 5,
    padding: '5%',
    // paddingBottom: '0%',
    zIndex: 1,
  },

  headingWrapper: {
    paddingBottom: '5%',
    // flex: 0.1,
  },
  contentWrapper: {
    // justifyContent: 'center',
    // alignItems: 'center',
    // flex: 1,
    // flex: 1,
  },
});

export default InfoModal;
