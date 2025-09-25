import React, {useContext, useEffect, useRef, useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  CardComponent,
  Header,
  MiddleText,
  NavigationButton,
  ReviewsLoader,
  Loader,
  AvoideKeyBoard,
} from '../../Components';
import Message from '../../Components/MessageForm/MessageFormComp';
import {FONT_SIZE, Toast_Types} from '../../Constants';
import {
  ChatActions,
  FunnelActions,
  MuverActions,
} from '../../Constants/ActionNames';
import {ChatContext} from '../../Context';
// eslint-disable-next-line
import {IState} from '../../Models';
import {ROUTE} from '../../Navigation/RouteNames';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {catchError, GetUniqueChannelName, onCall} from '../../Utilities';
export const ValueStep1Screen = ({navigation}: any) => {
  const dispatch = useDispatch();
  const ChatContextState: any = useContext(ChatContext);

  const funnelMuver = useSelector(
    (state: IState) => state?.funnel?.funnelMuver
  );
  const user = useSelector((state: IState) => state?.user?.user);

  const scrollRef: any = useRef<ScrollView>(null);

  const [muverLoading, setMuverLoading]: any = useState(true);
  const [selectedItem, setselectedItem]: any = useState('');
  const [MsgWrite, setMsgWrite]: any = useState(null);
  const [funnelMuverList, setFunnelMuverList]: any = useState({});
  const [messageLoader, setmessageLoader]: any = useState(false);
  const goToNextScreen = () => {
    navigation.navigate(ROUTE.VehicleModal, {
      screen: ROUTE.GetValuationsValue,
    });
  };

  const getToken = (onSuccess?: any) => {
    const payload = {
      userId: user?.userId,
      param: null,
    };
    dispatch(ChatActions.initiateChatRequest(payload, '', onSuccess));
  };
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', goBack);
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const goBack = () => {
    dispatch(FunnelActions.setFunnelMuver({}));
  };
  const addVendealer = async (list: any) => {
    ChatContextState.addVendealer(
      GetUniqueChannelName(user?.userId, funnelMuverList?.userId),
      list
    );
  };
  const saveChannel = async () => {
    dispatch(MuverActions.getAllVendealersRequest('', addVendealer));
  };
  useEffect(() => {
    if (funnelMuver?.firstName) {
      setFunnelMuverList(funnelMuver);
      setMuverLoading(false);
    } else {
      setMuverLoading(false);
    }
  }, [funnelMuver]);

  const onSend = () => {
    setmessageLoader(true);

    let payload = {
      instance: GetUniqueChannelName(user?.userId, funnelMuverList?.userId),
      message: MsgWrite.trim(),
    };

    ChatContextState.sendMessage(
      MsgWrite.trim(),
      funnelMuverList?.userId,
      user?.userId,
      {
        authorImg: user?.imageUrl,
      },
      payload,
      funnelMuverList?.email
    )
      .then(() => {
        saveChannel();
        setMsgWrite(null);
        catchError('Message sent successfully', Toast_Types.success);
      })
      .catch(() => {
        catchError('something went wrong', Toast_Types.error);
      });
    // dispatch(ChatActions.addFirstMessageBitTrueRequest(payload));

    setmessageLoader(false);
  };

  return (
    <View style={styles.container}>
      <Header onBackPress={navigation?.goBack} style={styles?.color} />
      <Loader fullScreen loading={messageLoader} />
      <AvoideKeyBoard>
        <ScrollView ref={scrollRef}>
          <MiddleText
            isBold
            size={2.2}
            text={`Connect with a Venddor`}
            style={styles.selectPreferedAddress}
          />
          <Text style={styles?.matchedTextStyle}>
            You have been matched with…
          </Text>

          {muverLoading ? (
            <View style={styles.viewOfReviewLoader}>
              <ReviewsLoader
                Length={1}
                containerStyle={styles.containerStyle}
              />
            </View>
          ) : funnelMuverList?.firstName ? (
            <CardComponent
              item={funnelMuverList ? funnelMuverList : {}}
              selectedItem={selectedItem}
              TitleStyle={styles.TitleStyle}
              hideDescription
              hideReview={false}
              descriptionWithPhone
            />
          ) : null}

          <View style={styles.MessageView}>
            <Text style={styles.ArhamText}>
              {muverLoading
                ? null
                : `Chat with ${funnelMuverList?.firstName} (optional)`}
            </Text>
          </View>
          {
            <Message
              Message={(val: any) => {
                setMsgWrite(val);
                scrollRef.current.scrollTo({
                  y: responsiveFontSize(40),
                  animated: true,
                });
              }}
              iswrite={MsgWrite}
              value={MsgWrite}
              onCallMuver={() =>
                onCall(funnelMuver?.phoneNumber || funnelMuver?.cellNumber)
              }
              MsgWrite={MsgWrite}
              onSend={onSend}
              from={ROUTE.VALUESTEP1SCREEN}
              TextInputStyle={styles?.TextInputColor}
            />
          }
          <NavigationButton
            onNextPressed={goToNextScreen}
            onBackPressed={navigation?.goBack}
          />
        </ScrollView>
      </AvoideKeyBoard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.blackLight,
  },
  color: {
    backgroundColor: Colors.transparent,
  },
  titleStyle: {
    marginLeft: responsiveWidth(4),
  },
  MessageView: {
    flex: 0.5,
  },
  containerStyle: {
    marginTop: responsiveHeight(0.5),
    margin: responsiveWidth(2),
    width: '100%',
  },
  selectPreferedAddress: {
    bottom: responsiveWidth(3),
  },
  TitleStyle: {
    marginLeft: responsiveWidth(1.6),
  },
  TextInputColor: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    ...BORDERRADIUSNew,
  },
  ArhamText: {
    fontSize: FONT_SIZE.medium,
    color: 'white',
    marginTop: responsiveHeight(2),
    marginLeft: responsiveWidth(6),
    fontFamily: Fonts.light,
  },
  viewOfReviewLoader: {
    paddingTop: responsiveHeight(2),
  },

  matchedTextStyle: {
    color: Colors?.white,
    fontSize: FONT_SIZE.small,
    alignSelf: 'center',
    fontFamily: Fonts.light,
    bottom: responsiveHeight(3.5),
  },
});
