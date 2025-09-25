import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {Header} from '..';
import {FONT_SIZE} from '../../Constants';
import {Flinks as FlinksIcon} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';

export interface Props {
  numberOfAccounts?(): void;
  closeModal?(): void;
}

const FLinksConnected: React.FC<Props> = ({numberOfAccounts, closeModal}) => {
  return (
    <LinearGradient
      colors={[Colors.interestedMemberButton, Colors.videoCard]}
      start={{x: 0.5, y: 0}}
      end={{x: 0.5, y: 1}}
      style={styles.container}>
      <Header translucent onBackPress={closeModal} />
      <View style={styles.subContainer}>
        <Text style={styles.bigText}>Congratulations!</Text>
        <Text style={styles.smallText}>You're now connected!</Text>
        <FlinksIcon
          width={responsiveHeight(25)}
          height={responsiveWidth(40)}
          color={'white'}
        />
        {numberOfAccounts()}
      </View>
    </LinearGradient>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),

    flex: 1,
    paddingBottom: 0,
    marginTop: 0,
  },
  subContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: responsiveHeight(18),
  },
  bigText: {
    color: Colors.white,
    fontSize: FONT_SIZE.x2Large,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  smallText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    paddingVertical: responsiveHeight(2),
    marginBottom: '5%',
  },
});

export default FLinksConnected;
