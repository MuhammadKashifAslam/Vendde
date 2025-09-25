import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSelector, useDispatch} from 'react-redux';
import {Header, Image, Loader, Rating} from '../../Components';
import {FONT_SIZE, Toast_Types} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';

import {catchError} from '../../Utilities';
const SpecialEvents = ({navigation}: any) => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state.user.user);
  const subscribeEvent = useSelector(
    (state: IState) => state?.user?.subscribeEvent
  );

  const getSpecialEvents = useSelector(
    (state: IState) => state?.user?.getSpecialEvents
  );

  const onErrorQRCode = (error: any) => {
    catchError(error, Toast_Types.error);
  };

  useEffect(() => {
    let payload = {
      eventId: getSpecialEvents?.data && getSpecialEvents?.data[0]?.id,
      userId: user?.userId,
    };

    dispatch(UserActions.subscribeEventRequest(payload));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      <Header
        type={'Setting_Header'}
        title={'SPECIAL EVENTS'}
        onBackPress={navigation.goBack}
      />
      <View style={styles?.mainViewStyle}>
        <Image
          style={styles?.cardImage}
          circular
          size={responsiveFontSize(16)}
          source={{
            uri: user?.imageUrl ? user?.imageUrl : '',
          }}
          placeHolderType={'User'}
        />
        <Text style={styles?.textStyle}>MEMBER</Text>
        <Text style={styles?.nameStyle}>
          {user?.firstName + ' ' + user?.lastName}
        </Text>
        <Rating
          disabled
          type={'Text'}
          rating={user?.rating || user?.averageRating}
        />
      </View>

      {subscribeEvent?.loading ? (
        <Loader loading={true} />
      ) : subscribeEvent?.data?.membershipCode ? (
        <View style={styles?.QrStyle}>
          <QRCode
            value={subscribeEvent?.data?.membershipCode}
            size={responsiveFontSize(26)}
            color={Colors?.black}
            backgroundColor={Colors?.white}
            onError={onErrorQRCode}
          />
        </View>
      ) : (
        <Text style={styles.noQRData}>QR Not Available</Text>
      )}
      {!subscribeEvent?.loading && (
        <Text style={[styles?.nameStyle, styles?.title]}>
          {getSpecialEvents?.data && getSpecialEvents?.data?.length
            ? getSpecialEvents?.data[0].title
            : 'Vendde Launch'}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  cardImage: {
    height: '100%',
    width: '100%',
    borderWidth: responsiveFontSize(0.2),
    backgroundColor: Colors?.gray,
    borderColor: Colors?.grey,
  },
  mainViewStyle: {
    alignItems: 'center',
    paddingTop: responsiveHeight(8),
    width: responsiveWidth(90),
    alignSelf: 'center',
  },
  textStyle: {
    color: Colors?.white,
    paddingTop: responsiveHeight(2),
    fontSize: FONT_SIZE.medium,
  },
  nameStyle: {
    color: Colors?.white,
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.x3Large,
    fontWeight: 'bold',
  },
  QrStyle: {
    alignSelf: 'center',
    marginTop: responsiveHeight(5),
    paddingTop: responsiveHeight(2),
    paddingBottom: responsiveHeight(2),
    width: responsiveWidth(54),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors?.white,
  },
  title: {
    textAlign: 'center',
    fontSize: FONT_SIZE.x2Large,
    paddingTop: responsiveHeight(1.5),
  },
  noQRData: {
    fontSize: FONT_SIZE?.large,
    color: Colors.darkText,

    alignSelf: 'center',
    paddingVertical: '15%',
    fontFamily: Fonts?.bold,
    textTransform: 'uppercase',
  },
});

export default SpecialEvents;
