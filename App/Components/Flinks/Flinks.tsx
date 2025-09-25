import React, {useEffect, useState} from 'react';
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import {FLinksConnected, Header, Loader, MiddleText, Modal} from '..';
import {FONT_SIZE, IOS} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {Flinks as FlinksIcon} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  isConnected?: boolean;
  type?: '' | 'deactivate';
  data?: any;
  memberData?: any;
  from?: any;
  setFlinksStatus?(data): any;
  style?: StyleProp<ViewStyle>;
  flinksContainer?: StyleProp<ViewStyle>;
}

{
  /* <meta name="viewport" content="initial-scale=1.23">
</meta>
 */
}

const FlinkModal = {
  html: `<html>
  <body style="background-color:${Colors.primary}">
    <meta name="viewport" content="initial-scale=1">
        <iframe class="flinksconnect"  position: absolute; height="100%" ; width="99%"
        style="background-color:${Colors.primary}"
           src="https://vendde-iframe.private.fin.ag/v2/?demo=false&institutionsLocation=ca&closeEnable=true&customerName=Vendde&consentEnable=true">
        </iframe>
        </meta>
      
      <script>
         window.addEventListener('message', function(e) {
            window.ReactNativeWebView.postMessage(JSON.stringify(e.data))
           });

        </script>
        </body>
      </html>`,
};

const FlinksConnectedModal = () => {
  return <View style={styles.flinksModal}></View>;
};

const Flinks: React.FC<Props> = ({
  isConnected: connected,
  type,
  data,
  memberData,
  from,
  style,
  setFlinksStatus,
  flinksContainer,
}) => {
  const dispatch = useDispatch();

  const [showSuccessModal, setshowSuccessModal] = useState(false);
  const [modalVisible, setmodalVisible] = useState(false);
  const [isConnected, setisConnected] = useState(false);
  const addFlinksCredentials = useSelector(
    (state: IState) => state?.user.addFlinksCredentials
  );

  const userId = useSelector((state: IState) => state?.user?.user?.userId);

  const isFlinksConnected = useSelector(
    (state: IState) =>
      state?.user?.getConnectedAccountDetails?.isFlinksConnected
  );

  const getConnectedAccountDetails = useSelector(
    (state: IState) => state?.user?.getConnectedAccountDetails
  );

  const removeFlinksAccount = useSelector(
    (state: IState) => state?.user?.removeFlinksAccount
  );

  const [flinkModalVisible, setflinkModalVisible] = useState(false);

  const openModal = () => {
    setmodalVisible(true);
    setflinkModalVisible(true);
    setshowSuccessModal(false);
  };

  const closeModal = () => {
    setmodalVisible(false);
    setflinkModalVisible(true);
    setshowSuccessModal(false);
  };

  const toggleModal = () => {
    setflinkModalVisible((p) => !p);
  };

  const onResponse = (response) => {
    toggleModal();
    // let res = {
    //   step: 'REDIRECT',
    //   url: 'https://vendde6036.connect.flinks.dev/v2/Result/FlinksCapital?thank-you=true&loginId=d75e6a81-081e-423c-5620-08d9f13dfc76&institution=FlinksCapital',
    //   loginId: 'd75e6a81-081e-423c-5620-08d9f13dfc76',
    //   requestId: '2def960e-98d0-4fb7-b493-31f4aef8cb16',
    //   institution: 'FlinksCapital',
    // };

    let payload = {
      flinkLoginId: response?.loginId,
      institution: response?.institution,
    };
    dispatch(UserActions.addFlinksCredentialsRequest(payload, onSuccess));
  };

  const onSuccess = () => {
    setisConnected(true);
    setflinkModalVisible(false);
    setshowSuccessModal(true);
  };

  const flinksOnSuccess = (data) => {
    setFlinksStatus && setFlinksStatus(data);
  };

  useEffect(() => {
    if (from === 'pipeLine') {
      dispatch(
        UserActions.getConnectedAccountDetailsRequest(
          data?.userId,
          flinksOnSuccess
        )
      );
    } else {
      if (!(isFlinksConnected || isConnected)) {
        if (data) {
          dispatch(UserActions.getConnectedAccountDetailsRequest(data?.userId));
        } else {
          dispatch(UserActions.getConnectedAccountDetailsRequest(userId));
        }
      }
      setisConnected(isFlinksConnected);
    }
  }, [isFlinksConnected]);

  const deactivateAccount = () => {
    //can pass flinkLogin id in this but not working now
    dispatch(UserActions.removeFlinksAccountRequest(userId));
  };

  const onMessage = (message) => {
    let response = JSON.parse(message.nativeEvent.data);
    if (response.step === 'REDIRECT') {
      onResponse(response);
    }
  };

  const numberOfAccounts = () => {
    return (
      <Text style={styles.noOfAccounts}>
        {getConnectedAccountDetails?.numberOfAccounts}
        {' account'}
        {`${getConnectedAccountDetails?.numberOfAccounts > 1 ? 's ' : ' '}`}
        connected
      </Text>
    );
  };

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        disabled={data}
        style={[
          styles.flinksBackGround,
          flinksContainer,
          type === 'deactivate' && isConnected && styles.deactiveFlinks,
        ]}
        onPress={
          type === 'deactivate' && isConnected ? deactivateAccount : openModal
        }>
        {addFlinksCredentials?.loading || removeFlinksAccount?.loading ? (
          <Loader loading={true} />
        ) : type === 'deactivate' && isConnected ? (
          <>
            <Text style={styles.FlinksButtonTitle}>Deactivate</Text>

            {/* <Text style={styles.FlinksButtonTitle}>Deactivate</Text>
            <FlinksIcon
              width={responsiveFontSize(7)}
              height={responsiveFontSize(7)}
              color={'white'}
            /> */}
          </>
        ) : (
          <FlinksIcon
            color={'white'}
            height={responsiveHeight(8.5)}
            width={responsiveHeight(8.5)}
          />
        )}
      </TouchableOpacity>

      {(type === 'deactivate' || isConnected) && from !== 'pipeLine'
        ? numberOfAccounts()
        : isConnected &&
          from !== 'pipeLine' && (
            <MiddleText isBold text={'Connected'} style={styles.Connected} />
          )}

      <Modal
        statusBarTranslucent={true}
        visible={modalVisible}
        closeModal={closeModal}>
        {flinkModalVisible && (
          <View style={styles.webViewContainer}>
            <Header
              style={styles.header}
              title={'Connect Your Account'}
              onBackPress={closeModal}
            />
            <WebView
              androidLayerType={'hardware'}
              scrollEnabled={false}
              startInLoadingState
              javaScriptEnabled={true}
              onMessage={onMessage}
              style={styles.webView}
              source={{
                ...FlinkModal,
              }}
              onError={(error) => console.error(error)}
            />
          </View>
        )}

        {showSuccessModal && (
          <FLinksConnected
            closeModal={closeModal}
            numberOfAccounts={numberOfAccounts}
          />
        )}
      </Modal>
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flinksBackGround: {
    width: '100%',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    height: responsiveHeight(7),
    overflow: 'hidden',
    backgroundColor: Colors.flinks,
    borderRadius: responsiveFontSize(1.5),
  },
  deactiveFlinks: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: Colors.flinks,
    width: '100%',
    marginVertical: '0%',
  },
  FlinksButtonTitle: {
    color: 'white',
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    fontSize: FONT_SIZE.medium,
  },

  noOfAccounts: {
    color: 'white',
    fontFamily: Fonts.light,
    textAlign: 'center',
    fontSize: FONT_SIZE.extraSmall,

    marginTop: responsiveHeight(0.5),
  },
  noOfAccountConnected: {
    fontFamily: Fonts.light,
    fontSize: FONT_SIZE.small,
  },
  counts: {},
  Connected: {
    color: Colors.flinksConnectedColor,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(0.2),
    textTransform: 'uppercase',
    textAlign: 'right',
  },
  webViewContainer: {
    flex: 1,

    width: responsiveWidth(100),
  },
  header: {
    backgroundColor: Colors.primary,
  },
  webView: {
    width: responsiveWidth(100),
    backgroundColor: 'black',
    fontSize: responsiveFontSize(1),
    resizeMode: 'stretch',
  },
});

export default Flinks;
