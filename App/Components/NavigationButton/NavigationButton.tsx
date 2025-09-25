import React, {useRef} from 'react';
import {StyleProp, StyleSheet, View, ViewStyle} from 'react-native';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Button} from '..';
import {ICON_SIZE} from '../../Constants';
import {ArrowBack, ArrowRight} from '../../Images/SVGIcons/SvgIcons';
import {Colors} from '../../Themes';
import {BORDERRADIUSNew} from '../../Themes/Helpers';

export interface Props {
  onNextPressed?(): void;
  onBackPressed?(): void;
  backButtonColor?: string;
  nextButtonColor?: string;
  disabledNextButton?: boolean;
  disableBackButton?: boolean;
  from?: string;
  buttonType?: string;
  style?: StyleProp<ViewStyle>;
}

const NavigationButton: React.FC<Props> = ({
  onNextPressed,
  onBackPressed,
  backButtonColor,
  nextButtonColor,
  disabledNextButton,
  disableBackButton,
  from,
  buttonType,
  style,
}) => {
  const safeAreaStyle = useRef({
    marginBottom: useSafeAreaInsets().bottom,
  }).current;
  return (
    <View style={[styles.container, safeAreaStyle, style]}>
      {buttonType !== 'next' && (
        <Button
          style={[styles.button, {width: buttonType ? '94%' : '45%'}]}
          onPress={onBackPressed}
          titleStyle={styles.buttonTitleOFBACK}
          disabled={disableBackButton}
          Icon={ArrowBack}
          iconSize={ICON_SIZE.m}
          color={backButtonColor ? backButtonColor : 'rgb(61,59,64)'}
        />
      )}
      {buttonType !== 'back' && (
        <Button
          style={[
            styles.button,
            from && styles?.compeleteStyle,
            {width: buttonType ? '94%' : '45%'},
          ]}
          onPress={onNextPressed}
          disabled={disabledNextButton}
          titleStyle={styles.buttonTitle}
          title={from && (from === 'pipeLine' ? 'Close' : 'Complete')}
          Icon={!from && ArrowRight}
          iconSize={ICON_SIZE.m}
          color={
            nextButtonColor
              ? nextButtonColor
              : disabledNextButton
              ? '#707070'
              : 'rgb(61,59,64)'
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    height: responsiveHeight(8),
    backgroundColor: '#323036',
    alignItems: 'center',
  },
  button: {
    width: '45%',
    height: responsiveHeight(6),
    marginLeft: responsiveWidth(3),
    ...BORDERRADIUSNew,
    borderColor: Colors?.greyText,
  },
  disabledButton: {
    opacity: 0.5,
  },
  colorforgonext: {
    borderColor: Colors?.greyText,
  },
  buttonTitle: {
    color: Colors?.white,
  },
  buttonTitleOFBACK: {
    color: Colors?.white,
  },
  compeleteStyle: {
    backgroundColor: Colors?.primaryButton,
  },
});
export default NavigationButton;
