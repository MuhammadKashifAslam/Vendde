import {Onfido, OnfidoCaptureType} from '@onfido/react-native-sdk';
import React, {useEffect, useRef} from 'react';
import {
  ActivityIndicator,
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
import {useDispatch, useSelector} from 'react-redux';
import {ItemContainer} from '../../Components';
import {FONT_SIZE, Identifiers, IOS, Toast_Types} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {Onfidos} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes/';
import {BORDERRADIUSNew} from '../../Themes/Helpers';
import {catchError} from '../../Utilities';

export interface Props {
  from?: any;
  isDisabled?: boolean;
  memberData?: any;
  type?: any;
  onFidoResult?(data): void;
  titleStyle?: any;
  descriptionStyle?: any;
  onfidoContainerStyle?: StyleProp<ViewStyle>;
}

const OnFido: React.FC<Props> = ({
  from,
  isDisabled,
  type,
  memberData,
  onFidoResult,
  titleStyle,
  descriptionStyle,
  onfidoContainerStyle,
}) => {
  const dispatch = useDispatch();
  const getOnfidoSDKToken = useSelector(
    (state: IState) => state?.user?.getOnfidoSDKToken
  );
  const getOnfidoStatus = useSelector(
    (state: IState) => state?.user?.getOnfidoStatus
  );
  const checkOnfidoResult = useSelector(
    (state: IState) => state?.user?.checkOnfidoResult
  );
  const user = useSelector((state: IState) => state.user.user);
  const statusCheck = useRef(true);
  useEffect(() => {
    dispatch(
      UserActions.getOnfidoStatusRequest(
        memberData || user?.userId,
        type === 'pipeLine' && setOnfidoResultstatically
      )
    );
  }, [memberData]);

  useEffect(() => {
    if (statusCheck.current) {
      statusCheck.current = false;
    } else {
      const application_id = IOS ? Identifiers?.ios : Identifiers?.android;
      dispatch(UserActions.getOnfidoSDKTokenRequest(application_id));
    }
  }, [getOnfidoStatus?.data]);

  const onBackCallOnfidoStatus = (data) => {
    dispatch(UserActions.getOnfidoStatusRequest(user?.userId));
    dispatch(UserActions.userdetailRequest());

    setTimeout(() => {
      if (!getOnfidoStatus?.loading) {
        dispatch(UserActions.checkOnfidoResultSuccess(data));
      }
    }, 100);
  };

  const checkOnSuccess = (response) => {
    let data = {
      documentType: 'driving_licence',
    };

    // document_id=18397a93-626c-42d8-95c6-45d68c11878a

    dispatch(
      UserActions.checkOnfidoResultRequest(
        data?.documentType,
        onBackCallOnfidoStatus
      )
    );
  };

  const setOnfidoResultstatically = (data) => {
    onFidoResult && onFidoResult(data);
  };

  const onfido = () => {
    if (!getOnfidoStatus?.loading || checkOnfidoResult?.loading) {
      if (getOnfidoSDKToken?.data) {
        Onfido.start({
          sdkToken: `${getOnfidoSDKToken?.data}`,

          flowSteps: {
            welcome: true,

            captureFace: {
              type: OnfidoCaptureType.PHOTO,
            },
            captureDocument: {},

            options: {
              useLiveDocumentCapture: true,
            },
          },
          onfidoPrimaryColor: '#383838',
          onfidoPrimaryButtonTextColor: 'green',
          onfidoPrimaryButtonColorPressed: 'yellow',
          onfidoAndroidStatusBarColor: '#808080',
        })
          .then(checkOnSuccess)
          .catch((err) => {
            console.warn('OnfidoSDK: Error:', err.code, err.message);
          });
      } else {
        catchError(
          __DEV__ ? 'SDK Token Failed' : 'We’re sorry. Something went wrong'
        );
      }
    } else {
      catchError('your Verification is already under Process');
    }
  };

  return (
    <View>
      {!from ? (
        <ItemContainer
          titleStyle={titleStyle}
          descriptionStyle={descriptionStyle}
          title={'ID Verification'}
          description={
            'Prove your identity, wherever you are, with just an ID and your face.'
          }>
          <TouchableOpacity
            style={styles?.onfidoStyle}
            onPress={onfido}
            disabled={
              getOnfidoStatus?.loading ||
              getOnfidoSDKToken?.loading ||
              checkOnfidoResult?.loading ||
              isDisabled
            }>
            <Onfidos
              height={responsiveHeight(10)}
              width={responsiveHeight(10)}
            />
          </TouchableOpacity>
          {checkOnfidoResult?.loading || getOnfidoStatus?.loading ? (
            <ActivityIndicator
              style={styles?.activityIndicator}
              size={responsiveFontSize(2)}
              color={Colors.white}
            />
          ) : (
            type !== 'pipeLine' && (
              <Text style={styles?.textStyle}>
                {getOnfidoStatus?.data?.isVerified
                  ? getOnfidoStatus?.data?.resultType === 'rejected'
                    ? `Identity Verification - Rejected`
                    : `Identity Verification - Clear` ||
                      'Identity Verification - Clear'
                  : 'Identity Verification - Not Verified '}
              </Text>
            )
          )}
        </ItemContainer>
      ) : (
        <View>
          {checkOnfidoResult?.loading || getOnfidoStatus?.loading ? (
            <ActivityIndicator
              style={styles?.activityIndicator}
              size={responsiveFontSize(2)}
              color={Colors.white}
            />
          ) : (
            <TouchableOpacity
              style={[
                from ? styles?.changeOnfidoStyle : styles?.onfidoStyle,
                onfidoContainerStyle,
              ]}
              onPress={onfido}
              disabled={
                getOnfidoStatus?.loading ||
                getOnfidoSDKToken?.loading ||
                checkOnfidoResult?.loading
              }>
              <Onfidos />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

// styles
const styles = StyleSheet.create({
  onfidoStyle: {
    height: responsiveHeight(7),
    width: responsiveWidth(85),
    backgroundColor: Colors?.white,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    borderRadius: responsiveFontSize(1.5),
  },
  textStyle: {
    color: Colors.flinksConnectedColor,
    fontSize: FONT_SIZE.extraSmall,
    marginTop: responsiveHeight(1),
    textTransform: 'uppercase',
    textAlign: 'right',
    fontFamily: Fonts.bold,
  },
  activityIndicator: {
    alignSelf: 'flex-end',
    marginTop: responsiveHeight(1),
    marginRight: responsiveWidth(10),
  },
  changeOnfidoStyle: {
    width: responsiveWidth(45),
    height: responsiveHeight(8),
    backgroundColor: Colors?.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...BORDERRADIUSNew,
    marginTop: responsiveHeight(3),
  },
});

export default OnFido;
