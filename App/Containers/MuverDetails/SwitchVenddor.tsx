import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {GradientButton, Header, Image, MiddleText} from '../../Components';
import {FONT_SIZE} from '../../Constants';
import {UserData} from '../../Models/UserData';
import {Colors, Fonts} from '../../Themes';

interface Venddor {
  title: string;
  image: string;
  position: 1 | 2;
}
interface modalData {
  headerTitle?: string;
  image?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  previousVenddor: Venddor;
  newVenddor: Venddor;
}

export interface Props {
  closeModal?(): void;
  newVenddor?: UserData;
  data?: modalData;
  onConnectWithMuver?(item: UserData): void;
  onButtonPress?(): void;
}

const SwitchVenddorConfirmation: React.FC<Props> = ({
  closeModal,
  newVenddor,
  onConnectWithMuver,
  data,
  onButtonPress,
}) => {
  const onConnectConfirm = () => {
    // onConnectWithMuver(newVenddor);
    onButtonPress(data);
    closeModal();
  };

  const getVenddor = (venddorDetails: Venddor) => {
    return (
      <View
        style={
          venddorDetails?.position === 1
            ? styles?.imageStyleOld
            : styles?.imageStyleNew
        }>
        <Image
          circular
          size={responsiveFontSize(13)}
          source={{uri: venddorDetails?.image}}
          placeHolderType={'User'}
        />
        <Text style={styles?.venddorStatusStyle}>{venddorDetails?.title}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header
        style={styles.header}
        iconStyle={styles.headerIconStyle}
        titleStyle={styles.headerTitle}
        title={data?.headerTitle}
        onBackPress={closeModal}
        translucent
      />
      <View style={styles.inContainer}>
        <View style={styles?.venndorView}>
          {data?.isSwitchVenddor ? (
            <>
              {getVenddor(data?.previousVenddor)}
              {getVenddor(data?.newVenddor)}
            </>
          ) : (
            <Image
              source={data?.image}
              resizeMode={'contain'}
              style={styles.venndorViewImage}
            />
          )}
        </View>
        <MiddleText
          isBold
          size={2.2}
          style={styles?.heading}
          text={data?.title}
          left
        />

        <MiddleText
          size={1.8}
          style={styles?.middleTextStyle}
          text={data?.description}
          left
        />

        <GradientButton
          style={styles.button}
          title={data?.buttonText}
          onPress={onConnectConfirm}
        />
      </View>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    width: responsiveWidth(100),
    height: '100%',
  },
  header: {
    paddingTop: 0,
    top: -responsiveHeight(3),
    borderBottomColor: 'rgba(256, 256, 256, 0.08)',
    borderBottomWidth: 0.3,
    paddingBottom: '2%',
    width: '95%',
    paddingLeft: 0,
    alignSelf: 'center',
  },
  headerIconStyle: {
    marginLeft: 0,
  },
  headerTitle: {
    fontSize: FONT_SIZE?.x2Large,
    textTransform: 'none',
  },
  inContainer: {
    paddingHorizontal: '10%',
    alignItems: 'center',
  },

  venndorView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: responsiveWidth(48),
    alignSelf: 'center',
    height: responsiveHeight(34),
  },
  venndorViewImage: {
    width: responsiveWidth(42),
    height: responsiveHeight(30),
  },

  venddorStatusStyle: {
    color: Colors?.lightText,
    fontSize: FONT_SIZE.extraSmall,
    alignSelf: 'center',
    marginTop: responsiveHeight(2),
    width: '70%',
    textAlign: 'center',
  },
  heading: {
    textTransform: 'none',
  },
  middleTextStyle: {
    textTransform: 'none',
    marginTop: '1%',
    marginBottom: responsiveHeight(8),
    lineHeight: responsiveHeight(2.2),
    fontFamily: Fonts?.light,
  },

  imageStyleOld: {
    position: 'absolute',
    left: 0,
    opacity: 0.5,
  },

  imageStyleNew: {
    position: 'absolute',
    right: 0,
    zIndex: 1,
  },

  button: {
    alignSelf: 'flex-start',
    height: responsiveHeight(5.5),
    borderRadius: responsiveHeight(1.3),
  },
});

export default SwitchVenddorConfirmation;
