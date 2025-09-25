import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector} from 'react-redux';
import {
  GradientButton,
  Header,
  Image,
  Loader,
  Rating,
} from '../../../Components';
import {Colors, Fonts} from '../../../Themes';

import {BORDERRADIUSNew} from '../../../Themes/Helpers';

export interface Props {
  muverDetails?: any;
  closeModal?(): void;
  GoToNext?(): void;
  gotoNext?(item): void;
  Title?: any;
}

const ConnectedMuver: React.FC<Props> = ({
  muverDetails,
  closeModal,
  Title,
  gotoNext,
  GoToNext,
}) => {
  const connectMuver = useSelector((state: IState) => state.user.connectMuver);
  const nextScreen = () => {
    gotoNext(muverDetails);
  };
  return (
    <View style={styles.container}>
      <Header
        onBackPress={closeModal}
        style={styles.header}
        title={'Find a Venddor'}
      />

      <View style={styles.dataContainer}>
        <Image
          placeHolderType={'User'}
          size={responsiveFontSize(15)}
          circular
          style={styles.muverImageview}
          source={{
            uri: muverDetails?.venddorThumbnail
              ? muverDetails?.venddorThumbnail
              : muverDetails?.imageUrl
              ? muverDetails?.imageUrl
              : '',
          }}
        />
        <Text style={styles.muverName}>
          {muverDetails?.venddorName ||
            muverDetails?.firstName + ' ' + muverDetails?.lastName}
        </Text>
        {muverDetails?.averageRating || muverDetails?.connectedMuverRating ? (
          <Rating
            rating={
              muverDetails?.averageRating
                ? Math.round(muverDetails?.averageRating)
                : muverDetails?.connectedMuverRating
                ? Math.round(muverDetails?.connectedMuverRating)
                : ' '
            }
            disabled
          />
        ) : null}
        <Text style={styles.text}>
          {` You have been successfully connected to ${
            muverDetails?.firstName || 'Venddor'
          }.\n\n\nYou can expect to hear back from them soon.`}
        </Text>
      </View>
      <GradientButton
        style={styles.button}
        onPress={Title ? nextScreen : GoToNext}
        title={Title ? Title : 'Exit'}
      />

      <Loader fullScreen loading={connectMuver?.loading} />
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    backgroundColor: Colors.primary,
    width: responsiveWidth(100),
    paddingBottom: '25%',
  },
  muverImageview: {
    marginBottom: '5%',
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.1),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  muverName: {
    fontSize: responsiveFontSize(3),
    color: Colors.white,
    fontFamily: Fonts.bold,
  },

  header: {
    backgroundColor: Colors.primary,
  },
  dataContainer: {
    alignItems: 'center',
    flex: 1,
    paddingTop: '15%',
  },

  text: {
    fontSize: responsiveFontSize(1.7),
    textAlign: 'center',
    color: Colors.white,
    fontFamily: Fonts.light,
    marginTop: '10%',
  },

  button: {
    backgroundColor: Colors.primaryButton,
    width: '90%',
    alignSelf: 'center',
    marginTop: '2%',
    bottom: responsiveHeight(6),
    ...BORDERRADIUSNew,
  },
});

export default ConnectedMuver;
