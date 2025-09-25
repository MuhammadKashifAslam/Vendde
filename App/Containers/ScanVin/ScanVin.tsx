import {useFocusEffect} from '@react-navigation/native';
import React, {useEffect, useRef, useState} from 'react';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useDispatch, useSelector} from 'react-redux';
import {
  AvoideKeyBoard,
  GradientButton,
  Header,
  Loader,
  Scandit,
  StatusBar,
  TextInput,
} from '../../Components';
import {FONT_SIZE, IOS, PermissionRequest} from '../../Constants';
import {FunnelActions, VehicleActions} from '../../Constants/ActionNames';
// eslint-disable-next-line
import {IState} from '../../Models';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew, PICKERBORDERRADIUS} from '../../Themes/Helpers';
import {catchError, checkPermission} from '../../Utilities';
import SlideToOpen from './SlideToOpen';
const ScanVinScreen = ({navigation}: any) => {
  const getVehicleDataLoading = useSelector(
    (state: IState) => state?.vehicle?.getVehicleData?.loading
  );
  const VenddeContactActionSheetRef = useRef<RBSheet>(null);

  const closeSheet = () => {
    VenddeContactActionSheetRef?.current?.close();
  };

  const [showOptions, setshowOptions] = useState(false);
  const [text, setText] = useState('');
  const [PaddingBottom, setPaddingBottom] = useState(0);
  const [allowCapture, setallowCapture] = useState(false);

  const dispatch = useDispatch();

  const goToNextScreen = () => {
    closeSheet();
    dispatch(VehicleActions.resetVehicleRedux());
    dispatch(FunnelActions.resetFunnelRedux());
    if (text?.replace(/^\s+|\s+$/g, '') === '') {
      catchError('Enter vin');
      return;
    }
    let data = {
      vin: text,
    };
    dispatch(VehicleActions.addVehicleField(data, true));
    dispatch(VehicleActions.getGarageItemByVinRequest(text, navigation));
  };

  const onCapturedValue = (vin: any) => {
    if (vin.length > 17) {
      vin = vin.substring(1);
    }
    setText(vin);
    setshowOptions(true);
    isFullShow();
  };

  const onFocus = () => {
    setallowCapture(true);
  };
  const onBlur = () => {
    setallowCapture(false);
  };
  const isFullShow = () => {
    VenddeContactActionSheetRef?.current?.open();
  };

  const component = () => {
    return (
      <>
        <View style={styles.info}>
          <Text style={styles.step}>Scan VIN</Text>
          <Text style={styles.point}>
            {`Locate VIN sticker inside driver side door or at the bottom of the windshield on the driver’s side.\n\n\nLine up the 17 digit Vehicle Identification Number inside the scanner, or type it in manually below.`}
          </Text>
        </View>
        <View style={styles.customStyle}>
          <View
            style={[
              styles.textInputWrapoper,
              text.length >= 17 && styles?.borderColorChange,
            ]}>
            <AvoideKeyBoard>
              <TextInput
                maxLength={17}
                selectTextOnFocus={true}
                autoCapitalize={'characters'}
                style={styles.input}
                onChangeText={setText}
                numberOfLines={1}
                placeholder={'Type VIN manually'}
                placeholderTextColor={Colors.white}
                value={text || ''}
              />
            </AvoideKeyBoard>
          </View>
          <TouchableOpacity onPress={goToNextScreen}>
            <GradientButton
              disabled={text.length !== 17}
              style={[
                styles.button,
                text && text.length >= 17 && styles.doneEnabled,
              ]}
              title={'Next'}
              onPress={goToNextScreen}
            />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  const openModal = () => {
    setallowCapture(true);
  };

  useEffect(() => {
    checkPermission(PermissionRequest.CAMERA, openModal);
  }, []);

  useFocusEffect(() => {
    const unsubscribeFocus = navigation.addListener('focus', () => {
      onFocus();
    });

    const unsubscribeBlur = navigation.addListener('blur', () => {
      onBlur();
    });
    unsubscribeFocus();
    unsubscribeBlur();
  });

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (e: KeyboardEvent) => {
        setPaddingBottom(responsiveHeight(IOS ? 35 : 0)); // or some other action
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setPaddingBottom(StatusBar.currentHeight); // or some other action
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const showScandit = () => {
    return allowCapture && (!__DEV__ || !IOS);
  };

  return (
    <View style={styles.container}>
      <StatusBar />
      <Header
        onBackPress={navigation.goBack}
        title={'Scan VIN'}
        titleStyle={styles?.titleStyle}
      />

      <ScrollView
        bounces={false}
        disableScrollViewPanResponder={true}
        style={{
          width: responsiveWidth(100),
          paddingBottom: PaddingBottom,
        }}
        contentContainerStyle={styles.contentContainerStyle}
        keyboardShouldPersistTaps="handled"
        removeClippedSubviews={false}>
        {showScandit() && (
          <Scandit allowScan={showOptions} capturedValue={onCapturedValue} />
        )}

        <Loader fullScreen loading={getVehicleDataLoading} />

        <SlideToOpen
          closeSheet={closeSheet}
          ref={VenddeContactActionSheetRef}
          setshowOptions={setshowOptions}
          showOptions={showOptions}
          component={component()}
        />
      </ScrollView>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  input: {
    color: Colors.white,
    textTransform: 'none',
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    minWidth: responsiveWidth(40),
    textAlign: 'center',
    alignSelf: 'center',
    height: responsiveHeight(6.5),
  },
  textInputWrapoper: {
    borderWidth: responsiveFontSize(0.2),
    borderColor: Colors.interestedMemberButton,
    ...PICKERBORDERRADIUS,
    height: responsiveHeight(6.5),
    marginVertical: responsiveHeight(2),
    width: responsiveWidth(88),
    backgroundColor: Colors.black,
  },
  ArrowViewStyle: {
    width: responsiveWidth(100),
    alignSelf: 'center',
  },

  button: {
    backgroundColor: Colors.primaryBgColor,
    width: responsiveWidth(88),
    marginTop: responsiveHeight(2),
    ...BORDERRADIUSNew,
    alignItems: 'center',
  },

  info: {
    marginTop: '10%',
    width: responsiveWidth(85),
    alignSelf: 'center',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  step: {
    color: Colors.white,
    fontSize: FONT_SIZE.x1Large,
    fontFamily: Fonts.bold,
    marginBottom: responsiveHeight(1),
  },
  titleStyle: {
    textTransform: 'none',
  },
  point: {
    color: Colors.white,
    marginVertical: responsiveHeight(3.5),
    fontSize: FONT_SIZE.x1Large,
    fontFamily: Fonts.regular,
  },
  customStyle: {
    alignItems: 'center',
    marginVertical: '10%',
  },
  doneEnabled: {
    backgroundColor: Colors.primaryButton,
  },
  contentContainerStyle: {flex: 1},
  borderColorChange: {
    borderColor: Colors?.NewPrimaryColor,
  },
  text: {
    textTransform: 'uppercase',
    color: 'white',
    textAlign: 'center',
    alignSelf: 'center',
    fontFamily: Fonts.regular,
    fontSize: responsiveFontSize(1.5),
  },
  openSliderShow: {
    backgroundColor: 'black',
    overflow: 'hidden',
    width: responsiveWidth(100),
    alignSelf: 'center',
    borderTopLeftRadius: responsiveFontSize(4),
    borderTopRightRadius: responsiveFontSize(4),
  },
});

export default ScanVinScreen;
