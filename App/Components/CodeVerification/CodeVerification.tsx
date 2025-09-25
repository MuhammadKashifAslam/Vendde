import React, {useEffect, useState} from 'react';
import {
  Animated as Reanimated,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import LinearGradient from 'react-native-linear-gradient';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {AvoideKeyBoard, Button, Header, Timer} from '..';
import {contactUsNumber, FONT_SIZE} from '../../Constants';
import {UserActions} from '../../Constants/ActionNames';
import {FACodeVerificationIcon, Refresh} from '../../Images/SVGIcons/SvgIcons';
import {IState} from '../../Models';
import {Colors} from '../../Themes';
import {BORDERRADIUS} from '../../Themes/Helpers';
import {onMessage} from '../../Utilities';
export const CELL_SIZE = 70;
export const CELL_BORDER_RADIUS = 8;
export const DEFAULT_CELL_BG_COLOR = '#fff';
const {Text: AnimatedText} = Reanimated;
const CELL_COUNT = 4;

const CodeVerification: React.FC<Props> = ({
  onBecomeVenddor,
  onCrossPress,
  password,
  from,
}) => {
  const dispatch = useDispatch();

  const user = useSelector((state: IState) => state.user.user);
  const loginResponse = useSelector(
    (state: IState) => state?.auth?.setLoginResponse
  );

  const [value, setValue] = useState('');
  const [showResend, setshowResend] = useState(false);
  const ref = useBlurOnFulfill({value, cellCount: CELL_COUNT});
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const animation = useSharedValue(0);
  const renderCell = ({index, symbol, isFocused}: any) => {
    return (
      <AnimatedText
        key={index}
        style={[styles.cell]}
        onLayout={getCellOnLayoutHandler(index)}>
        {symbol || (isFocused ? <Cursor /> : null)}
      </AnimatedText>
    );
  };
  const contactUs = () => {
    onMessage(contactUsNumber);
  };
  useEffect(() => {
    dispatch(UserActions.sendTwoWayRequest(user?.userId));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const startAnimation = () => {
    animation.value = 0;
    animation.value = withTiming(360, {
      duration: 600,
    });
  };
  const reSendCode = () => {
    startAnimation();
    setTimeout(() => {
      dispatch(UserActions.sendTwoWayRequest(user?.userId));
      setshowResend(false);
    }, 300);
  };

  const onPressVerify = () => {
    let payload = {
      user: user,
      code: value,
      password: password,
      from: from ? from : null,
      loginResponse: loginResponse ? loginResponse : null,
    };

    dispatch(UserActions.verifyTwoFactorRequest(payload, onBecomeVenddor));
  };
  const onEndReach = () => {
    setshowResend(true);
  };

  const isVerifyButtonDisable = () => {
    return !value || value.length < 4;
  };
  const rotation = useDerivedValue(() => {
    return interpolate(animation.value, [0, 360], [0, 360]);
  });
  const animationStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotateZ: rotation.value + 'deg',
        },
      ],
    };
  });

  return (
    <AvoideKeyBoard>
      <LinearGradient
        colors={[Colors.interestedMemberButton, Colors.videoCard]}
        start={{x: 0.5, y: 0}}
        end={{x: 0.5, y: 1}}
        style={styles.container}>
        <Header onBackPress={onCrossPress} translucent />
        <ScrollView>
          <View style={styles.mainContentView}>
            <View style={styles.svgWrapper}>
              <FACodeVerificationIcon
                color={Colors.white}
                width={responsiveFontSize(6)}
                height={responsiveFontSize(6)}
              />
            </View>

            <Text style={styles.titleStyle}>
              Two-Factor Authentication Code
            </Text>

            <CodeField
              ref={ref}
              {...props}
              value={value}
              onChangeText={setValue}
              cellCount={CELL_COUNT}
              rootStyle={styles.codeFieldRoot}
              keyboardType="number-pad"
              textContentType="oneTimeCode"
              renderCell={renderCell}
            />
            <Button
              disabled={isVerifyButtonDisable()}
              onPress={onPressVerify}
              title={'Verify'}
              style={styles.AuthenticationButton}
            />
            {showResend ? (
              <TouchableOpacity
                style={styles.resendWrapper}
                onPress={reSendCode}>
                <Text style={styles.resendCodeText}>Resend Code</Text>
                <Animated.View style={animationStyle}>
                  <Refresh
                    height={responsiveFontSize(3)}
                    width={responsiveFontSize(3)}
                    fill={Colors.white}
                  />
                </Animated.View>
              </TouchableOpacity>
            ) : (
              <Timer Minutes={2} onEndReach={onEndReach} />
            )}
          </View>
          <View style={styles.bottomTextStyle}>
            <Text style={styles.questionText}>Haven’t received your code?</Text>
            <Text style={styles.middleText}>
              Authenticate with your app or enter a backup code above
            </Text>

            <View style={styles.lastLineWrapper}>
              <Text style={styles.firstHalfText} onPress={contactUs}>
                Contact us
              </Text>
              <Text style={styles.secondHalf}> if you’re locked out.</Text>
            </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </AvoideKeyBoard>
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
  bottomTextStyle: {
    justifyContent: 'flex-end',
    flex: 1,
    alignItems: 'center',
    marginBottom: responsiveHeight(5),
  },
  resendWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: responsiveHeight(2),
  },
  firstHalfText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    textDecorationLine: 'underline',
  },
  questionText: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontWeight: 'bold',
  },
  secondHalf: {color: Colors.white, fontSize: FONT_SIZE.small},
  middleText: {color: Colors.white, fontSize: FONT_SIZE.small},
  lastLineWrapper: {flexDirection: 'row'},
  mainContentView: {alignItems: 'center', height: responsiveHeight(80)},
  AuthenticationButton: {
    width: responsiveWidth(85),
    backgroundColor: Colors.primaryButton,
    ...BORDERRADIUS,
    justifyContent: 'center',
    marginTop: responsiveHeight(2),
    alignSelf: 'center',
  },
  svgWrapper: {
    backgroundColor: Colors.darkPurple,
    padding: responsiveFontSize(3),
    borderRadius: responsiveFontSize(6),
    marginTop: responsiveFontSize(12),
  },
  titleStyle: {
    color: Colors.white,
    paddingTop: responsiveFontSize(5),
    fontSize: FONT_SIZE.small,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  resendCodeText: {
    color: Colors.white,
    paddingRight: responsiveHeight(2),
    fontSize: FONT_SIZE.large,
  },
  root: {flex: 1, padding: 20},
  codeFieldRoot: {marginTop: 20},
  cell: {
    width: 40,
    height: 40,
    lineHeight: 38,
    fontSize: 24,
    borderWidth: 2,
    borderColor: '#00000030',
    textAlign: 'center',
  },
  focusCell: {
    borderColor: '#000',
  },

  cell: {
    marginHorizontal: 8,
    height: CELL_SIZE,
    width: CELL_SIZE,
    lineHeight: CELL_SIZE - 5,
    ...Platform.select({web: {lineHeight: 65}}),
    fontSize: 30,
    textAlign: 'center',
    borderRadius: CELL_BORDER_RADIUS,
    color: '#3759b8',
    backgroundColor: '#fff',

    // IOS
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    // Android
    elevation: 3,
  },

  title: {
    paddingTop: 50,
    color: '#000',
    fontSize: 25,
    fontWeight: '700',
    textAlign: 'center',
    paddingBottom: 40,
  },
  icon: {
    width: 217 / 2.4,
    height: 158 / 2.4,
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  subTitle: {
    paddingTop: 30,
    color: '#000',
    textAlign: 'center',
  },
  nextButton: {
    marginTop: 30,
    borderRadius: 60,
    height: 60,
    backgroundColor: '#3557b7',
    justifyContent: 'center',
    minWidth: 300,
    marginBottom: 100,
  },
  nextButtonText: {
    textAlign: 'center',
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
  },
});

export default CodeVerification;
