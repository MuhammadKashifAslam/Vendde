import React, {FC} from 'react';
import {
  ActivityIndicator,
  Modal,
  SafeAreaView,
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
import {FONT_SIZE, ICON_SIZE} from '../../Constants';
import {Colors, Fonts} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  loading: boolean;
  wrapper?: StyleProp<ViewStyle>;
  size?: Number;
  color?: string;
  fullScreen?: Boolean;
  style?: StyleProp<ViewStyle>;
  type?: 'Simple' | 'MarketPlace' | 'Garage' | 'positionAbsolute' | 'progress';
  from?: any;
  loaderStyle?: StyleProp<ViewStyle>;
  onLoaderPressed?(): void;
  text?: any;
}

const Loader: FC<Props> = ({
  wrapper,
  size,
  fullScreen,
  style,
  color,
  loading,
  type,
  from,
  text,
  onLoaderPressed,
  loaderStyle,
}) => {
  const onLoaderPressedLocal = () => {
    onLoaderPressed && onLoaderPressed();
  };
  return fullScreen ? (
    <>
      {loading ? (
        type === 'progress' ? (
          <View style={[styles.loader, loaderStyle]}>
            <View style={styles.progressLoader}>
              <Text style={styles.progressText}>Uploading...</Text>

              <Text style={styles.headingTextStyle}>
                Your images are being upload to Vendde.
              </Text>
              <View style={styles?.progressView}>
                <View
                  style={[
                    styles?.percentageView,
                    {width: `${parseInt(text?.progress) + '%'}`},
                  ]}></View>
                <View style={styles?.nonPercentageStyle}></View>
              </View>
              <Text style={styles.percentageTextStyle}>{`${
                text?.progress ? parseInt(text?.progress) + '%' : '0%'
              }`}</Text>
            </View>
          </View>
        ) : type === 'positionAbsolute' ? (
          <View style={[styles.loader, loaderStyle]}>
            <ActivityIndicator
              size={loaderStyle ? ICON_SIZE.xl : ICON_SIZE.l}
              color={Colors.primaryButton}
            />
          </View>
        ) : (
          <Modal
            animationType="none"
            transparent={true}
            statusBarTranslucent={true}
            visible={true}
            onRequestClose={() => {}}>
            <SafeAreaView style={[styles.wrapper, wrapper]}>
              <TouchableOpacity
                disabled={!from}
                onPress={onLoaderPressedLocal}
                style={styles.imageView}>
                <ActivityIndicator size={size} color={color} />
              </TouchableOpacity>
            </SafeAreaView>
          </Modal>
        )
      ) : null}
    </>
  ) : loading ? (
    <View style={[styles.imageView, style]}>
      <ActivityIndicator size={size} color={color} />
    </View>
  ) : null;
};

Loader.defaultProps = {
  fullScreen: false,
  size: responsiveFontSize(6),
  color: Colors.primaryButton,
  type: 'Simple',
};

// styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  imageView: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  loader: {
    position: 'absolute',
    height: '100%',
    zIndex: 10,
    width: responsiveWidth(100),
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(52, 52, 52, 0.6)',
  },
  progressLoader: {
    backgroundColor: '#323036',
    padding: '5%',
    zIndex: 11,
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    ...BORDERRADIUSNew,
  },
  progressText: {
    color: Colors.white,
    fontSize: FONT_SIZE.large,
    fontFamily: Fonts.bold,
    textTransform: 'uppercase',
    marginTop: '5%',
  },

  progressView: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flex: 1,
    marginTop: responsiveHeight(3),
    width: responsiveWidth(80),
  },
  percentageView: {
    backgroundColor: Colors?.NewPrimaryColor,
    height: responsiveHeight(0.3),
    borderRadius: responsiveFontSize(0.5),
  },
  nonPercentageStyle: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.02)',
    height: responsiveHeight(0.3),
  },
  headingTextStyle: {
    color: Colors.white,
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.bold,
    width: '100%',
    textTransform: 'none',
    marginTop: '5%',
    textAlign: 'center',
    alignSelf: 'center',
  },
  percentageTextStyle: {
    color: '#F2F2F2',
    fontSize: FONT_SIZE.small,
    fontFamily: Fonts.regular,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: responsiveHeight(2),
  },
});

export default Loader;
