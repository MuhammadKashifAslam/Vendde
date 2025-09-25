import React, {useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  Button,
  DeactivateAccount,
  Flinks,
  Header,
  Image,
  Loader,
  MiddleText,
  Modal,
  Separator,
  VenddorActionSheet,
} from '../../Components';
import {getMetaData} from '../../Components/VenddorActionSheet/VenddorSheetHelper';

import {FONT_SIZE, UserRole} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
//eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {
  BORDERRADIUS,
  BORDERRADIUSNew,
  LISTPADDINGBOTTOM,
} from '../../Themes/Helpers';
import ConfirmationModal from './AccountContentComponents/ConfirmationModal/ConfirmationModal';

const Setting = ({navigation}: any) => {
  const VenddorActionSheetRef = useRef<RBSheet>(null);
  const dispatch = useDispatch();
  const userDetailRequest = useSelector(
    (state: IState) => state?.user?.userdetail
  );
  const user = useSelector((state: IState) => state?.user?.user);
  const removeConnectedVender = useSelector(
    (state: IState) => state?.user?.removeConnectedVender
  );

  const [muverDetails, setmuverDetails]: any = useState({});

  const [isConnected, setisConnected]: any = useState(false);
  useEffect(() => {
    let connectedVenddor = user?.connectedMuver;
    if (connectedVenddor) {
      setisConnected(true);
      setmuverDetails(connectedVenddor);
      setmodalData(getMetaData(connectedVenddor, connectedVenddor, 'UnMatch'));
      // u.rating =user?.connectedMuver?.connectedMuverRating
    } else {
      setisConnected(false);
      setmuverDetails(null);
    }
  }, [user]);

  const [unMAtchMember, setunMAtchMember]: any = useState(false);
  const [DeactivateFlinks, setDeactivateFlinks]: any = useState(false);
  const [modalData, setmodalData] = useState(null);

  const [Deactivate, setDeactivate]: any = useState(false);

  const unSave = () => {
    setDeactivateFlinks(false);
    setDeactivate(false);
  };
  const onPressDeActivateAccount = () => {
    dispatch(UserActions.deActivateAccountRequest());
    setDeactivate(false);
  };

  const umMatchVenddor = () => {
    setunMAtchMember(!unMAtchMember);
  };
  const removeVender = () => {
    umMatchVenddor();
    dispatch(
      UserActions.removeConnectedVenderRequest({
        userId: user?.connectedMuver?.userId,
      })
    );
  };

  const muverCard = (item: any) => {
    return (
      <View style={styles.sectionWrapper}>
        <Separator style={styles.separator} />
        <MiddleText style={styles.heading} isBold text={'Your Venddor'} />
        <View style={styles.cardContainer}>
          <View style={styles.cardImageWrapper}>
            <Image
              circular
              size={responsiveFontSize(8)}
              placeHolderType={'User'}
              style={styles.cardImage}
              source={{uri: item?.imageUrl}}
            />
            <MiddleText
              style={styles.cardName}
              text={item?.firstName + ' ' + item?.lastName}
            />
          </View>

          <Button
            onPress={openSheet}
            style={styles.unMatchButton}
            title={'Unmatch'}
            titleStyle={styles.unMatchButtonTitle}
          />
        </View>
      </View>
    );
  };

  const openSheet = () => {
    VenddorActionSheetRef?.current?.open();
  };
  const closeSheet = () => {
    VenddorActionSheetRef?.current?.close();
  };

  const onButtonPress = () => {
    //  umMatchVenddor();
    dispatch(
      UserActions.removeConnectedVenderRequest({
        userId: user?.connectedMuver?.userId,
      })
    );
    closeSheet();
  };

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'Account Content'}
        onBackPress={navigation.goBack}
      />
      {userDetailRequest?.loading || removeConnectedVender?.loading ? (
        <Loader loading={true} />
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={LISTPADDINGBOTTOM}
          nestedScrollEnabled>
          <View style={styles?.sectionWrapper}>
            <MiddleText style={styles.heading} isBold text={'Flinks'} />

            <Flinks type={'deactivate'} />
          </View>

          {user?.roleId === UserRole?.member &&
            isConnected &&
            muverCard(muverDetails)}

          <View style={styles.sectionWrapper}>
            <Separator style={styles.separator} />
            <MiddleText style={styles.heading} isBold text={'Vendde Account'} />
            <MiddleText
              style={styles.reactivateText}
              textTransform={'none'}
              size={1.8}
              text={
                'You can reactivate your account by signing up using the same email,and we will restore as much information as we can. (Information is purged on a monthly basis)'
              }
              left
            />

            <DeactivateAccount type={'DeactivateAccount'} />
            <DeactivateAccount />
          </View>
        </ScrollView>
      )}

      <Modal visible={DeactivateFlinks} closeModal={unSave}>
        <ConfirmationModal
          closeModal={unSave}
          onPressYes={unSave}
          subTitle={
            'By clicking YES, you agree that your financial information will no longer be linked with VENDDE.'
          }
          title={'Are you sure you want to remove Flinks?'}
        />
      </Modal>

      <VenddorActionSheet
        closeSheet={closeSheet}
        data={modalData}
        type={'UnMatch'}
        onButtonPress={onButtonPress}
        ref={VenddorActionSheetRef}
      />

      <Modal visible={unMAtchMember} closeModal={umMatchVenddor}>
        <ConfirmationModal
          closeModal={umMatchVenddor}
          onPressYes={removeVender}
          type={'unMatchVenddor'}
          venddorInfo={user?.connectedMuver}
          subTitle={
            ' By clicking YES, you agree to unmatch from your current connected venddor.'
          }
          title={`Are you sure you want to unmatch from ${
            user?.connectedMuver?.firstName +
            ' ' +
            user?.connectedMuver?.lastName
          }?`}
        />
      </Modal>

      <Modal visible={Deactivate} closeModal={unSave}>
        <ConfirmationModal
          closeModal={unSave}
          onPressYes={onPressDeActivateAccount}
          subTitle={
            'By clicking YES, you agree that some of your data may be lost due to deactivation.'
          }
          title={'Are you sure you want to deactivate your account?'}
        />
      </Modal>
    </View>
  );
};
export default Setting;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: '5%',
  },
  subsubContainer: {
    marginHorizontal: '5%',
    marginBottom: '20%',
  },
  unmatchButtonContainer: {
    marginBottom: '10%',
  },
  colorfulltext: {
    paddingLeft: '5%',
    color: Colors.favorite,
    marginTop: 0,
  },

  searchButton: {
    backgroundColor: Colors.black,
    ...BORDERRADIUS,
  },

  noVehicleWrapper: {alignItems: 'center'},
  noVehicleText: {color: Colors.white, fontSize: FONT_SIZE.small},
  vehicleDetail: {marginVertical: '10%'},
  garageItemsWrapper: {
    maxHeight: 350,
  },

  reactivateText: {
    color: Colors.darkText,
    lineHeight: responsiveHeight(2.5),
    marginTop: 0,
    marginBottom: '10%',
  },

  loaderStyle: {
    paddingTop: responsiveHeight(5),
  },

  sectionWrapper: {
    marginTop: responsiveHeight(2.5),
  },

  cardContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '3%',
    ...BORDERRADIUSNew,
  },

  cardImageWrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    alignItems: 'center',
    marginBottom: '6%',
    marginTop: '3%',
    paddingLeft: '5%',
  },

  cardName: {
    fontSize: FONT_SIZE.small,
    marginVertical: 0,
    textAlign: 'left',
    paddingLeft: '5%',
  },

  cardTitle: {
    fontSize: responsiveFontSize(2),
    color: Colors?.white,
    fontFamily: Fonts.bold,
    paddingBottom: '7%',
    textTransform: 'uppercase',
  },

  cardImage: {
    height: '100%',
    width: '100%',
  },
  unMatchButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    ...BORDERRADIUSNew,
  },

  unMatchButtonTitle: {
    textTransform: 'capitalize',
  },

  heading: {
    alignSelf: 'flex-start',
    textAlign: 'left',
    fontSize: FONT_SIZE.x2Large,
    marginBottom: '3%',
  },
  separator: {
    alignSelf: 'center',
    width: '100%',
    marginVertical: '5%',
  },
});
